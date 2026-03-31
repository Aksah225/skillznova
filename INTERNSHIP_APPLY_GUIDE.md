# Internship Application System - Complete Setup Guide

## ✅ What's Been Added

### Backend Changes:
1. **Application Model** (`backend/src/models/Application.js`)
   - Stores internship applications with fields: name, email, college, semester, contact number, status

2. **Application Controller** (`backend/src/controllers/applicationController.js`)
   - Submit applications
   - Get applications by email
   - Admin endpoints for managing applications

3. **Application Routes** (`backend/src/routes/applicationRoutes.js`)
   - POST `/api/applications/submit` - Submit new application
   - GET `/api/applications/email/:email` - Get user's applications
   - GET `/api/applications` - Get all applications (admin)

4. **Updated Internship Model** (`backend/src/models/Internship.js`)
   - Added fields: company, stipend, requirements

5. **Updated Server** (`backend/server.js`)
   - Added application routes
   - API endpoint: `/api/applications`

6. **Database Seed** (`backend/seed.js`)
   - Seeds 5 internships with complete data

### Frontend Changes:
1. **Updated Internships Data** (`frontend/data/internships.ts`)
   - 5 internships with: company, stipend, requirements

2. **Apply Modal Component** (`frontend/components/ApplyModal.tsx`)
   - Form with fields: name, email, college, semester, contact number
   - Success message after submission
   - Error handling

3. **Updated Internships Page** (`frontend/app/internships/page.tsx`)
   - Shows all 5 internships with cards
   - Apply button for each internship
   - Modal opens when apply is clicked

4. **Updated API Client** (`frontend/lib/api.ts`)
   - `submitApplication()` function
   - `getApplicationsByEmail()` function
   - Application TypeScript interface

---

## 🚀 Setup Instructions

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables
Create `.env` file in `backend/`:
```
PORT=5000
MONGODB_URL=mongodb://localhost:27017/infobharat
JWT_SECRET=your_super_secret_jwt_key_12345
FRONTEND_URL=http://localhost:3000
```

### Step 3: Start MongoDB
Make sure MongoDB is running on your system (or update MONGODB_URL to your cloud MongoDB instance)

### Step 4: Seed Database with Internships
```bash
cd backend
npm run seed
```

You should see:
```
✓ Successfully seeded 5 internships
Internships added:
  - Web Development Internship (web-dev)
  - AI & ML Internship (ai-ml)
  - Data Science Internship (data-science)
  - Mobile App Development Internship (mobile-dev)
  - Cloud & DevOps Internship (cloud-devops)
```

### Step 5: Start Backend Server
```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 6: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 7: Configure Frontend Environment
Create or update `.env.local` in `frontend/`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 8: Start Frontend Server
```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

---

## 📝 How It Works

### Viewing Internships:
1. Go to `http://localhost:3000/internships`
2. See all 5 internships with:
   - Title and company name
   - Duration and stipend
   - Description and requirements
   - **Apply Now** button

### Applying for an Internship:
1. Click **Apply Now** on any internship card
2. Modal form appears with fields:
   - Full Name
   - Email
   - College
   - Semester (dropdown: 1st-8th)
   - Contact Number

3. Fill out the form and click **Submit Application**
4. Success message displays: "✓ You successfully applied!"
5. Data is saved to MongoDB database

### Checking Database:
View saved applications in MongoDB:
```javascript
// Connect to MongoDB and query:
db.applications.find()
```

Each application contains:
```javascript
{
  internshipId: "1",
  internshipTitle: "Web Development Internship",
  name: "John Doe",
  email: "john@example.com",
  college: "IIT Delhi",
  semester: "5th",
  contactNumber: "9876543210",
  status: "pending",
  appliedAt: "2024-03-31T10:30:00Z"
}
```

---

## 🔗 API Endpoints

### Applications API:
- **POST** `/api/applications/submit` - Submit application
  ```json
  {
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210"
  }
  ```

- **GET** `/api/applications/email/:email` - Get user's applications
  - Returns all applications for that email

- **GET** `/api/applications` - Get all applications (admin)

### Internship API:
- **GET** `/api/internships` - Get all internships
- **GET** `/api/internships/:slug` - Get single internship
- **POST** `/api/internships` - Create internship (admin)
- **PUT** `/api/internships/:id` - Update internship (admin)
- **DELETE** `/api/internships/:id` - Delete internship (admin)

---

## 📊 5 Internships Added

1. **Web Development Internship**
   - Company: Tech Startup Inc
   - Duration: 2 months
   - Stipend: ₹15,000/month
   - Requirements: Basic HTML, CSS, JavaScript

2. **AI & ML Internship**
   - Company: AI Solutions Ltd
   - Duration: 3 months
   - Stipend: ₹20,000/month
   - Requirements: Python and Mathematics knowledge

3. **Data Science Internship**
   - Company: Data Analytics Corp
   - Duration: 2 months
   - Stipend: ₹18,000/month
   - Requirements: Statistics and Python knowledge

4. **Mobile App Development Internship**
   - Company: Mobile Innovations
   - Duration: 2 months
   - Stipend: ₹16,000/month
   - Requirements: JavaScript or Java knowledge

5. **Cloud & DevOps Internship**
   - Company: Cloud Systems
   - Duration: 3 months
   - Stipend: ₹22,000/month
   - Requirements: Linux and Server administration knowledge

---

## 🛠️ Troubleshooting

### MongoDB Connection Error:
- Make sure MongoDB service is running
- Check MONGODB_URL in .env
- Try: `mongo://localhost:27017` or use MongoDB Atlas cloud

### Modal not appearing:
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Verify ApplyModal component is imported

### Application not saving:
- Check backend logs (npm run dev output)
- Verify API endpoint is correct in .env.local
- Make sure MongoDB is connected

### Internships not showing:
- Run `npm run seed` to populate database
- Refresh page (Ctrl+R)
- Check network tab in DevTools for API call

---

## 📱 Features Included

✅ 5 Internship listings with complete details
✅ Apply modal form with validation
✅ Real-time data saving to database
✅ Success message after application
✅ Email-based application tracking
✅ Admin endpoints for managing applications
✅ Duplicate application prevention
✅ Semester dropdown selector
✅ Contact number validation
✅ Error handling and feedback

---

**All set! Your internship application system is ready to use!** 🎉
