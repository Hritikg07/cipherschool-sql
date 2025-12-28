# CipherSQLStudio Setup Guide

This guide will help you set up and run CipherSQLStudio on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **MongoDB** (v5 or higher) or MongoDB Atlas account - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)

## Step 1: Clone and Install Dependencies

1. Navigate to the project directory
2. Install root dependencies:
```bash
npm install
```

3. Install all dependencies (root, server, and client):
```bash
npm run install-all
```

## Step 2: Database Setup

### PostgreSQL Setup

1. Start PostgreSQL service on your machine
2. Create a database:
```sql
CREATE DATABASE ciphersqlstudio;
```

3. Note your PostgreSQL credentials (host, port, user, password)

### MongoDB Setup

**Option A: Local MongoDB**
1. Start MongoDB service on your machine
2. MongoDB will run on `mongodb://localhost:27017` by default

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

## Step 3: Environment Configuration

### Server Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
NODE_ENV=development

# PostgreSQL Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_DB=ciphersqlstudio

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/ciphersqlstudio
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ciphersqlstudio

# OpenAI API Key (for hints feature)
OPENAI_API_KEY=your_openai_api_key_here
```

**Getting an OpenAI API Key:**
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into your `.env` file

### Client Environment Variables (Optional)

Create a `.env` file in the `client/` directory if you need to change the API URL:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Step 4: Initialize Databases

Run the initialization script to create tables and sample data:

```bash
cd server
node scripts/init-db.js
```

This script will:
- Create PostgreSQL tables with sample data
- Insert sample assignments into MongoDB
- Set up the database schema

## Step 5: Start the Application

### Option A: Run Both Servers Together

From the root directory:
```bash
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) servers.

### Option B: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

## Step 6: Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/health

## Troubleshooting

### PostgreSQL Connection Issues
- Ensure PostgreSQL service is running
- Verify credentials in `.env` file
- Check if the database exists: `psql -U postgres -l`

### MongoDB Connection Issues
- For local MongoDB: Ensure MongoDB service is running
- For Atlas: Check your IP whitelist and connection string
- Test connection: `mongosh "your_connection_string"`

### Port Already in Use
- Change the PORT in server `.env` file
- Or kill the process using the port:
  - Mac/Linux: `lsof -ti:5000 | xargs kill`
  - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`

### OpenAI API Issues
- Verify your API key is correct
- Check your OpenAI account has credits
- The hint feature will use a fallback if the API fails

### Module Not Found Errors
- Run `npm run install-all` again
- Delete `node_modules` folders and reinstall:
  ```bash
  rm -rf node_modules server/node_modules client/node_modules
  npm run install-all
  ```

## Project Structure

```
ciphersqlstudio/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   └── styles/         # SCSS stylesheets
│   └── package.json
├── server/                 # Express backend
│   ├── config/             # Database configuration
│   ├── routes/             # API routes
│   ├── services/           # Business logic (LLM service)
│   ├── scripts/            # Database initialization
│   └── package.json
└── package.json            # Root package.json
```

## Next Steps

1. Explore the sample assignments
2. Try writing SQL queries
3. Test the hint feature
4. Customize assignments by modifying `server/scripts/init-db.js`

## Support

If you encounter any issues, check:
1. All services (PostgreSQL, MongoDB) are running
2. Environment variables are correctly set
3. Dependencies are installed
4. Ports 3000 and 5000 are available

