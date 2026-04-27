# A beginner-friendly backend project using Node.js and Express.js to build a simple REST API.

## Overview

This repository contains a beginner-friendly backend built with Node.js and Express.js. It exposes a simple REST API for user authentication and post management, connected to MongoDB using Mongoose.

The application demonstrates:

- Creating an Express server
- Building RESTful API routes
- Structuring controllers, models, and routes
- Connecting to MongoDB with environment configuration
- Hashing passwords securely with bcrypt

## Tech Stack

- Node.js – JavaScript runtime
- Express.js – Web framework
- MongoDB + Mongoose – database and ODM
- dotenv – environment variable management
- bcrypt – password hashing
- nodemon – development auto-reload

## Application Structure

- `src/index.js` – loads environment variables, connects to MongoDB, and starts the server
- `src/app.js` – configures Express middleware and mounts route handlers
- `src/config/database.js` – connects to MongoDB using `process.env.MONGODB_URI`
- `src/routes/` – defines user and post endpoints
- `src/controllers/` – contains business logic for users and posts
- `src/models/` – defines Mongoose schemas for `User` and `Post`

## Features

- User registration with hashed passwords
- User login with password verification
- Dummy logout endpoint for session-style behavior
- Create, read, update, and delete posts
- Input validation for required fields
- MongoDB-backed persistence for users and posts

## Environment Variables

Create a `.env` file in the project root with:

```
PORT=8000
MONGODB_URI=your_mongodb_connection_string
```

## Install and Run

Install dependencies:

```bash
npm install
```

Run in development mode:

```bash
npm run dev
```

Run in production mode:

```bash
npm start
```

## API Endpoints

Base URL: `http://localhost:8000/api/v1`

### User routes

- `POST /users/register` – register a new user
- `POST /users/login` – authenticate an existing user
- `POST /users/logout` – logout endpoint

### Post routes

- `POST /posts/create` – create a new post
- `GET /posts/getPosts` – get all posts
- `PATCH /posts/update/:id` – update a post by id
- `DELETE /posts/delete/:id` – delete a post by id

## Notes

- Passwords are hashed automatically in `src/models/user.model.js` before saving.
- The server uses `express.json()` middleware to parse JSON request bodies.
- The app listens on `process.env.PORT` or `8000` by default.
