# Chai Backend

**A Node.js and Express learning project for RESTful user account APIs.**

## Project overview

This project explores server-side development using Express and MongoDB, with a focus on user registration, authentication, profile management, and media uploads.

## Technology stack

| Layer | Technologies |
|---|---|
| Runtime | Node.js, JavaScript (ES modules) |
| Web framework | Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| File uploads | Multer, Cloudinary |
| Development | Nodemon, dotenv |

## API modules

The user router is mounted at `/api/v1/users`.

- Registration, login, logout and token refresh
- Current user and account updates
- Password changes
- Avatar and cover image updates
- Channel profiles and watch history

## Local development

Prerequisites: Node.js, npm and a MongoDB database.

```bash
git clone https://github.com/sppatelshiv-11y/chai-backend.git
cd chai-backend
npm install
npm run dev
```

Create a local `.env` before starting the server. Configure `MONGODB_URI`, `PORT`, and any authentication and Cloudinary environment variables required by the source. Keep credentials out of Git. The default port is 8000.

## Project structure

- `src/index.js` — entry point
- `src/db/` — database connection
- `src/routes/` — API route definitions
- `src/controllers/` — user-related application logic
- `src/middlewares/` — authentication and upload handling

## Status

Backend learning project; production readiness and automated test coverage have not been established. Before deployment, review configuration, validation, logging, authentication and error handling. In particular, avoid logging full request bodies that may contain credentials.

For a more comprehensive backend portfolio project, see [SlotSafe Backend](https://github.com/sppatelshiv-11y/SlotSafe-Backend).
