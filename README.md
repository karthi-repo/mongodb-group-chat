# Experiment 6: Group Chat Backend (MongoDB & Mongoose)

A Node.js program using MongoDB and Mongoose to demonstrate schema definition, validation, and CRUD operations (Create, Read, Update, Delete) for group chat messages.

## SQL vs NoSQL Quick Comparison
| SQL (Relational) | MongoDB (NoSQL) |
| --- | --- |
| Table | Collection (`messages`) |
| Row | Document (BSON/JSON object) |
| Column | Field (`sender`, `room`, `text`, `createdAt`) |

## Setup
1. Copy `.env.example` to `.env` and update `MONGO_URI` (use local MongoDB or MongoDB Atlas).
2. Install dependencies and run the CRUD demo:
```bash
npm install
npm start
```

## Files
- `models/Message.js` — Mongoose schema & model with required field validation
- `data/sampleMessages.json` — Sample chat documents
- `index.js` — Connects to MongoDB and performs Create, Validation, Read, Update, Delete
- `.env.example` — Sample environment config
