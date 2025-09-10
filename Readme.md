# Task Management Dashboard

A clean, modern, and responsive full-stack application that displays and filters tasks from an external API. Built with React, TypeScript, Tailwind CSS, Node.js, and Express

### Features

- Dynamic Task Display: Fetch and display a live list of tasks from an external API.
- Advanced Filtering: Task ID (Exact Match), Project ID (Exact Match), Assignee ID (Exact Match), Task Name (Keyword / Contains).
- Reset Functionality: A "Reset" button clears all active filters to show the full list.
- Professional UI/UX: Clean card-based layout, informative metadata (status, priority, due date, creator, assignee), color-coded status dots, priority icons, and smooth hover animations.
- Robust State Management: Graceful handling of loading, empty, and error states.

### Tech Stack

- Frontend: React (Vite), TypeScript, Tailwind CSS.
- Backend: Node.js, Express.js, Axios, dotenv.

### Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js v18 or later
- npm (or another compatible package manager)

### Installation

- Clone the repository:
  ~~~bash
  git clone https://github.com/NaviGV/task-dashboard.git
  cd task-dashboard
  ~~~

- Set up environment variables for both backend and frontend. Copy the provided examples.

  (macOS/Linux):
  ~~~bash
  cd backend
  cp .env.example .env
  cd ..
  cd frontend
  cp .env.example .env
  cd ..
  ~~~

  (Windows PowerShell or Command Prompt):
  ~~~powershell
  cd backend
  copy .env.example .env
  cd ..
  cd frontend
  copy .env.example .env
  cd ..
  ~~~

- The default values in the .env.example files are set up for local development.

### Environment Variables

Backend (.env):
~~~ini
# Server
PORT=5000

# External API
EXTERNAL_API_URL=https://example-external-tasks-api.com

~~~

Frontend (.env):
~~~ini
# Point the frontend to the backend API
VITE_API_BASE_URL=http://localhost:5000
~~~

### Run the Backend

- Navigate to the backend and install dependencies:
  ~~~bash
  cd backend
  npm install
  ~~~
- Start the development server:
  ~~~bash
  npm run dev
  ~~~
- The backend runs at http://localhost:5000.

### Run the Frontend

- Open a new terminal and navigate to the frontend:
  ~~~bash
  cd frontend
  npm install
  ~~~
- Start the development server:
  ~~~bash
  npm run dev
  ~~~
- The app will run at http://localhost:5173

### Folder Structure

Backend:
~~~text
backend/
├── controllers/       # Handles logic for incoming requests
│   └── taskController.js
├── middleware/        # middleware (e.g., error handling)
│   └── errorHandler.js
├── routes/            # API endpoints
│   └── taskRoutes.js
├── services/          # Business logic & external API communication
│   └── taskService.js
├── .env.example       # Example environment variables
├── server.js          
└── package.json
~~~

Frontend:
~~~text
frontend/
├── public/
│   └── ...
├── src/
│   ├── components/
│   │   ├── DashboardHeader.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── FilterBar.tsx
│   │   ├── TaskCard.tsx
│   │   ├── TaskCardSkeleton.tsx
│   │   ├── TaskGrid.tsx
│   │   └── ui/          # Reusable UI primitives (Button, Input, etc.)
│   ├── lib/
│   │   ├── types.ts     # Central TypeScript type definitions
│   │   └── utils.ts     # Utilities
│   └── pages/
│       └── Index.tsx    # Main dashboard page
│   ├── App.tsx          
│   └── main.tsx        
├── .env.example         # Example environment variables
├── index.html
└── package.json
~~~

### Usage

- Filter tasks by Task ID, Project ID, Assignee ID, or Task Name.
- Use the Reset button to clear all filters and view the complete list.
- Hover over task cards to see smooth animations and quickly scan metadata.

### State & Error Handling

- Loading: Skeleton cards indicate data is being fetched.
- Empty: A friendly empty state appears when no tasks match filters.
- Error: Clear messaging when the API or network fails, with retry guidance.

### Responsive Design

- Mobile: Single-column, tap-friendly controls.
- Tablet: Two-column grid with comfortably sized filters.
- Desktop: Multi-column grid with ample spacing and fast scanning.
