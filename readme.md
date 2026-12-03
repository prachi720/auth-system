# Task 3: User Authentication & Authorization System
Secure authentication system using Node.js, Express, MySQL, bcrypt, and JSON Web Tokens (JWT).

## Setup Instructions
1. Import `schema.sql` into MySQL / phpMyAdmin.
2. Create a `.env` file with your DB credentials and `JWT_SECRET`.
3. Run `npm install` and start the server with `node server.js`.

## API Endpoints
- `POST /api/auth/register` — Registers a new user and hashes password with bcrypt.
- `POST /api/auth/login` — Authenticates user and returns a signed JWT token.
- `GET /api/auth/dashboard` — Protected route requiring a valid `Bearer <token>` header.

## Security Notes
- Passwords are never stored in plain text; they are hashed using `bcrypt` before saving to MySQL.
- Protected routes verify JWT signatures and expiration via `authMiddleware.js`.
