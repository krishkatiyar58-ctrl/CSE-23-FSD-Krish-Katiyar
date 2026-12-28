# Experiment 5: GET, POST, PUT, DELETE Routes in Node.js

## Aim
Create HTTP routes handling `GET`, `POST`, `PUT`, and `DELETE` requests using the built-in Node.js `http` module.

## Routes
| Method | Route | Description |
| --- | --- | --- |
| GET | `/items` | Get all items |
| GET | `/items/:id` | Get a single item by ID |
| POST | `/items` | Create a new item |
| PUT | `/items/:id` | Update an existing item |
| DELETE | `/items/:id` | Delete an item |

## How to Run
```bash
node server.js
```

## Test with `curl`
```bash
curl http://localhost:3000/items
curl -X POST http://localhost:3000/items -H "Content-Type: application/json" -d '{"name":"Mouse","category":"Electronics"}'
curl -X PUT http://localhost:3000/items/1 -H "Content-Type: application/json" -d '{"name":"Spiral Notebook"}'
curl -X DELETE http://localhost:3000/items/2
```
