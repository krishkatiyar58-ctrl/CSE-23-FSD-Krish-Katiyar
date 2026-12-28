# Assignment 3: Static File & Custom Header Server in Node.js

## Objective
Build a Node.js HTTP server using `http.createServer()` that serves plain text, HTML, and JSON responses with proper HTTP status codes and custom headers.

## How to Run
```bash
node server.js
```

## Routes
| Method | Route | Description | Status Code |
| --- | --- | --- | :---: |
| GET | `/` | Plain text greeting | `200` |
| GET | `/about` | Static HTML page (`public/about.html`) with custom headers | `200` |
| GET | `/info` | Server & request metadata in JSON | `200` |
| ANY | `/*` | Error message for unknown routes | `404` |

## Verify Headers with `curl`
```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/about
curl -i http://localhost:3000/info
curl -i http://localhost:3000/missing
```
