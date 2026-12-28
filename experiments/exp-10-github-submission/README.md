# Experiment 10: Push MongoDB + Express Project to GitHub

## Aim
Upload the completed MongoDB + Express project (and the full workshop repository) to GitHub with a proper `README.md`, a `.gitignore` file, and a clean folder structure.

## Checklist
- [x] `.gitignore` excludes `node_modules/`, `.env`, `.DS_Store`, `npm-debug.log*`
- [x] `README.md` documents setup instructions, endpoints, and sample payloads
- [x] Clean folder structure in [`../exp-09-express-mongodb-api`](../exp-09-express-mongodb-api)
- [ ] Create an empty repository on GitHub (do **not** initialize with README)
- [ ] Push local commits to GitHub and verify files online
- [ ] Submit the GitHub repository URL

## Git Commands to Push
```bash
git init
git add .
git status
git commit -m "Initial commit: FSD Workshop-I experiments and assignments"
git branch -M main
git remote add origin https://github.com/krishkatiyar58-ctrl/CSE-23-FSD-Krish-Katiyar.git
git push -u origin main
```

## Common Errors & Solutions
| Problem | Suggested Check |
| --- | --- |
| MongoDB connection refused | Start the MongoDB service and verify the connection string and port |
| Cannot find module | Run `npm install` from the project root |
| `EADDRINUSE: port 3000` | Stop the other process using port 3000 or set `PORT` |
| Git push rejected | Pull/reconcile remote changes before retrying |
| `node_modules` appears on GitHub | Ensure `node_modules/` is in `.gitignore`; remove from index with `git rm -r --cached node_modules` |

## Practical Submission Checklist (Experiments 8–10)
- [ ] Experiment 8: Inserted five records into `studentDB.students`
- [ ] Experiment 8: Displayed all records and found students older than 20
- [ ] Experiment 8: Updated one student's age using `$set`
- [ ] Experiment 8: Deleted one student and verified the collection
- [ ] Experiment 9: Implemented POST, GET, PUT, and DELETE endpoints
- [ ] Experiment 9: Tested all four endpoints using Postman or Thunder Client
- [ ] Experiment 10: Added `README.md` and `.gitignore`
- [ ] Experiment 10: Checked that `node_modules` and `.env` are excluded
- [ ] Experiment 10: Pushed the project to GitHub and verified the repository
- [ ] Submitted the GitHub repository URL
