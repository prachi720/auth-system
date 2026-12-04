# Task 3: User Authentication & Authorization System
A secure, token-based authentication and protected dashboard system built with **Node.js**, **Express.js**, **MySQL**, **bcrypt**, and **JSON Web Tokens (JWT)**.

# \## Google Drive
# \- \*\*Drive Link:\*\* \[https://drive.google.com/drive/folders/1j4GAC-MBxiF1KZyFhqInmhS9qIk2uwT1?usp=sharing]

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL (`secure_gate_db` — `accounts` table)
- **Security:** `bcrypt` (password hashing) & `jsonwebtoken` (JWT authentication)

## Setup & Run Instructions
1. **Clone the Repository:**
   ```bash
   git clone <your-task3-github-repo-url>
   cd task3-auth-system
   ```
2. **Import the Database Schema:**
   - Start **Apache** and **MySQL** in **XAMPP Control Panel**.
   - Open `http://localhost/phpmyadmin`, create the `secure_gate_db` database, and import `schema.sql`.
3. **Configure Environment Variables:**
   Create a `.env` file in the project root:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=secure_gate_db
   JWT_SECRET=your_super_secret_jwt_key
   ```
4. **Install Dependencies & Start the Server:**
   ```bash
   npm install
   node server.js
   ```

## API Endpoint Documentation

### 1. Register New User
- **Endpoint:** `POST /api/auth/register`
- **Request Body:**
  ```json
  {
    "name": "Aarav Patel",
    "email": "aarav@example.com",
    "password": "StrongPassword123"
  }
  ```
- **Response (`201 Created`):** `{ "message": "User registered successfully" }`
- **Error Handling:** Returns `400`/`409` if the email is already registered or fields are missing.

### 2. User Login
- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "aarav@example.com",
    "password": "StrongPassword123"
  }
  ```
- **Response (`200 OK`):** Returns a signed `token` and authenticated user details (`401 Unauthorized` for invalid credentials).

### 3. Protected Dashboard Route
- **Endpoint:** `GET /api/auth/dashboard`
- **Headers:** `Authorization: Bearer <jwt_token>`
- **Response (`200 OK`):** Grants access to protected user data; redirects or returns `401/403` when accessed without a valid token.

## Security Notes
- **Bcrypt Password Hashing:** Plain-text passwords are never stored in `secure_gate_db`; all passwords are salted and hashed via `bcrypt` (`hashed_pass` column) prior to database insertion.
- **JWT Route Protection:** Server-side middleware (`authMiddleware.js`) verifies the signature and expiration of every incoming Bearer token before allowing access to protected endpoints.
- **Secure Logout:** Logging out removes the active JWT from client storage and prevents unauthorized re-entry to the dashboard.
