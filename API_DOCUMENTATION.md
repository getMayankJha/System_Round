# Authentication API Documentation

A complete RESTful API for user authentication with signup, login, password reset, and user profile management.

## Base URL
```
http://localhost:3000
```

## Features
- User registration with unique email validation
- JWT-based authentication (24-hour token validity)
- Secure password hashing with bcrypt
- Password reset via email link (5-minute expiration)
- User profile retrieval
- Clean, modular code structure

---

## API Endpoints

### 1. User Signup

**Endpoint:** `POST /api/auth/signup`

**Description:** Register a new user account with hashed password storage.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Success Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Missing required fields or password too short
- `409` - Email already exists
- `500` - Internal server error

**Validation Rules:**
- All fields are required
- Email must be unique
- Password minimum 6 characters

---

### 2. User Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com"
  }
}
```

**Error Responses:**
- `400` - Missing email or password
- `401` - Invalid credentials
- `500` - Internal server error

**Notes:**
- JWT token is valid for 24 hours
- Save the token for authenticated requests

---

### 3. Get User Details

**Endpoint:** `GET /api/auth/me`

**Description:** Retrieve authenticated user's profile information.

**Headers:**
```
Authorization: Bearer {your-jwt-token}
```

**Success Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `401` - Missing or invalid token
- `403` - Token expired
- `404` - User not found
- `500` - Internal server error

---

### 4. Forgot Password

**Endpoint:** `POST /api/auth/forgot-password`

**Description:** Initiate password reset process by generating a reset token.

**Request Body:**
```json
{
  "email": "john.doe@example.com"
}
```

**Success Response (200):**
```json
{
  "message": "If an account exists with this email, a password reset link has been sent"
}
```

**Error Responses:**
- `400` - Missing email
- `500` - Internal server error

**Important Notes:**
- Reset token expires in 5 minutes
- Previous unused tokens are invalidated
- Reset link is logged to console (in demo mode)
- In production, send via email service
- Generic response for security (prevents email enumeration)

**Reset Link Format:**
```
http://localhost:3000/reset-password?token={resetToken}
```

---

### 5. Reset Password

**Endpoint:** `POST /api/auth/reset-password`

**Description:** Reset user password using valid reset token.

**Request Body:**
```json
{
  "token": "your-reset-token-here",
  "newPassword": "newSecurePassword123",
  "confirmPassword": "newSecurePassword123"
}
```

**Success Response (200):**
```json
{
  "message": "Password has been reset successfully"
}
```

**Error Responses:**
- `400` - Missing fields, passwords don't match, password too short, or invalid/expired/used token
- `500` - Internal server error

**Token Validation:**
- Must exist in database
- Must not be expired (< 5 minutes old)
- Must not have been used previously
- Token is marked as used after successful reset

---

### 6. Health Check

**Endpoint:** `GET /health`

**Description:** Verify API is running.

**Success Response (200):**
```json
{
  "status": "OK",
  "message": "Auth API is running"
}
```

---

## Authentication Flow

### Standard Login Flow
1. User signs up via `POST /api/auth/signup`
2. User logs in via `POST /api/auth/login`
3. Receive JWT token in response
4. Include token in Authorization header for protected routes
5. Access user details via `GET /api/auth/me`

### Password Reset Flow
1. User requests password reset via `POST /api/auth/forgot-password`
2. Reset link is generated (logged to console in demo)
3. User clicks reset link (redirects to reset password page)
4. User enters new password on web page
5. Password is updated via `POST /api/auth/reset-password`
6. User can log in with new password

---

## Security Features

- **Password Hashing:** Bcrypt with 10 salt rounds
- **JWT Tokens:** 24-hour validity
- **Email Uniqueness:** Enforced at database level
- **Token Expiration:** Reset tokens expire after 5 minutes
- **Single-Use Tokens:** Reset tokens can only be used once
- **Generic Responses:** Forgot password returns same message whether email exists or not

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### Password Reset Tokens Table
```sql
CREATE TABLE password_reset_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token text UNIQUE NOT NULL,
  expires_at timestamptz NOT NULL,
  used boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
```

---

## Postman Collection

Import the `POSTMAN_COLLECTION.json` file into Postman for easy API testing:

1. Open Postman
2. Click "Import" button
3. Select `POSTMAN_COLLECTION.json` file
4. All endpoints will be available with example requests

**Collection Variables:**
- `baseUrl`: http://localhost:3000
- `token`: Set after successful login (used for authenticated endpoints)

---

## Running the Application

### Installation
```bash
npm install
```

### Start Server
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

The server will start at `http://localhost:3000`

---

## Testing Examples

### Using curl

**Signup:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get User (with token):**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Forgot Password:**
```bash
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com"
  }'
```

**Reset Password:**
```bash
curl -X POST http://localhost:3000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "your-token-here",
    "newPassword": "newPassword123",
    "confirmPassword": "newPassword123"
  }'
```

---

## Project Structure

```
project/
├── config/
│   └── db.js                 # Supabase database configuration
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── routes/
│   └── auth.js               # Authentication route handlers
├── utils/
│   └── emailService.js       # Email service (console logging in demo)
├── public/
│   └── reset-password.html   # Password reset UI page
├── server.js                 # Express server setup
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
├── POSTMAN_COLLECTION.json   # Postman API collection
└── API_DOCUMENTATION.md      # This file
```

---

## Environment Variables

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
JWT_SECRET=your-jwt-secret-key
PORT=3000
```

---

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message describing what went wrong"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Resource created
- `400` - Bad request (validation error)
- `401` - Unauthorized (missing/invalid credentials)
- `403` - Forbidden (expired token)
- `404` - Not found
- `409` - Conflict (duplicate email)
- `500` - Internal server error
