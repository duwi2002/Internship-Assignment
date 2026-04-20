# API Documentation - Authentication Service

This document provides detailed information about the REST API endpoints available in the backend service.

## Base URL
The API is accessible at: `http://localhost:5000/api`

---

## Endpoints

### 1. User Login
Authenticates a user and returns a JSON Web Token (JWT).

- **URL**: `/auth/login`
- **Method**: `POST`
- **Data Params**:
  ```json
  {
    "email": "admin@example.com",
    "password": "password123"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "success": true,
      "user": { "email": "admin@example.com" },
      "token": "eyJhbGciOiJIUzI1NiIsIn..."
    }
    ```
- **Error Responses**:
  - **Code**: 401 Unauthorized (Invalid credentials)
  - **Code**: 400 Bad Request (Missing fields)
  - **Code**: 500 Internal Server Error

---

### 2. Health Check
Verifies that the server is up and running.

- **URL**: `/health`
- **Method**: `GET`
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "status": "OK",
      "message": "Auth Backend is running"
    }
    ```

---

## Security
- **Authentication**: JWT (JSON Web Token)
- **Token Storage Recommendation**: Secure HTTP-only cookies or LocalStorage (for development).
- **CORS**: Enabled for all origins (configurable in `index.js`).
