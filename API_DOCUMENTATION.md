# JWT Authentication API Documentation

## Base URL
```
http://localhost:8060
```

## Authentication
This API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### 1. User Registration

**POST** `/api/auth/register`

Register a new user account.

#### Request Body
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "gender": "male"
}
```

#### Response

**Success (201)**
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

**Error (400)**
```json
{
  "status": "error",
  "message": "User already exists with this email"
}
```

---

### 2. User Login

**POST** `/api/auth/login`

Login user and receive JWT token.

#### Request Body
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Response

**Success (200)**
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
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error (401)**
```json
{
  "status": "error",
  "message": "Invalid email or password"
}
```

---

### 3. Get User Information

**GET** `/api/info/`

Retrieve current user information (Protected Route).

#### Headers
```
Authorization: Bearer <your_jwt_token>
```

#### Response

**Success (200)**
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

**Error (401)**
```json
{
  "status": "error",
  "message": "Access denied. No token provided."
}
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 500 | Internal Server Error |

## cURL Examples

### Register User
```bash
curl -X POST http://localhost:8060/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "gender": "male"
  }'
```

### Login User
```bash
curl -X POST http://localhost:8060/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

### Get User Info
```bash
curl -X GET http://localhost:8060/api/info/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```