// Run with: mongosh crud-commands.js
// Experiment 8: MongoDB CRUD Operations on studentDB.students

const studentDb = db.getSiblingDB("studentDB");

// 1. Insert five student records
print("\n--- 1. Inserting 5 student records ---");
studentDb.students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
  { name: "Diya", age: 21, course: "B.Tech IT", city: "Noida" },
  { name: "Kabir", age: 22, course: "BCA", city: "Delhi" },
  { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
  { name: "Rohan", age: 23, course: "BCA", city: "Ghaziabad" }
]);

// 2. Display all student records
print("\n--- 2. All student records ---");
printjson(studentDb.students.find().toArray());

// 3. Find students older than 20
print("\n--- 3. Students older than 20 ($gt: 20) ---");
printjson(studentDb.students.find({ age: { $gt: 20 } }).toArray());

// 4. Update Diya's age to 22 using $set
print("\n--- 4. Updating Diya's age to 22 using $set ---");
const updateResult = studentDb.students.updateOne(
  { name: "Diya" },
  { $set: { age: 22 } }
);
printjson(updateResult);

// 5. Delete one student (Meera)
print("\n--- 5. Deleting student Meera ---");
const deleteResult = studentDb.students.deleteOne({ name: "Meera" });
printjson(deleteResult);

// 6. Verify the final collection contents
print("\n--- 6. Final collection contents ---");
printjson(studentDb.students.find().toArray());
