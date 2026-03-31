# InfoBharat Clone - Full Stack Application

A complete full-stack web application with Next.js frontend and Express.js backend for managing internships and courses.

## Tech Stack

**Frontend:**
- Next.js 16.2.1
- React 19
- TypeScript
- Tailwind CSS

**Backend:**
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs for password hashing

## Project Structure

```
backend/
  ├── src/
  │   ├── config/      # Database configuration
  │   ├── controllers/ # Route controllers
  │   ├── middleware/  # Authentication middleware
  │   ├── models/      # Mongoose schemas
  │   ├── routes/      # API routes
  │   └── services/    # Business logic
  ├── server.js        # Express server entry
  └── package.json

frontend/
  ├── app/             # Next.js app directory
  ├── components/      # React components
  ├── hooks/          # Custom React hooks
  ├── lib/            # Utility functions
  └── types/          # TypeScript types
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally or MongoDB Atlas URI

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/infobharat
   JWT_SECRET=your_secret_key_here
   FRONTEND_URL=http://localhost:3000
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file:
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)
- `POST /api/auth/logout` - Logout user

### Internships
- `GET /api/internships` - Get all internships
- `GET /api/internships/:slug` - Get internship by slug
- `POST /api/internships` - Create internship (admin only)
- `PUT /api/internships/:id` - Update internship (admin only)
- `DELETE /api/internships/:id` - Delete internship (admin only)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:slug` - Get course by slug
- `POST /api/courses` - Create course (admin only)
- `PUT /api/courses/:id` - Update course (admin only)
- `DELETE /api/courses/:id` - Delete course (admin only)
- `POST /api/courses/:id/enroll` - Enroll in course (protected)

## Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. User registers/logs in and receives a token
2. Token is stored in `localStorage`
3. Token is sent in `Authorization: Bearer <token>` header for protected routes
4. Token expires after 7 days

## Database Models

### User
- name (String, required)
- email (String, required, unique)
- password (String, hashed, required)
- role (String, default: "user")
- timestamps

### Internship
- title (String, required)
- slug (String, required, unique)
- duration (String, required)
- description (String, required)
- timestamps

### Course
- title (String, required)
- slug (String, required, unique)
- description (String, required)
- content (String)
- category (String, required)
- level (String, default: "beginner")
- instructor (ObjectId, ref: User)
- students (Array of ObjectId, ref: User)
- lessons (Array of lesson objects)
- timestamps

## Key Fixes Made

1. **Backend Configuration**:
   - Added proper environment variable loading with dotenv
   - Implemented database connection in server startup
   - Added all necessary routes and middleware

2. **Security**:
   - Added bcryptjs for password hashing
   - Implemented JWT authentication
   - Added auth middleware for protected routes
   - Secured sensitive data

3. **API Integration**:
   - Updated frontend API calls to use helpers with auth tokens
   - Improved error handling
   - Added loading and error states

4. **Code Quality**:
   - Added proper TypeScript types
   - Improved error handling throughout
   - Better code organization
   - Added CORS configuration

## Development Tips

- Backend runs on port 5000 (`http://localhost:5000`)
- Frontend runs on port 3000 (`http://localhost:3000`)
- Use `npm run dev` for development with auto-reload
- Check browser console for API errors
- Check terminal for backend errors

## Troubleshooting

**MongoDB Connection Error**:
- Ensure MongoDB is running locally or update MONGO_URI in .env

**CORS Error**:
- Check FRONTEND_URL in .env matches your frontend URL

**Token Expired**:
- Tokens expire after 7 days, user needs to login again

**API Not Found**:
- Ensure backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in frontend .env.local

## Next Steps

1. Set up environment variables in both frontend and backend
2. Make sure MongoDB is running
3. Install dependencies in both directories
4. Start backend server first, then frontend
5. Test authentication by registering and logging in
6. Explore the API using browser or Postman
