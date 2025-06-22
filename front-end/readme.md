# E-Commerce API - Frontend

This is the admin frontend interface for the E-Commerce Exam Project, built using Express.js and EJS for server-side rendering. It provides pages for managing users, products, orders, carts, and more, with only admin access.

## Application Installation and Usage Instructions

1. **Install dependencies**

```bash
npm install
```

2. **Set up Environment Variables:**
    Create a .env file in the root directory and add what's in the *Environment Variables* section.

3. **Run the Application (Generates Swagger + starts server):**
```bash
npm start
```

4. **Access the Admin Front-end:**
Open your browser and navigate to http://localhost:3001

## Environment Variables

```bash
PORT =
HOST =
TOKEN_SECRET =
```

## Features

- Product Management 
    Add, edit, delete and restore products

- Brand and Category Management 
    Add, delete and restore brands and categories

- User and Membership Management
    View user accounts and their membership details

- Order Management
    View orders and update statuses

## Built With

- Express.js
- EJS
- Bootstrap
- Axios

## NodeJS Version Used

This project was developed and tested with Node.js v22.x