# Student REST API (Experiment 9)

A simple REST API built using Node.js, Express.js, MongoDB, and Mongoose.

## Features
- Add a student (`POST /students`)
- Retrieve all students (`GET /students`)
- Update a student by ID (`PUT /students/:id`)
- Delete a student by ID (`DELETE /students/:id`)

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose

## Requirements
- Node.js and npm
- MongoDB Community Server running locally (or set `MONGO_URI` for MongoDB Atlas)

## Installation
1. Open this folder:
   ```bash
   cd experiments/exp-09-express-mongodb-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure MongoDB is running, then start the application:
   ```bash
   npm run dev
   ```

The API runs at `http://localhost:3000`.

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Sample POST Body
```json
{
  "name": "Ananya Sharma",
  "age": 21,
  "course": "B.Tech CSE",
  "email": "ananya@example.com"
}
```

## Sample PUT Body
```json
{
  "age": 22,
  "course": "MERN Full Stack"
}
```

## Database
Default local connection string:
`mongodb://127.0.0.1:27017/studentDB`

## Author
Krish Katiyar (CSE-23)
