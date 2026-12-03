# Job Tracker – Full Stack Web Application

A full-stack Job Tracker application built with the MERN stack to help users organize, manage, and track their job applications efficiently.

Users can securely register, log in, manage their job applications, monitor application statuses, and view their application statistics through a personalized dashboard.

## Features

- **User Authentication:** Secure registration and login using JWT.
- **Application Management:** Add, view, update, and delete job applications.
- **Application Tracking:** Track job application statuses such as Applied, Interview, Offer, and Rejected.
- **Dashboard:** View application statistics through a personalized dashboard.
- **Search & Filter:** Easily search and filter job applications.

## Technologies Used

| Category       | Technologies                             |
| -------------- | ---------------------------------------- |
| Frontend       | React.js, Vite, JavaScript, Tailwind CSS |
| Backend        | Node.js, Express.js                      |
| Database       | MongoDB, Mongoose                        |
| Authentication | JWT, bcryptjs                            |

## Project Structure

```text
Job-Tracker/
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── src/
│   └── package.json
│
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB account or local MongoDB installation
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/shumaila1421/job-tracker
cd Job-Tracker
```

**2. Setup Backend**

```bash
cd backend
npm install
```

**3. Configure Environment Variables**

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**4. Start Backend Server**

```bash
npm run dev
```

**5. Setup Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend development server will start using Vite.

## Future Improvements

- Deploy the application online.
- Add password reset functionality.
- Improve dashboard analytics.
- Add more advanced filtering options.

## Author

Full Stack Web Development Project
