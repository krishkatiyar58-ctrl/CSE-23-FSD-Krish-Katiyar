# Experiment 7: MongoDB Setup (`studentDB.students`)

## Aim
Install MongoDB locally (or set up MongoDB Atlas) and create a new database named `studentDB` with a collection named `students`.

## Option A: Local MongoDB Installation
### macOS (Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Windows
Download **MongoDB Community Server** and **MongoDB Shell (`mongosh`)** from https://www.mongodb.com/try/download/community and start the MongoDB service.

### Verify Connection & Create Database
```bash
mongosh
```
Inside `mongosh`:
```javascript
use studentDB
db.createCollection("students")
show dbs
show collections
```

Or run the included script directly:
```bash
mongosh setup.js
```

## Option B: MongoDB Atlas (Cloud)
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and allow your IP address under **Network Access**.
3. Copy your connection string (`mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studentDB`).
4. Connect with `mongosh "<your-atlas-uri>"` and run `db.createCollection("students")`.
