# Postman API Documentation

## Setup Instructions

1. Import the `postman_collection.json` file into Postman
2. Set the environment variable `baseUrl` to `http://localhost:8060`
3. After successful login, copy the token from the response and set it as the `token` environment variable

## API Endpoints

### 1. User Registration

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "gender": "male"
}
```

**Success Response (201):**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "username": "john_doe",
    "email": "john@example.com",
    "gender": "male",
    "createdAt": "2023-09-06T10:30:00.000Z",
    "updatedAt": "2023-09-06T10:30:00.000Z"
  }
}
```

**Error Responses:**

*400 - Missing Fields:*
```json
{
  "status": "error",
  "message": "All fields are required"
}
```

*400 - User Already Exists:*
```json
{
  "status": "error",
  "message": "User already exists with this email"
}
```

---

### 2. User Login

**Endpoint:** `POST /api/auth/login`

**Description:** Login user and receive JWT token

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "User logged in successfully",
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "john@example.com",
      "gender": "male"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjhhMWIyYzNkNGU1ZjZhN2I4YzlkMCIsImlhdCI6MTY5Mzk5ODYwMCwiZXhwIjoxNjk0MDg1MDAwfQ.example_signature"
  }
}
```

**Error Responses:**

*400 - Missing Fields:*
```json
{
  "status": "error",
  "message": "Email and password are required"
}
```

*401 - Invalid Credentials:*
```json
{
  "status": "error",
  "message": "Invalid email or password"
}
```

---

### 3. Get User Information (Protected Route)

**Endpoint:** `GET /api/info/`

**Description:** Retrieve current user information using JWT token

**Request Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "User information retrieved successfully",
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "john@example.com",
      "gender": "male",
      "createdAt": "2023-09-06T10:30:00.000Z",
      "updatedAt": "2023-09-06T10:30:00.000Z"
    }
  }
}
```

**Error Responses:**

*401 - No Token:*
```json
{
  "status": "error",
  "message": "Access denied. No token provided."
}
```

*401 - Invalid Token Format:*
```json
{
  "status": "error",
  "message": "Invalid token format. Use Bearer <token>"
}
```

*401 - Invalid Token:*
```json
{
  "status": "error",
  "message": "Invalid token"
}
```

*401 - User Not Found:*
```json
{
  "status": "error",
  "message": "User not found"
}
```

## Testing Workflow

### Step 1: Register a New User
1. Use the "Register User" request
2. Provide valid user data
3. Verify successful registration (201 status)

### Step 2: Login
1. Use the "Login User" request
2. Provide the same email and password from registration
3. Copy the token from the response
4. Set the token as an environment variable in Postman

### Step 3: Access Protected Route
1. Use the "Get User Info" request
2. Ensure the Authorization header is set to `Bearer {{token}}`
3. Verify user information is returned (200 status)

## Environment Variables

Set these variables in your Postman environment:

| Variable | Value | Description |
|----------|-------|-------------|
| `baseUrl` | `http://localhost:8060` | Base URL for the API |
| `token` | `<jwt_token_from_login>` | JWT token for authentication |

## Common Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created (successful registration) |
| 400 | Bad Request (validation errors, missing fields) |
| 401 | Unauthorized (invalid credentials, missing/invalid token) |
| 500 | Internal Server Error |

## Security Notes

- JWT tokens expire after 24 hours
- Passwords are hashed using bcryptjs with salt rounds
- Always use HTTPS in production
- Store JWT tokens securely (not in localStorage for production apps)
- The API uses Bearer token authentication format