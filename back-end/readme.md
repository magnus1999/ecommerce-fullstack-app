# E-Commerce API – Backend

This is the backend API for the E-Commerce Exam Project, developed with *Express.js*
and *MySQL*, using *JWT* authentication and Sequelize ORM. This backend handles
user authentication, product management, shopping carts, and order processing.

## Application Installation and Usage Instructions

1. **Install dependencies**

```bash
npm install
```

2. **Set up Environment Variables:**
    Create a .env file in the root directory and add what's in the *Environment Variables* section.

3. **Set Up the Database:**
    - Refer to the *DATABASE* section

4. **Run the Application (Generates Swagger + starts server):**
```bash
npm start
```
The server is now running on http://localhost:3000 and ready for use

## Environment Variables

```bash
ADMIN_USERNAME =
ADMIN_PASSWORD =
DATABASE_NAME =
DIALECT =
DIALECTMODEL =
PORT =
HOST =
TOKEN_SECRET =
```

## DATABASE

**Database Creation**

To create the database, execute the following SQL script:

```sql
CREATE DATABASE your_db_name_here;
```

Make sure your MySQL server is running and the credentials in **.env** match your
local DB user, then Sequelize will automatically create the required tables in the **your_dbname_here** database

## API Documentation (Swagger)

Swagger documentation is available at:

```bash
http://localhost:3000/doc
```

## Testing

Tests are written with **Jest** and **Supertest**

### Covered Scenarios
    - User Login
    - Creating Category/Brand/Product
    - Fetching created product
    - Updating Category/Brand/Product
    - Fetching updated product
    - Soft Deleting updated product

### Automatic Cleanup
- The test suite creates and deletes:
    - Test category
    - Test Brand
    - Test Product
- DB connection is closed automatically after tests

### Run tests:
```bash
npm test
```

## NodeJS Version Used

This project was developed and tested with Node.js v22.x