# Backend Service

This directory contains the Express-based backend for the Siembra Vida project.

## Setup

1. Copy `.env.example` to `.env` and fill in your values (especially `DATABASE_URL`).
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the server:
   ```sh
   npm run dev
   ```
   or `npm start` for production.

The server listens on `http://localhost:3001` by default and exposes routes under `/api`.

Authentication routes are available under `/api/auth` (register/login) and protected routes require a valid JWT. Roles are supported (e.g., `user`, `admin`).

To set up the database table run the SQL in `migrations/create_users_table.sql` or use your preferred migration tool.

### Folder structure

- `app.js` - entry point
- `src/config` - configuration (database connection, etc.)
- `src/routes` - express routers
- `src/controllers` - request handlers
- `src/services` - business logic
- `src/models` - database models/queries
- `src/middlewares` - express middleware

Feel free to expand controllers/models as new features are added.
