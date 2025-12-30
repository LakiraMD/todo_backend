# Todo App Backend

Simple backend for a Todo application built with **Node.js**, **Express**, **MySQL**, and **Prisma**.
Provides **authentication (login/register)** and **protected Todo APIs** using **JWT**.

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* Prisma ORM
* JWT Authentication

---

## How to Run

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Setup environment variables

Create a `.env` file:

```

DATABASE_URL="mysql://johndoe:mypassword@localhost:3306/mydb?"
DATABASE_USER=your_user
DATABASE_PASSWORD=your_password
DATABASE_NAME=todo_db
DATABASE_HOST=localhost
DATABASE_PORT=3306
JWT_SECRET=your_super_secret_random_string_here
```

### 3️⃣ Setup database

```bash
npx prisma migrate dev
npx prisma generate
```

### 4️⃣ Start server

```bash
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## API Endpoints

### Auth

* `POST /auth/register`
* `POST /auth/login`

### Todos (Protected)

* `GET /todos`
* `POST /todos`

**Authorization Header**

```
Authorization: Bearer <JWT_TOKEN>
```

---
