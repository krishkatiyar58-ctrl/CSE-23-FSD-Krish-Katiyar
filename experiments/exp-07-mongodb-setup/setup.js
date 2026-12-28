// Run with: mongosh setup.js
const studentDb = db.getSiblingDB("studentDB");

// Create the students collection if it does not already exist
if (!studentDb.getCollectionNames().includes("students")) {
  studentDb.createCollection("students");
  print("Created collection: studentDB.students");
} else {
  print("Collection already exists: studentDB.students");
}

// Verify databases and collections
print("Collections in studentDB:", studentDb.getCollectionNames());
