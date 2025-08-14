# Car Review App

A simple React + Node + PostgreSQL application for storing and reviewing car details. The app uses Docker to run frontend, backend, and database services together.

---

## Features
- Add car records (make, model, year) via the frontend UI
- Search cars in the database
- Backend uses Node.js + Express
- Database is PostgreSQL
- Frontend is React (Vite)

---

## Prerequisites
- [Docker](https://www.docker.com/get-started) installed
- [Docker Compose](https://docs.docker.com/compose/install/) installed

---

## Setup

1. **Clone the repository**
```bash
git clone https://github.com/<username>/car-review-app.git
cd car-review-app
```
---

2. **Setup environment variables for your project. Initialize variables in a .env file in your project root. Sample below:**
```bash
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=car_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=db
DB_PORT=5432
DB_NAME=car_db
VITE_API_BASE_URL=http://backend:5000
```
---

3. **Ensure init.sql exists in db/init.sql to create the cars table:** 
```sql
    CREATE TABLE IF NOT EXISTS cars (
        id SERIAL PRIMARY KEY,
        make VARCHAR(50) NOT NULL,
        model VARCHAR(50) NOT NULL,
        year VARCHAR(10) NOT NULL
        );
```
---

## Running the Application
1. **Use Docker compose to start all services**
```bash
docker compose up --build
```
	- Frontend (React/Vite) → http://localhost:5173
	- Backend (Express API) → http://localhost:5000
	- PostgreSQL → localhost:5432 (username/password: from .env)

## Stopping the Application
```bash
docker compose down
```
---

## Notes for students
- Frontend API requests are configured via VITE_API_BASE_URL in .env
- Backend reads database connection info from environment variables
- Docker handles networking between frontend, backend, and Postgres automatically
- All node_modules and build artifacts are ignored via .gitignore
