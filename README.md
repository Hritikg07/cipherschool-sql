# CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent hints.

## Features

- View and attempt SQL assignments
- Write and execute SQL queries in a Monaco Editor
- Get intelligent hints from integrated LLM
- View query results in real-time
- Sample data viewer for each assignment

## Setup

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL
- MongoDB (Atlas or local)

### Installation

1. Install all dependencies:
```bash
npm run install-all
```

2. Set up environment variables:
- Copy `.env.example` to `.env` in the server directory
- Fill in your database credentials and API keys

3. Initialize the database:
```bash
cd server
node scripts/init-db.js
```

4. Start the development servers:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Project Structure

```
ciphersqlstudio/
├── client/          # React frontend
├── server/          # Express backend
└── README.md
```

