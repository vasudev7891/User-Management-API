# User Management API

A simple User Management RESTful Web Application built with Node.js, Express, and MySQL. It allows for creating, viewing, taking count, updating, and deleting users from a local MySQL database.

## Features
- **View User Count**: Shows the total number of users currently in the database.
- **List All Users**: Displays a list of all users.
- **Create User**: Add a new user to the database.
- **Edit User**: Update an existing user's username (requires password authentication).
- **Delete User**: Remove a user from the database (requires email and password authentication).
- **UUIDs**: Uses `uuid` to generate unique IDs for each user.
- **Fake Data**: Set up to use `@faker-js/faker` for mock data generation if needed.

## Technologies Used
- **Backend Framework**: Node.js & Express.js
- **Database**: MySQL (via `mysql2` package)
- **Templating Engine**: EJS (Embedded JavaScript)
- **Middleware**: `method-override` for PUT/PATCH/DELETE requests in forms.

## Prerequisites
- Node.js installed on your machine.
- MySQL installed and running locally.

## Database Setup
1. Open your MySQL client and create a database named `delta_app`:
   ```sql
   CREATE DATABASE delta_app;
   USE delta_app;
   ```
2. Create the `user` table:
   ```sql
   CREATE TABLE user (
       id VARCHAR(255) PRIMARY KEY,
       username VARCHAR(255) NOT NULL,
       email VARCHAR(255) NOT NULL UNIQUE,
       password VARCHAR(255) NOT NULL
   );
   ```
3. Check and update the database connection credentials in `index.js` based on your local MySQL setup:
   ```javascript
   const pool = mysql.createConnection({
       host: 'localhost',
       user: 'root', // update with your user
       database: 'delta_app',
       password: 'YOUR_PASSWORD', // update with your password
   });
   ```

## Installation
1. Navigate to the project directory.
2. Install the required Node.js dependencies:
   ```bash
   npm install
   ```
3. Start the Node.js server:
   ```bash
   node index.js
   ```
4. Open your web browser and go to `http://localhost:8080`.

## Application Routes
- `GET /` - Home route, displays total user count.
- `GET /user` - Displays a list of all existing users.
- `GET /user/new` - Renders the form to create a new user.
- `POST /user` - Handles the creation of a newly submitted user.
- `GET /user/delete` - Renders a form to enter credentials for deleting a user.
- `DELETE /user` - Processes user deletion upon successful authentication.
- `GET /user/:id/edit` - Renders a form to edit an existing user's username.
- `PATCH /user/:id` - Processes user update upon successful authentication.
