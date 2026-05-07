# Todo App (React + TypeScript + ASP.NET Core)

This is a full-stack Todo application built as a practical assignment project.
It focuses on clean CRUD behavior, user-friendly validation, and simple local persistence with SQLite.

## Problem Statement

Build a small but realistic Todo app where users can:
- create tasks,
- view and filter tasks,
- mark tasks as completed,
- delete tasks,
- optionally assign deadlines.

The solution should include both frontend and backend validation and persist data locally.

## Tech Stack

- Frontend: React, TypeScript, Vite
- Backend: ASP.NET Core Web API (.NET 8), Entity Framework Core
- Database: SQLite

## Current Features

- Add todo with optional deadline
- Validation: title must be longer than 10 characters
- Table-based list view
- Mark todo as completed (toggle)
- Delete todo
- Filter todos by `All`, `Active`, `Completed`
- Overdue highlighting for incomplete past-deadline todos
- Loading and connection error states in UI

## Architecture

- Frontend runs on `http://localhost:5173`
- Backend runs on:
  - `http://localhost:5001`
  - `https://localhost:5000`
- Frontend calls relative `/api/*` endpoints
- Vite dev server proxies `/api` to backend (`http://localhost:5001`)
- Backend exposes REST endpoints and uses EF Core to store data in SQLite

## Prerequisites

| Tool | Version |
|------|---------|
| [.NET SDK](https://dotnet.microsoft.com/download) | 8.0+ |
| [Node.js](https://nodejs.org/) | 18+ |
| npm | 9+ |

## Setup and Run

### 1) Run backend

```bash
cd backend/TodoApi
dotnet restore
dotnet run
```

### 2) Run frontend

```bash
cd frontend
npm install
npm run dev
```

Open the app at `http://localhost:5173`.

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/todoitems` | Get all todos |
| GET | `/api/todoitems/{id}` | Get one todo by id |
| POST | `/api/todoitems` | Create todo |
| PUT | `/api/todoitems/{id}` | Update todo |
| PATCH | `/api/todoitems/{id}/complete` | Toggle completion |
| DELETE | `/api/todoitems/{id}` | Delete todo |

## Validation Rules

| Rule | Enforced in |
|------|-------------|
| Title length > 10 | Frontend + Backend |
| Deadline should not be in the past | Frontend |
| Overdue style applies to incomplete past-deadline todos | Frontend |