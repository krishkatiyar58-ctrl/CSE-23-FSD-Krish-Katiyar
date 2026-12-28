# Assignment 5: Student Records REST API with MongoDB

A persistent, production-ready Student Record Management REST API built with Node.js, Express.js, MongoDB, and Mongoose using a clean MVC folder structure.

## Project Structure
```text
assignment-05-student-records-api/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup & Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your local environment file:
   ```bash
   cp .env.example .env
   ```
3. Update `MONGO_URI` in `.env` with your local MongoDB URI or MongoDB Atlas connection string.
4. Start the server:
   ```bash
   npm run dev
   ```

## Student Schema
| Field | Type | Constraints |
| --- | --- | --- |
| `name` | String | Required |
| `email` | String | Required, Unique |
| `age` | Number | Required, min: `18` |
| `course` | String | Required |
| `enrollmentDate` | Date | Default: `Date.now` |

## API Endpoints
| Method | Route | Operation | Status Codes |
| --- | --- | --- | --- |
| POST | `/students` | Add a new student record | `201`, `400` |
| GET | `/students` | Get all students (optional `?minAge=20`) | `200`, `400`, `500` |
| GET | `/students/:id` | Fetch a student by ID | `200`, `400`, `404` |
| PUT | `/students/:id` | Update a student's details using `$set` | `200`, `400`, `404` |
| DELETE | `/students/:id` | Delete a student record | `200`, `400`, `404` |

## Sample POST Request
```json
{
  "name": "Ananya Sharma",
  "email": "ananya@example.com",
  "age": 21,
  "course": "B.Tech CSE"
}
```

## Error Handling
- Validates MongoDB `ObjectId` format before database lookups (`400 Bad Request`).
- Prevents duplicate email insertions with descriptive `400 Bad Request` error messages.
- Returns `404 Not Found` when a student ID does not exist.
