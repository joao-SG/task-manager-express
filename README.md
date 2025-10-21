# Task Manager Express API

A RESTful API for managing tasks built with Express.js, MongoDB, Mongoose, and TypeScript.

## 🎯 Features

- ✅ **CRUD Operations**: Create, Read, Update, Delete tasks
- ✅ **MongoDB Integration**: Persistent storage with Mongoose ODM
- ✅ **TypeScript**: Full type safety
- ✅ **Clean Architecture**: Controller-Service-Repository pattern
- ✅ **Environment Configuration**: Centralized config with validation using dotenv
- ✅ **Validation**: Input validation and error handling
- ✅ **Pagination**: Support for limit and offset
- ✅ **Filtering**: Filter by status and priority

## 📋 Task Model

```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  dueDate?: Date;
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   cd /Users/uva/SG/expressjs/beTrainingExercise2/task-manager-express
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Copy the example environment file and update with your credentials:
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and update the values:
   ```env
   PORT=3000
   NODE_ENV=development
   
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/task-manager
   
   # Or for MongoDB Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
   
   MONGODB_DB_NAME=task-manager
   CORS_ORIGIN=http://localhost:3000
   ```
   
   **Environment Variables:**
   - `PORT`: Server port (default: 3000)
   - `NODE_ENV`: Environment (development, production, test)
   - `MONGODB_URI`: MongoDB connection string (required)
   - `MONGODB_DB_NAME`: Database name (optional, default: task-manager)
   - `CORS_ORIGIN`: Allowed CORS origin (default: *)

4. **Start MongoDB:**
   ```bash
   # macOS
   brew services start mongodb-community

   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

## 📚 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### **GET /tasks**
Get all tasks with pagination.

**Query Parameters:**
- `limit` (optional): Number of tasks per page (default: 10, max: 100)
- `offset` (optional): Number of tasks to skip (default: 0)
- `status` (optional): Filter by status
- `priority` (optional): Filter by priority

**Example:**
```bash
curl http://localhost:3000/api/tasks?limit=10&offset=0&status=todo
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Complete project",
      "description": "Finish the task manager API",
      "status": "in_progress",
      "priority": "high",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "dueDate": "2024-01-15T12:00:00.000Z"
    }
  ],
  "pagination": {
    "limit": 10,
    "offset": 0,
    "total": 1,
    "hasMore": false
  }
}
```

#### **GET /tasks/:id**
Get a specific task by ID.

**Example:**
```bash
curl http://localhost:3000/api/tasks/507f1f77bcf86cd799439011
```

#### **POST /tasks**
Create a new task.

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the task manager API",
  "status": "todo",
  "priority": "high",
  "dueDate": "2024-01-15T12:00:00.000Z"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the task manager API",
    "priority": "high"
  }'
```

#### **PUT /tasks/:id**
Update an existing task.

**Request Body:** (all fields optional)
```json
{
  "title": "Updated title",
  "status": "in_progress",
  "priority": "urgent"
}
```

**Example:**
```bash
curl -X PUT http://localhost:3000/api/tasks/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"status": "done"}'
```

#### **DELETE /tasks/:id**
Delete a task.

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/507f1f77bcf86cd799439011
```

## ⚙️ Configuration

This project uses a centralized configuration system with environment variable validation.

### Configuration Files

- **`.env`**: Your local environment variables (never commit this!)
- **`.env.example`**: Template with all required variables
- **`src/config/env.config.ts`**: Centralized configuration with validation
- **`src/config/database.ts`**: MongoDB connection setup
- **`src/config/index.ts`**: Configuration exports

### Configuration Features

- ✅ **Automatic validation** of required environment variables
- ✅ **Type-safe configuration** with TypeScript
- ✅ **Centralized access** to config values
- ✅ **Environment-specific** settings
- ✅ **Helpful error messages** for missing or invalid config

### Configuration Usage

```typescript
import { config } from './config';

// Access configuration values
const port = config.port;
const dbUri = config.mongodb.uri;
const environment = config.nodeEnv;
```

## 🏗️ Project Structure

```
task-manager-express/
├── src/
│   ├── config/
│   │   ├── env.config.ts        # Environment configuration & validation
│   │   ├── database.ts          # MongoDB connection configuration
│   │   └── index.ts             # Config exports
│   ├── controllers/
│   │   └── task.controller.ts   # HTTP request handlers
│   ├── models/
│   │   └── task.model.ts        # Mongoose schema & model
│   ├── repositories/
│   │   └── task.repository.ts   # Database operations
│   ├── routes/
│   │   └── task.routes.ts       # API routes
│   ├── services/
│   │   └── task.service.ts      # Business logic
│   ├── types/
│   │   └── task.types.ts        # TypeScript interfaces
│   ├── utils/
│   │   └── response.util.ts     # Response formatting
│   ├── app.ts                   # Express application setup
│   └── server.ts                # Server entry point
├── .env                         # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🧪 Testing

### Manual Testing with cURL

**Create a task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn MongoDB",
    "description": "Complete MongoDB tutorial",
    "priority": "high",
    "dueDate": "2024-12-31"
  }'
```

**Get all tasks:**
```bash
curl http://localhost:3000/api/tasks
```

**Get specific task:**
```bash
curl http://localhost:3000/api/tasks/{task-id}
```

**Update task:**
```bash
curl -X PUT http://localhost:3000/api/tasks/{task-id} \
  -H "Content-Type: application/json" \
  -d '{"status": "done"}'
```

**Delete task:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/{task-id}
```

## 🔧 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

## 📚 Technologies Used

- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **TypeScript** - Type safety
- **dotenv** - Environment variables
- **CORS** - Cross-origin resource sharing

## 🎓 Learning Objectives

This project demonstrates:

- ✅ **Express.js** - RESTful API development
- ✅ **MongoDB** - NoSQL database integration
- ✅ **Mongoose** - Schema definition and data modeling
- ✅ **TypeScript** - Type-safe development
- ✅ **Clean Architecture** - Separation of concerns
- ✅ **CRUD Operations** - Complete data management
- ✅ **Error Handling** - Proper error responses
- ✅ **Validation** - Input validation and sanitization

## 📝 License

This project is for educational purposes.

