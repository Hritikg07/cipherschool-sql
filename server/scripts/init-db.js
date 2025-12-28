require('dotenv').config();
const { pgPool, getMongoDB, initializeDatabases } = require('../config/database');

const sampleAssignments = [
  {
    _id: 'assignment-1',
    title: 'Basic SELECT Queries',
    difficulty: 'Easy',
    description: 'Learn the fundamentals of SELECT statements',
    question: 'Write a SQL query to retrieve all columns and all rows from the "employees" table.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
          hire_date: 'DATE',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000, hire_date: '2020-01-15' },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000, hire_date: '2019-03-20' },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000, hire_date: '2018-06-10' },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary', 'hire_date'],
  },
  {
    _id: 'assignment-2',
    title: 'Filtering with WHERE',
    difficulty: 'Easy',
    description: 'Use WHERE clause to filter data',
    question: 'Write a SQL query to find all employees in the "Engineering" department.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
          hire_date: 'DATE',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000, hire_date: '2020-01-15' },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000, hire_date: '2019-03-20' },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000, hire_date: '2018-06-10' },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary', 'hire_date'],
  },
  {
    _id: 'assignment-3',
    title: 'JOIN Operations',
    difficulty: 'Medium',
    description: 'Combine data from multiple tables using JOINs',
    question: 'Write a SQL query to retrieve employee names along with their department names. Use the employees and departments tables.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department_id: 'INTEGER',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department_id: 1, salary: 75000 },
          { id: 2, name: 'Jane Smith', department_id: 2, salary: 65000 },
          { id: 3, name: 'Bob Johnson', department_id: 1, salary: 80000 },
        ],
      },
      departments: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(50)',
          location: 'VARCHAR(100)',
        },
        sampleRows: [
          { id: 1, name: 'Engineering', location: 'Building A' },
          { id: 2, name: 'Marketing', location: 'Building B' },
        ],
      },
    },
    expectedColumns: ['name', 'department_name'],
  },
  {
    _id: 'assignment-4',
    title: 'Sorting with ORDER BY',
    difficulty: 'Easy',
    description: 'Sort query results using ORDER BY',
    question: 'Write a SQL query to retrieve all employees sorted by salary in descending order (highest salary first).',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Sales', salary: 70000 },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary'],
  },
  {
    _id: 'assignment-5',
    title: 'Aggregate Functions - COUNT',
    difficulty: 'Easy',
    description: 'Use COUNT to count rows',
    question: 'Write a SQL query to count the total number of employees in the employees table.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
        ],
      },
    },
    expectedColumns: ['count'],
  },
  {
    _id: 'assignment-6',
    title: 'Aggregate Functions - AVG and SUM',
    difficulty: 'Medium',
    description: 'Calculate averages and sums',
    question: 'Write a SQL query to calculate the average salary and total salary of all employees.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
        ],
      },
    },
    expectedColumns: ['avg_salary', 'total_salary'],
  },
  {
    _id: 'assignment-7',
    title: 'GROUP BY',
    difficulty: 'Medium',
    description: 'Group data and use aggregate functions',
    question: 'Write a SQL query to find the average salary for each department. Group the results by department.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Marketing', salary: 70000 },
        ],
      },
    },
    expectedColumns: ['department', 'avg_salary'],
  },
  {
    _id: 'assignment-8',
    title: 'Multiple Conditions with AND/OR',
    difficulty: 'Easy',
    description: 'Filter data using multiple conditions',
    question: 'Write a SQL query to find all employees in the Engineering department with a salary greater than 70000.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Engineering', salary: 68000 },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary'],
  },
  {
    _id: 'assignment-9',
    title: 'LIKE Operator',
    difficulty: 'Easy',
    description: 'Search for patterns in text using LIKE',
    question: 'Write a SQL query to find all employees whose name starts with "J".',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Sales', salary: 70000 },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary'],
  },
  {
    _id: 'assignment-10',
    title: 'DISTINCT',
    difficulty: 'Easy',
    description: 'Get unique values using DISTINCT',
    question: 'Write a SQL query to retrieve all unique department names from the employees table.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Marketing', salary: 70000 },
        ],
      },
    },
    expectedColumns: ['department'],
  },
  {
    _id: 'assignment-11',
    title: 'LIMIT',
    difficulty: 'Easy',
    description: 'Limit the number of results returned',
    question: 'Write a SQL query to retrieve the top 3 employees with the highest salaries.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Sales', salary: 70000 },
          { id: 5, name: 'Charlie Wilson', department: 'Engineering', salary: 90000 },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary'],
  },
  {
    _id: 'assignment-12',
    title: 'HAVING Clause',
    difficulty: 'Medium',
    description: 'Filter grouped results using HAVING',
    question: 'Write a SQL query to find departments that have more than 1 employee. Group by department and use HAVING to filter.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Marketing', salary: 70000 },
          { id: 5, name: 'Charlie Wilson', department: 'Sales', salary: 60000 },
        ],
      },
    },
    expectedColumns: ['department', 'employee_count'],
  },
  {
    _id: 'assignment-13',
    title: 'INNER JOIN with Multiple Tables',
    difficulty: 'Medium',
    description: 'Join multiple tables together',
    question: 'Write a SQL query to retrieve employee names, their department names, and department locations. Join employees and departments tables.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department_id: 'INTEGER',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department_id: 1, salary: 75000 },
          { id: 2, name: 'Jane Smith', department_id: 2, salary: 65000 },
          { id: 3, name: 'Bob Johnson', department_id: 1, salary: 80000 },
        ],
      },
      departments: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(50)',
          location: 'VARCHAR(100)',
        },
        sampleRows: [
          { id: 1, name: 'Engineering', location: 'Building A' },
          { id: 2, name: 'Marketing', location: 'Building B' },
        ],
      },
    },
    expectedColumns: ['name', 'department_name', 'location'],
  },
  {
    _id: 'assignment-14',
    title: 'LEFT JOIN',
    difficulty: 'Medium',
    description: 'Use LEFT JOIN to include all rows from left table',
    question: 'Write a SQL query to retrieve all departments and their employees (if any). Use LEFT JOIN so departments without employees are also shown.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department_id: 'INTEGER',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department_id: 1, salary: 75000 },
          { id: 2, name: 'Jane Smith', department_id: 2, salary: 65000 },
        ],
      },
      departments: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(50)',
          location: 'VARCHAR(100)',
        },
        sampleRows: [
          { id: 1, name: 'Engineering', location: 'Building A' },
          { id: 2, name: 'Marketing', location: 'Building B' },
          { id: 3, name: 'Sales', location: 'Building C' },
        ],
      },
    },
    expectedColumns: ['department_name', 'employee_name'],
  },
  {
    _id: 'assignment-15',
    title: 'Subquery',
    difficulty: 'Hard',
    description: 'Use subqueries to filter data',
    question: 'Write a SQL query to find all employees who earn more than the average salary. Use a subquery to calculate the average salary.',
    sampleData: {
      employees: {
        schema: {
          id: 'INTEGER',
          name: 'VARCHAR(100)',
          department: 'VARCHAR(50)',
          salary: 'DECIMAL(10,2)',
        },
        sampleRows: [
          { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
          { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
          { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
          { id: 4, name: 'Alice Brown', department: 'Sales', salary: 70000 },
        ],
      },
    },
    expectedColumns: ['id', 'name', 'department', 'salary'],
  },
];

const initializePostgreSQL = async () => {
  const client = await pgPool.connect();
  try {
    // Drop all existing tables
    await client.query(`DROP TABLE IF EXISTS employees CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS departments CASCADE;`);

    // Create departments table first (for foreign key references)
    await client.query(`
      CREATE TABLE departments (
        id INTEGER PRIMARY KEY,
        name VARCHAR(50),
        location VARCHAR(100)
      );
    `);

    await client.query(`
      INSERT INTO departments (id, name, location) VALUES
      (1, 'Engineering', 'Building A'),
      (2, 'Marketing', 'Building B'),
      (3, 'Sales', 'Building C');
    `);

    // Create employees table with both department (string) and department_id (for different assignments)
    await client.query(`
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name VARCHAR(100),
        department VARCHAR(50),
        department_id INTEGER,
        salary DECIMAL(10,2),
        hire_date DATE,
        FOREIGN KEY (department_id) REFERENCES departments(id)
      );
    `);

    // Insert comprehensive employee data for all assignments
    await client.query(`
      INSERT INTO employees (id, name, department, department_id, salary, hire_date) VALUES
      (1, 'John Doe', 'Engineering', 1, 75000, '2020-01-15'),
      (2, 'Jane Smith', 'Marketing', 2, 65000, '2019-03-20'),
      (3, 'Bob Johnson', 'Engineering', 1, 80000, '2018-06-10'),
      (4, 'Alice Brown', 'Marketing', 2, 70000, '2021-02-14'),
      (5, 'Charlie Wilson', 'Engineering', 1, 90000, '2017-11-05'),
      (6, 'Diana Prince', 'Sales', 3, 60000, '2022-05-20'),
      (7, 'Edward Norton', 'Engineering', 1, 85000, '2019-08-12'),
      (8, 'Fiona Apple', 'Marketing', 2, 72000, '2020-09-30');
    `);

    console.log('PostgreSQL tables initialized successfully');
  } catch (error) {
    console.error('Error initializing PostgreSQL:', error);
    throw error;
  } finally {
    client.release();
  }
};

const initializeMongoDB = async () => {
  const db = getMongoDB();
  try {
    // Clear existing assignments
    await db.collection('assignments').deleteMany({});
    
    // Insert sample assignments
    await db.collection('assignments').insertMany(sampleAssignments);
    
    console.log('MongoDB assignments initialized successfully');
  } catch (error) {
    console.error('Error initializing MongoDB:', error);
    throw error;
  }
};

const main = async () => {
  try {
    console.log('Initializing databases...');
    await initializeDatabases();
    
    console.log('Setting up PostgreSQL tables...');
    await initializePostgreSQL();
    
    console.log('Setting up MongoDB collections...');
    await initializeMongoDB();
    
    console.log('Database initialization complete!');
    process.exit(0);
  } catch (error) {
    console.error('Initialization failed:', error);
    process.exit(1);
  }
};

main();

