# Team Task Manager

A full-stack Team Task Manager web application where users can create projects, assign tasks, and track task progress with role-based access.

## Live Links

- Frontend: https://team-task-manager-frontend-delta.vercel.app
- Backend: https://team-task-manager-backend-production-886c.up.railway.app

## Features

- User Signup and Login
- JWT Authentication
- Role-based access for Admin and Member
- Create and manage projects
- Create tasks and assign them to users
- Track task status: TODO, IN_PROGRESS, COMPLETED
- Priority-based task management: HIGH, MEDIUM, LOW
- Dashboard with project and task statistics
- My Tasks page for assigned tasks
- Backend deployed on Railway
- Frontend deployed on Vercel

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Java
- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- Hibernate
- MySQL

### Deployment
- Railway for backend and database
- Vercel for frontend
- GitHub for version control

## Demo Credentials

### Admin
Email: admin@test.com  
Password: 123

### Member 1
Email: rahul@test.com  
Password: 123

### Member 2
Email: aisha@test.com  
Password: 123

## Project Flow

1. Admin signs up and logs in.
2. Admin creates projects.
3. Admin creates tasks and assigns them to members.
4. Members log in and view their assigned tasks.
5. Members update task status.
6. Dashboard updates task and project statistics.

## API Overview

### Authentication
- POST `/api/auth/signup`
- POST `/api/auth/login`

### Projects
- GET `/api/projects`
- POST `/api/projects`
- PUT `/api/projects/{id}`

### Tasks
- POST `/api/tasks`
- GET `/api/tasks/my`
- PATCH `/api/tasks/{id}/status`

### Dashboard
- GET `/api/dashboard`

## How to Run Locally

### Backend

```bash
cd team-task-manager-backend
mvn spring-boot:run

### Frontend
'''bash
cd team-task-manager-frontend
npm install
npm run dev
