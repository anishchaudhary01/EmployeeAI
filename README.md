# AI-Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that helps manage employee data and uses AI to provide actionable insights such as promotion eligibility, missing skills, and training recommendations.

## Features

- **Authentication**: Secure JWT-based user signup and login.
- **Employee Management**: Create, read, search, filter, and delete employee records.
- **Dashboard**: High-level metrics on total employees, average scores, and recent additions.
- **AI Integration**: Connects to OpenAI/OpenRouter to generate customized performance feedback based on employee data.
- **Modern UI**: Built with React and Tailwind CSS for a responsive, clean, and interactive user experience.

## Tech Stack

- **Frontend**: React.js (Vite), React Router, Tailwind CSS, Axios, Lucide React (Icons).
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt.
- **AI Integration**: OpenRouter API (OpenAI compatible).

## Prerequisites

- Node.js (v18+)
- MongoDB (Local instance or MongoDB Atlas cluster)
- OpenRouter API Key (or OpenAI API Key)

## Getting Started

### 1. Clone the repository

If you haven't already, clone or download this directory.

### 2. Backend Setup

1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   # If you didn't add the dev script, run: npx nodemon server.js
   ```

### 3. Frontend Setup

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Access the Application

Open your browser and navigate to `http://localhost:5173`. You can create a new account, log in, and start adding employees.

## Usage Guide

1. **Sign Up**: Create an HR or admin account.
2. **Add Employees**: Go to the "Add Employee" tab and fill in the details. Add specific skills and performance scores.
3. **Directory**: View all employees. Use the search bar or department filter to find specific records.
4. **AI Recommendations**: From the directory or dashboard, click "AI Analyze" next to an employee. Wait a few seconds for the AI to process the data and generate a report.

## Deployment to Render

To deploy this project to Render:

1. **Backend**:
   - Create a new "Web Service" on Render.
   - Connect your GitHub repository.
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Add all your Environment Variables in the Render dashboard.

2. **Frontend**:
   - Create a new "Static Site" on Render.
   - Connect the same GitHub repository.
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Publish Directory: `client/dist`
   - *Note: Update the `baseURL` in `client/src/services/api.js` to point to your new deployed backend URL before deploying the frontend.*
