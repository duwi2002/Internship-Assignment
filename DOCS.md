# Project Documentation - Architecture & Design

## Overview
This project is a full-stack authentication application built for a technical assignment. It features a modern, mobile-responsive UI and a secure Express.js backend.

## 🏛️ Architecture

### Frontend (Next.js Application)
- **Framework**: Next.js 15 with App Router.
- **Styling**: Vanilla CSS with **CSS Modules**. This was chosen to preserve maximum flexibility and follow premium design patterns without the constraints of utility frameworks.
- **Components**: modularized into `@/components` for reusability. Key components include `Button`, `InputField`, and `SocialIcons`.
- **State Management**: React Hooks (`useState`) for form and loading states.
- **Data Fetching**: Native `fetch` API for optimized client-server communication.

### Backend (Express.js Server)
- **Runtime**: Node.js with Express.
- **Security**: 
  - **JWT**: Stateless authentication using JSON Web Tokens.
  - **CORS**: Configured for cross-origin resource sharing.
  - **Dotenv**: Environment variable management for sensitive data like `JWT_SECRET`.
- **Routes**: Separated into dedicated modules for clean code organization.

## 🎨 Design Decisions

### Premium Aesthetic
To match the provided UI/UX design closely, we implemented:
- **Glassmorphism**: Subtle backgrounds and shadows to create depth.
- **Vibrant Color Palette**: A mix of deep greens and lime highlights to match modern design trends.
- **Mobile-First Approach**: The app is optimized for an "iPhone" aspect ratio but remains fully functional on desktop.
- **Custom Assets**: Generated minimalist line-art illustrations to enhance the landing page experience.

## 📁 Folder Structure
```bash
/Assignment
├── /backend
│   ├── routes/          # API route definitions
│   ├── index.js          # Express app entry point
│   └── .env              # Backend configuration
└── /frontend
    ├── src/app/          # Next.js pages (Landing, Login)
    ├── src/components/   # Reusable UI elements
    └── public/           # Static assets (illustrations)
```

## 🔄 Future Enhancements
- Integration with real OAuth providers (Google/Apple).
- Persistent storage using MongoDB or PostgreSQL.
- Enhanced form validation using libraries like `Zod`.
