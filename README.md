# Intern Task Management API

This is a simple REST API I built for managing interns and the tasks assigned to them. Made with Node.js, Express and MongoDB (using Mongoose for the schema/validation part).

The idea is basically two collections - Interns and Tasks - where each task is linked to one intern. Nothing too fancy, just CRUD operations with proper validation and error handling.

## What's used

- Node.js + Express for the server/routing
- MongoDB + Mongoose for the database
- Helmet, CORS and a couple other packages for basic security
- dotenv for keeping config out of the code

## Folder structure

I kept things separated by responsibility so it's easier to maintain:

```
src/
├── config/database.js       -> mongoose connection
├── controllers/              -> actual logic for each route
├── models/                   -> Intern.js and Task.js schemas
├── routes/                   -> route definitions
├── middleware/                -> error handler + id validation
├── utils/                    -> small helpers (asyncHandler, ApiError)
├── app.js                    -> express app setup (middleware, routes)
└── server.js                 -> starts the server + connects db
```

## How to run it

1. Clone this repo and go into the folder

```
git clone <your-repo-url>
cd intern-task-api
```

2. Install everything

```
npm install
```

3. Set up your `.env`

There's a `.env.example` file in the repo, just copy it:

```
cp .env.example .env
```

and fill it in with your own Mongo URI:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/intern_evaluation
NODE_ENV=development
```

(the `.env` file is git-ignored on purpose, don't commit it)

4. Start the server

```
npm run dev
```

that uses nodemon so it restarts on file changes. For a normal start without nodemon just do `npm start`.

If everything connects fine you should see something like:

```
MongoDB connected: cluster0-xxxxx.mongodb.net
Server running on port 5000
```

## Endpoints

### Interns

```
POST   /api/interns          create an intern
GET    /api/interns          get all interns
GET    /api/interns/:id      get one intern
PUT    /api/interns/:id      update an intern
DELETE /api/interns/:id      delete an intern
GET    /api/interns/:id/tasks   all tasks belonging to that intern
```

Body when creating an intern:

```json
{
  "name": "Ahmed",
  "email": "ahmed@gmail.com",
  "technology": "Node.js",
  "status": "Active"
}
```

A few rules on this:
- name has to be at least 3 characters
- email obviously has to be a real email format, and it has to be unique (tried creating the same email twice while testing and got a 409 Conflict, which is expected)
- status can only be Active / Inactive / Completed, anything else gets rejected

### Tasks

```
POST   /api/tasks          create a task
GET    /api/tasks          get all tasks
GET    /api/tasks/:id      get one task
PUT    /api/tasks/:id      update a task
DELETE /api/tasks/:id      delete a task
```

Body when creating a task:

```json
{
  "title": "Develop Login API",
  "description": "Create an authentication API",
  "intern": "INTERN_MONGODB_ID",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-08-20"
}
```

Note: `intern` needs to be an actual existing intern's MongoDB `_id`, otherwise it'll throw a 404 saying intern not found (checked this before creating the task, not just relying on the DB to fail).

priority: Low / Medium / High
status: Pending / In Progress / Completed

## Response format

I kept the response shape consistent everywhere, success or fail:

```json
{
  "success": true,
  "message": "Intern created successfully",
  "data": { }
}
```

```json
{
  "success": false,
  "message": "Intern not found"
}
```

All the error handling goes through one central middleware (`middleware/errorHandler.js`) so I don't have to repeat try/catch logic everywhere. It also catches Mongoose specific stuff like duplicate email errors and invalid ObjectId errors and turns them into proper messages instead of some ugly Mongo stack trace.

## Security stuff

- helmet for setting safer HTTP headers
- cors enabled
- request body capped at 10kb (`express.json({ limit: "10kb" })`) so someone can't send a massive payload
- rate limiting - max 200 requests per 15 mins per IP on the `/api` routes
- mongo-sanitize to strip out `$` and `.` from incoming data so people can't try NoSQL injection through query params/body

## Testing it

There's a Postman collection in the repo (`Intern-Task-Management-API.postman_collection.json`), import that into Postman. It uses a `baseUrl` variable pointing to `http://localhost:5000` by default, and `internId` / `taskId` variables that you'll need to update manually after creating records (copy the `_id` from the response and paste it in).

Order to test in: create an intern first, grab its id, then use that id when creating a task.

## Notes to self / things I'd improve later

- pagination isn't implemented on the GET all endpoints, would add that if the dataset grows
- could add JWT auth if this needed to be a real production system, right now there's no auth layer at all
- tests (Jest/Supertest) aren't included, ran out of time for that in the 3 hours
