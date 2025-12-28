# CipherSQLStudio Server

Backend server for CipherSQLStudio SQL learning platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory with the following variables:
```
PORT=5000
NODE_ENV=development

# PostgreSQL Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=ciphersqlstudio

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/ciphersqlstudio
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ciphersqlstudio

# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here
```

3. Initialize the database:
```bash
node scripts/init-db.js
```

4. Start the server:
```bash
npm run dev
```

The server will run on http://localhost:5000

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get a specific assignment
- `POST /api/query/execute` - Execute a SQL query
- `POST /api/hints` - Get a hint for an assignment

