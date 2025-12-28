# How to View Your Databases

## PostgreSQL Database (Query Execution Database)

### Command Line (Terminal)

**Connect to PostgreSQL:**
```bash
psql -d ciphersqlstudio
```

**Once connected, useful commands:**
```sql
-- List all tables
\dt

-- View employees table
SELECT * FROM employees;

-- View departments table
SELECT * FROM departments;

-- View table structure
\d employees
\d departments

-- Exit
\q
```

**Quick queries from terminal:**
```bash
# View employees
psql -d ciphersqlstudio -c "SELECT * FROM employees;"

# View departments
psql -d ciphersqlstudio -c "SELECT * FROM departments;"

# Count rows
psql -d ciphersqlstudio -c "SELECT COUNT(*) FROM employees;"
```

### GUI Tools (Recommended for easier viewing)

1. **pgAdmin** (Official PostgreSQL GUI)
   - Download: https://www.pgadmin.org/download/
   - Connect to: `localhost:5432`
   - Database: `ciphersqlstudio`
   - User: `hritikgupta`

2. **DBeaver** (Universal Database Tool - Free)
   - Download: https://dbeaver.io/download/
   - Supports PostgreSQL and MongoDB
   - Connect to: `localhost:5432`
   - Database: `ciphersqlstudio`

3. **TablePlus** (Mac/Windows - Paid but has free tier)
   - Download: https://tableplus.com/
   - Beautiful UI, supports both PostgreSQL and MongoDB

4. **Postico** (Mac only - Paid)
   - Download: https://eggerapps.at/postico/

---

## MongoDB Database (Assignments Storage)

### Command Line (Terminal)

**Connect to MongoDB:**
```bash
mongosh ciphersqlstudio
```

**Once connected, useful commands:**
```javascript
// List all collections
show collections

// View all assignments
db.assignments.find().pretty()

// Count assignments
db.assignments.countDocuments()

// Find specific assignment
db.assignments.findOne({ _id: "assignment-1" })

// Exit
exit
```

**Quick queries from terminal:**
```bash
# View all assignments
mongosh ciphersqlstudio --eval "db.assignments.find().pretty()" --quiet

# Count assignments
mongosh ciphersqlstudio --eval "db.assignments.countDocuments()" --quiet

# List collections
mongosh ciphersqlstudio --eval "show collections" --quiet
```

### GUI Tools

1. **MongoDB Compass** (Official MongoDB GUI - Free)
   - Download: https://www.mongodb.com/try/download/compass
   - Connect to: `mongodb://localhost:27017`
   - Database: `ciphersqlstudio`

2. **DBeaver** (Also supports MongoDB)
   - Same as above

3. **TablePlus** (Also supports MongoDB)
   - Same as above

4. **Studio 3T** (MongoDB IDE - Free tier available)
   - Download: https://studio3t.com/download/

---

## Quick Reference

### Current Database Setup

**PostgreSQL:**
- Host: `localhost`
- Port: `5432`
- Database: `ciphersqlstudio`
- User: `hritikgupta`
- Password: (none/empty)
- Tables: `employees`, `departments`

**MongoDB:**
- Host: `localhost`
- Port: `27017`
- Database: `ciphersqlstudio`
- Collections: `assignments`

### Sample Data

**PostgreSQL Tables:**
- `employees`: 3 rows (John Doe, Jane Smith, Bob Johnson)
- `departments`: 2 rows (Engineering, Marketing)

**MongoDB Collections:**
- `assignments`: 3 assignment documents

---

## Recommended Setup

For the easiest experience, I recommend:

1. **DBeaver** - Free, supports both databases, cross-platform
2. **MongoDB Compass** - Best for MongoDB specifically
3. **pgAdmin** - Best for PostgreSQL specifically

All three are free and will give you a visual interface to browse and query your data!

