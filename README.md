# To-Do List REST API

A REST API for creating, retrieving, updating and deleting
tasks using Node.js, Express, Mongoose and MongoDB Atlas.

## Features

- Create, retrieve, update and delete tasks.
- Filter completed and incomplete tasks.
- Validate task data and IDs.
- Handle invalid requests and server errors.
- Store task records in MongoDB Atlas.

## Installation and Setup

1. Run npm install.
2. Follow the instructions in DATABASE_SETUP.md.
3. Configure the .env file.
4. Run npm run dev.

The API runs at http://localhost:3000/api/tasks.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a specific task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Use completed=true or completed=false to filter tasks.

## Testing

The API was tested using the REST Client extension in
Visual Studio Code. The requests are included in requests.http.

CRUD operations, task filtering, input validation, error
handling and database persistence were successfully tested.

## Database

MongoDB Atlas is used for persistent storage. Task records
are stored in the tasks collection of the todo_service
database.