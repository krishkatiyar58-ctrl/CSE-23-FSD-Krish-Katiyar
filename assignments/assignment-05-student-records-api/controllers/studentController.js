const mongoose = require("mongoose");
const Student = require("../models/Student");

// POST /students - Add a new student record (201 Created)
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;

    if (email) {
      const existingStudent = await Student.findOne({ email: String(email).trim().toLowerCase() });
      if (existingStudent) {
        return res.status(400).json({
          message: `A student with email '${email}' already exists`,
        });
      }
    }

    const student = await Student.create({
      name,
      email,
      age,
      course,
      ...(enrollmentDate && { enrollmentDate }),
    });

    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: `Duplicate email: '${error.keyValue?.email}' is already registered`,
      });
    }
    res.status(400).json({ message: error.message });
  }
};

// GET /students - Get all students (optional ?minAge=20)
const getAllStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ message: "Query parameter 'minAge' must be a valid number" });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ count: students.length, students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /students/:id - Fetch a student by ID
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: `Invalid MongoDB ObjectId: '${id}'` });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /students/:id - Update a student's age or details using $set
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: `Invalid MongoDB ObjectId: '${id}'` });
    }

    const updates = {};
    const allowedFields = ["name", "email", "age", "course", "enrollmentDate"];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one field to update" });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: `Duplicate email: '${error.keyValue?.email}' is already registered`,
      });
    }
    res.status(400).json({ message: error.message });
  }
};

// DELETE /students/:id - Delete a student from the database
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: `Invalid MongoDB ObjectId: '${id}'` });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }

    res.status(200).json({ message: "Student deleted successfully", student: deletedStudent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
