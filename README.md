# Full-Stack Authentication App

This is a premium, responsive authentication system built with Next.js (Frontend) and Express.js (Backend), based on the provided UI/UX design.

## Features
- **Landing Page**: Modern coaching landing page with social login options.
- **Login Page**: Functional login form with input validation and password toggle.
- **Backend API**: Node.js Express server with JWT authentication.
- **Responsive Design**: Optimized for both mobile (iPhone-size) and desktop.
- **Premium Aesthetics**: Custom styling with glassmorphism and subtle animations.

## Tech Stack
- **Frontend**: Next.js 15, React, Lucide Icons, Vanilla CSS (CSS Modules).
- **Backend**: Express.js, JWT, CORS, Dotenv.

## Getting Started

### Prerequisites
- Node.js installed on your machine.

### Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project folder.
2. **Setup Backend**:
   - Navigate to `backend/`
   - Create a `.env` file (template provided in the repo).
   - Run `npm install`
   - Run `npm run dev` (starts on http://localhost:5000)
3. **Setup Frontend**:
   - Navigate to `frontend/`
   - Run `npm install`
   - Run `npm run dev` (starts on http://localhost:3000)

## Default Credentials
For testing purposes, the following user is pre-configured in the backend:
- **Email**: `admin@example.com`
- **Password**: `password123`

## Documentation
For more detailed technical information, please refer to:
- **[API Documentation](file:///e:/Y3S1/Assignment/API.md)**: Details on backend endpoints and request/response formats.
- **[Architecture & Design](file:///e:/Y3S1/Assignment/DOCS.md)**: Explanation of the tech stack, design choices, and folder structure.

## Deployment
- **Frontend**: Deploy to Vercel (connect GitHub and select `frontend/` directory).
- **Backend**: Deploy to Render (select Web Service, and point to `backend/` directory).

