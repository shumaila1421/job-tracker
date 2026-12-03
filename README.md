# Job Tracker

A full-stack web application that helps users manage and track their job applications efficiently.

## Features

- User Registration and Login
- Add, View, Edit and Delete Job Applications
- Track Application Status
- Dashboard with Application Statistics
- Search and Filter Job Applications

## Technologies Used

**Frontend:** React.js, Vite, JavaScript, Tailwind CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcryptjs

## Project Structure

```text
Job-Tracker/
├── frontend/
└── backend/
```

## Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Job-Tracker
```

**2. Install Backend Dependencies**

```bash
cd backend
npm install
```

**3. Configure Environment Variables**

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**4. Start Backend**

```bash
npm run dev
```

**5. Install and Start Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Author

Full Stack Web Development Project
