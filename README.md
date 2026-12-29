# FSD Workshop-I (25VA351) — Experiments & Assignments

Complete repository for **B. Tech Semester III — FSD Workshop-I (Course Code: 25VA351)** containing all **10 core experiments** and **5 assignments**.

## Student Details
- **Name:** Krish Katiyar
- **Section:** CSE-23
- **Course:** B. Tech (Semester III) — FSD Workshop-I (`25VA351`)
- **Repository:** https://github.com/krishkatiyar58-ctrl/CSE-23-FSD-Krish-Katiyar
- **MERN Project Repo:** https://github.com/krishkatiyar58-ctrl/-CSE-23---FSD-Project-link-using-mern
- **Live Deployed MERN App (Vercel):** https://campus-sms-mern.vercel.app

---

## Repository Structure

```text
fsd-workshop-1-25VA351/
├── experiments/
│   ├── exp-01-events-and-event-loop/
│   ├── exp-02-fs-crud/
│   ├── exp-03-http-server/
│   ├── exp-04-graphql-api/
│   ├── exp-05-node-rest-routes/
│   ├── exp-06-express-html-server/
│   ├── exp-07-mongodb-setup/
│   ├── exp-08-mongodb-crud/
│   ├── exp-09-express-mongodb-api/
│   └── exp-10-github-submission/
├── assignments/
│   ├── assignment-01-product-api/
│   ├── assignment-02-library-management/
│   ├── assignment-03-static-header-server/
│   ├── assignment-04-railway-graphql-api/
│   └── assignment-05-student-records-api/
├── .gitignore
└── README.md
```

---

## Experiments Index

| Exp. No. | Title | Tech Stack | Folder |
| :---: | --- | --- | --- |
| 1 | Custom EventEmitter, DOM-like Events & Event Loop Visualization | Node.js (`events`) | [`experiments/exp-01-events-and-event-loop`](./experiments/exp-01-events-and-event-loop) |
| 2 | File CRUD Operations using `fs` Module | Node.js (`fs`) | [`experiments/exp-02-fs-crud`](./experiments/exp-02-fs-crud) |
| 3 | Basic HTTP Server (`http.createServer()`) with Headers & Status Code | Node.js (`http`) | [`experiments/exp-03-http-server`](./experiments/exp-03-http-server) |
| 4 | Basic GraphQL API using `express-graphql` | Express, GraphQL | [`experiments/exp-04-graphql-api`](./experiments/exp-04-graphql-api) |
| 5 | HTTP Routes Handling GET, POST, PUT, DELETE in Node.js | Node.js (`http`) | [`experiments/exp-05-node-rest-routes`](./experiments/exp-05-node-rest-routes) |
| 6 | Express.js Server Serving HTML Files via `fs` (`/`, `/about`, `/contact`) | Express, `fs`, HTML | [`experiments/exp-06-express-html-server`](./experiments/exp-06-express-html-server) |
| 7 | MongoDB Setup (`studentDB` Database & `students` Collection) | MongoDB / `mongosh` | [`experiments/exp-07-mongodb-setup`](./experiments/exp-07-mongodb-setup) |
| 8 | MongoDB CRUD Operations on `studentDB.students` | MongoDB / `mongosh` | [`experiments/exp-08-mongodb-crud`](./experiments/exp-08-mongodb-crud) |
| 9 | Student REST API using Express & MongoDB | Express, Mongoose, MongoDB | [`experiments/exp-09-express-mongodb-api`](./experiments/exp-09-express-mongodb-api) |
| 10 | GitHub Submission Guide, `.gitignore`, `README.md` & Clean Structure | Git & GitHub | [`experiments/exp-10-github-submission`](./experiments/exp-10-github-submission) |

---

## Assignments Index

| No. | Title | Tech Stack | Folder |
| :---: | --- | --- | --- |
| 1 | Product Management REST API | Node.js, Express.js | [`assignments/assignment-01-product-api`](./assignments/assignment-01-product-api) |
| 2 | Library Management System (Frontend + Backend) | HTML, CSS, JS, Express.js | [`assignments/assignment-02-library-management`](./assignments/assignment-02-library-management) |
| 3 | Static File & Custom Header Server in Node.js | Node.js (`http`, `fs`) | [`assignments/assignment-03-static-header-server`](./assignments/assignment-03-static-header-server) |
| 4 | Railway Ticket Booking GraphQL API | Express, `express-graphql`, GraphQL | [`assignments/assignment-04-railway-graphql-api`](./assignments/assignment-04-railway-graphql-api) |
| 5 | Student Records REST API with MongoDB (MVC Structure) | Node.js, Express, Mongoose, dotenv | [`assignments/assignment-05-student-records-api`](./assignments/assignment-05-student-records-api) |

---

## Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** URI (for Exp 7, Exp 8, Exp 9, and Assignment 5)
- **Postman** or **Thunder Client** (for testing REST APIs)
- **Git** (for version control & GitHub submission)

## Quick Start
Each experiment/assignment is self-contained with its own `README.md`.

For pure Node.js experiments (no install required):
```bash
cd experiments/exp-01-events-and-event-loop
node 1-custom-emitter.js
```

For projects using npm packages:
```bash
cd assignments/assignment-01-product-api
npm install
npm start
```

> **Note:** Never commit `node_modules/` or `.env` files to GitHub. Copy `.env.example` to `.env` locally when required.
