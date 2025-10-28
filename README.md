# JWT Authentication API

A Node.js REST API with JWT authentication built using Express.js, MongoDB, and Mongoose following the MVC pattern.

## Features

- User registration with password hashing
- User login with JWT token generation
- Protected routes with JWT middleware
- User information retrieval
- Comprehensive error handling
- Input validation

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

## Project Structure

```
JWT_env/
├── src/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── infoController.js  # User info logic
│   ├── middlewares/
│   │   ├── authMiddleware.js  # JWT verification
│   │   └── errorHandler.js    # Global error handling
│   ├── model/
│   │   └── User.js           # User schema
│   ├── routes/
│   │   ├── authRoutes.js     # Auth endpoints
│   │   └── infoRoutes.js     # Protected endpoints
│   └── views/                # (Future frontend views)
├── .env                      # Environment variables
├── index.js                  # Application entry point
└── package.json
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=8060
   DB_USER=your_mongodb_user
   DB_PASSWORD=your_mongodb_password
   DB_NAME=your_database_name
   ENCRYPT_SALT_ROUNDS=10
   JWT_SECRET=your_jwt_secret_key
   ```

4. Start the server:
   ```bash
   npm run dev  # Development mode with nodemon
   npm start    # Production mode
   ```

## API Endpoints

### Authentication Routes

#### 1. User Registration
- **POST** `/api/auth/register`
- **Description**: Register a new user
- **Body**:
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "gender": "male"
  }
  ```

#### 2. User Login
- **POST** `/api/auth/login`
- **Description**: Login user and get JWT token
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```

### Protected Routes

#### 3. Get User Information
- **GET** `/api/info/`
- **Description**: Get current user information (requires authentication)
- **Headers**:
  ```
  Authorization: Bearer <your_jwt_token>
  ```

## Usage Examples

### Registration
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

### Login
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
  -H "Authorization: Bearer <your_jwt_token>"
```

## Security Features

- Password hashing using bcryptjs with salt rounds
- JWT tokens with 24-hour expiration
- Protected routes with middleware authentication
- Input validation and sanitization
- Comprehensive error handling

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Duplicate user registration
- Invalid credentials
- JWT token errors (invalid/expired)
- Database connection errors
- General server errors

## License

ISC