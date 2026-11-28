# Osumare Task Management REST API

A RESTful Task Management API built with **Node.js** and **Express.js**, supporting full CRUD operations with in-memory data storage, input validation, centralized JSON error handling, and JWT-based authentication for write operations.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JSON Web Tokens (`jsonwebtoken`)
- **Environment Management:** `dotenv`

## Project Structure

```text
osumare-task-api/
├── data/
│   └── tasks.js          # In-memory task collection and ID generator
├── middleware/
│   └── auth.js           # JWT verification middleware
├── routes/
│   └── taskRoutes.js     # CRUD route handlers for /tasks
├── .env.example          # Environment variable template
├── .gitignore
├── package.json
└── server.js             # Express server setup, login route, and error handlers
```

## Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ShaikhImadoddin/task-api.git
   cd task-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the project root:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the server:**
   ```bash
   # Standard mode
   npm start

   # Development mode (with nodemon)
   npm run dev
   ```
   The API runs at `http://localhost:5000`.

## API Documentation

### 1. Health Check

- **Endpoint:** `GET /`
- **Auth Required:** No
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Server is running"
  }
  ```

### 2. Authentication

- **Endpoint:** `POST /auth/login`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Login successful.",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 3. Task Endpoints

For protected routes, include the header:
`Authorization: Bearer <your_token>`

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/tasks` | No | Retrieve all tasks |
| `GET` | `/tasks/:id` | No | Retrieve a single task by numeric ID |
| `POST` | `/tasks` | **Yes** | Create a new task |
| `PUT` | `/tasks/:id` | **Yes** | Update an existing task by ID |
| `DELETE` | `/tasks/:id` | **Yes** | Delete a task by ID |

#### Create Task — `POST /tasks`
- **Request Body:**
  ```json
  {
    "title": "Complete backend assignment",
    "description": "Implement REST endpoints, JWT auth, and documentation",
    "completed": false
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "success": true,
    "message": "Task created successfully.",
    "data": {
      "id": 3,
      "title": "Complete backend assignment",
      "description": "Implement REST endpoints, JWT auth, and documentation",
      "completed": false
    }
  }
  ```

#### Update Task — `PUT /tasks/:id`
Supports partial updates (`title`, `description`, or `completed`):
- **Request Body:**
  ```json
  {
    "completed": true
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Task updated successfully.",
    "data": {
      "id": 3,
      "title": "Complete backend assignment",
      "description": "Implement REST endpoints, JWT auth, and documentation",
      "completed": true
    }
  }
  ```

#### Delete Task — `DELETE /tasks/:id`
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Task deleted successfully.",
    "data": {
      "id": 3,
      "title": "Complete backend assignment",
      "description": "Implement REST endpoints, JWT auth, and documentation",
      "completed": true
    }
  }
  ```

#### Error Responses (`400`, `401`, `404`, `500`)
All validation, authorization, and routing errors return a consistent JSON structure:
```json
{
  "success": false,
  "message": "Task with ID 99 not found."
}
```

## Development Approach

- **Modular Separation of Concerns:** Divided routing (`routes/taskRoutes.js`), authentication (`middleware/auth.js`), data storage (`data/tasks.js`), and server bootstrapping (`server.js`) into dedicated modules for clarity and maintainability.
- **Collision-Free ID Generation:** Used an incrementing `getNextId()` counter rather than `tasks.length + 1` so deleting a task never causes duplicate IDs when creating subsequent tasks.
- **Strict Input Validation & Partial Updates:** Validated numeric IDs (`isNaN`), non-empty trimmed titles, and explicit boolean checks (`typeof completed === "boolean"`) so `PUT` requests safely update individual fields without overwriting existing properties.
- **Public Read / Protected Write Security:** Left `GET` endpoints open for easy viewing while protecting `POST`, `PUT`, and `DELETE` behind JWT verification middleware.
- **Centralized JSON Error Handling:** Added catch-all `404` middleware and a global Express error handler so undefined routes and malformed JSON payloads return structured JSON instead of default HTML error pages.