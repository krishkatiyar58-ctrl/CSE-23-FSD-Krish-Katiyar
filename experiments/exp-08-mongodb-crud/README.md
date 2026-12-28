# Experiment 8: MongoDB CRUD Operations

## Aim
Perform insert, read, update, and delete operations on the `studentDB.students` collection using MongoDB.

## Step-by-Step `mongosh` Commands

1. Select the database:
```javascript
use studentDB
```

2. Insert five student records:
```javascript
db.students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
  { name: "Diya", age: 21, course: "B.Tech IT", city: "Noida" },
  { name: "Kabir", age: 22, course: "BCA", city: "Delhi" },
  { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
  { name: "Rohan", age: 23, course: "BCA", city: "Ghaziabad" }
])
```

3. Display all student records:
```javascript
db.students.find()
```

4. Find students older than 20:
```javascript
db.students.find({ age: { $gt: 20 } })
```
> Note: `$gt` means strictly greater than, so Meera (`age: 20`) is excluded.

5. Update one student's age using `$set`:
```javascript
db.students.updateOne(
  { name: "Diya" },
  { $set: { age: 22 } }
)
```

6. Delete one student:
```javascript
db.students.deleteOne({ name: "Meera" })
```

7. Verify final collection contents:
```javascript
db.students.find()
```

## Run as a Script
```bash
mongosh crud-commands.js
```
