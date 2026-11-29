
# CivicPulse Backend

This repository contains the backend API for CivicPulse, a Smart City Infrastructure Management Platform.

The backend manages authentication, authorization, infrastructure issues, departments, teams, staff assignments, notifications, and issue activity tracking.

## Technology Stack

- Node.js
- Express.js
- JavaScript
- MongoDB
- Mongoose
- Better Auth
- Cloudinary

## Features

- Authentication and session management
- Role-based access control
- Department management
- Team management
- Staff account management
- Infrastructure issue creation and management
- Issue assignment
- Issue status updates
- Image uploads
- Issue activity history
- Notifications
- Search, filtering, and pagination
- Dashboard statistics

## User Roles

| Role | Permissions |
|---|---|
| Admin | Manage users, departments, teams, and issue assignments |
| Department Manager | Monitor and manage department issues |
| Maintenance Staff | Manage assigned maintenance tasks |
| Citizen | Submit and track infrastructure complaints |

## Issue Workflow

```text
Submitted
    ↓
Under Review
    ↓
Assigned
    ↓
In Progress
    ↓
Resolved
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/issues | Get issues |
| GET | /api/issues/:id | Get issue details |
| GET | /api/issues/:id/activities | Get issue activity history |
| GET | /api/issues/stats | Get issue statistics |
| GET | /api/issues/stats/category | Get category statistics |
| PATCH | /api/issues/:id/status | Update issue status |
| PATCH | /api/issues/:id/assign | Assign an issue |

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/sumaiya6722/civicpulse-server
cd civicpulse-server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_better_auth_secret

BETTER_AUTH_URL=http://localhost:5000

FRONTEND_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

CLOUDINARY_API_KEY=your_cloudinary_api_key

CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Start the server

```bash
npm run dev
```

Backend runs at:

http://localhost:5000

## Database Models

- User
- Department
- Team
- Issue
- IssueActivity
- Notification

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Maintenance Staff | demo.road.repair.team.1@example.com | CivicPulseDemo@2026 |

## Security

- Better Auth handles authentication and sessions.
- Protected routes require authentication.
- Role-based authorization controls access.
- Maintenance staff can only update issues assigned to their teams.
- Sensitive configuration is stored in environment variables.

## Frontend Repository

[Civicpulse-client](https://github.com/sumaiya6722/civicpulse-client)

## Developer

CivicPulse – Smart City Infrastructure Management Platform.
