# 🚀 Route - Assignment 7 Solution (Sequelize & Relational DBs)

Welcome to the solution repository for **Assignment 7**. This project implements a fully functional Express.js API using Sequelize ORM to manage Users, Posts, and Comments.

## 📁 Project Features

### 🛠️ Part 1: Sequelize Models
- Defined relationships between `User`, `Post`, and `Comment`.
- Applied built-in validation for Email formatting.
- Configured **Soft Delete (Paranoid)** for the `Post` model.
- Added custom validations: 
  - `checkPasswordLength`: Ensures passwords are > 6 characters.
  - `checkNameLength`: A `beforeCreate` hook ensuring User names are > 2 characters.

### 🌐 Part 2: APIs
The project follows a clean layered architecture (`Router` -> `Service`) and includes the following endpoints:

#### 🧑‍💻 Users APIs
- `POST /users/signup`: Registers a new user (Build & Save) with duplication checks.
- `PUT /users/:id`: Upserts a user skipping validation constraints.
- `GET /users/by-email`: Retrieves a user by their email address via query params.
- `GET /users/:id`: Fetches a user by Primary Key, excluding sensitive fields like `role`.

#### 📝 Posts APIs
- `POST /posts`: Creates a new post.
- `DELETE /posts/:postId`: Deletes a post securely (Authorizes owner via body `userId`).
- `GET /posts/details`: Retrieves posts with the author details and associated comments using eager loading.
- `GET /posts/comment-count`: Lists all posts with an aggregated count of their comments.

#### 💬 Comments APIs
- `POST /comments`: Bulk inserts multiple comments at once.
- `PATCH /comments/:commentId`: Updates a comment (Authorizes owner via body `userId`).
- `POST /comments/find-or-create`: Finds a specific comment or creates it if it doesn't exist.
- `GET /comments/search`: Searches for comments containing a specific word and returns the total count.
- `GET /comments/newest/:postId`: Retrieves the 3 most recent comments for a given post.
- `GET /comments/details/:id`: Gets a specific comment joined with its associated User and Post details.

---

## ⚙️ How to Run

1. Ensure your MySQL server is running.
2. Configure your database credentials in the `config/config.service.js` or `.env` file.
3. Install dependencies:
   ```bash
   npm install
Start the server:

Bash
npm start
🧪 Postman Collection
A fully configured Postman collection is included in this submission.

Meaningful Names: All endpoints are saved with descriptive names (e.g., 'Register New User', 'Get Posts with Comments').

Please import the collection link provided in the submission email to test the endpoints easily.

