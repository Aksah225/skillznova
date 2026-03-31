# API Examples & Response Formats

## Internship Endpoints

### GET /api/internships
**Get all internships**

Response:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Web Development Internship",
    "slug": "web-dev",
    "duration": "2 months",
    "description": "Learn fullstack web development with React, Node.js and MongoDB",
    "company": "Tech Startup Inc",
    "stipend": "₹15,000/month",
    "requirements": "Basic knowledge of HTML, CSS, JavaScript",
    "createdAt": "2024-03-31T10:00:00Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "AI & ML Internship",
    "slug": "ai-ml",
    "duration": "3 months",
    "description": "Learn AI and Machine Learning concepts with Python and TensorFlow",
    "company": "AI Solutions Ltd",
    "stipend": "₹20,000/month",
    "requirements": "Knowledge of Python and Mathematics",
    "createdAt": "2024-03-31T10:05:00Z"
  }
  // ... 3 more internships
]
```

---

### GET /api/internships/:slug
**Get single internship by slug**

Example: `/api/internships/web-dev`

Response:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Web Development Internship",
  "slug": "web-dev",
  "duration": "2 months",
  "description": "Learn fullstack web development with React, Node.js and MongoDB",
  "company": "Tech Startup Inc",
  "stipend": "₹15,000/month",
  "requirements": "Basic knowledge of HTML, CSS, JavaScript",
  "createdAt": "2024-03-31T10:00:00Z"
}
```

---

## Application Endpoints

### POST /api/applications/submit
**Submit new internship application**

Request:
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

Success Response (201):
```json
{
  "message": "You successfully applied!",
  "application": {
    "_id": "507f1f77bcf86cd799439013",
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "pending",
    "appliedAt": "2024-03-31T15:30:45Z"
  }
}
```

Error Response (400) - Duplicate Application:
```json
{
  "message": "You have already applied for this internship"
}
```

Error Response (400) - Missing Fields:
```json
{
  "message": "All fields are required"
}
```

---

### GET /api/applications/email/:email
**Get all applications by user email**

Example: `/api/applications/email/john@example.com`

Response:
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "pending",
    "appliedAt": "2024-03-31T15:30:45Z"
  },
  {
    "_id": "507f1f77bcf86cd799439014",
    "internshipId": "2",
    "internshipTitle": "AI & ML Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "pending",
    "appliedAt": "2024-03-31T16:00:00Z"
  }
]
```

---

### GET /api/applications
**Get all applications (Admin)**

Response:
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "pending",
    "appliedAt": "2024-03-31T15:30:45Z"
  },
  {
    "_id": "507f1f77bcf86cd799439014",
    "internshipId": "2",
    "internshipTitle": "AI & ML Internship",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "college": "Delhi University",
    "semester": "6th",
    "contactNumber": "9876543211",
    "status": "pending",
    "appliedAt": "2024-03-31T15:45:00Z"
  }
  // ... more applications
]
```

---

### PUT /api/applications/:id
**Update application status (Admin)**

Example: `/api/applications/507f1f77bcf86cd799439013`

Request:
```json
{
  "status": "approved"
}
```

Response:
```json
{
  "message": "Application status updated",
  "application": {
    "_id": "507f1f77bcf86cd799439013",
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "approved",
    "appliedAt": "2024-03-31T15:30:45Z"
  }
}
```

---

### DELETE /api/applications/:id
**Delete application (Admin)**

Example: `/api/applications/507f1f77bcf86cd799439013`

Response:
```json
{
  "message": "Application deleted",
  "application": {
    "_id": "507f1f77bcf86cd799439013",
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210",
    "status": "pending",
    "appliedAt": "2024-03-31T15:30:45Z"
  }
}
```

---

## cURL Examples

### Submit Application
```bash
curl -X POST http://localhost:5000/api/applications/submit \
  -H "Content-Type: application/json" \
  -d '{
    "internshipId": "1",
    "internshipTitle": "Web Development Internship",
    "name": "John Doe",
    "email": "john@example.com",
    "college": "IIT Delhi",
    "semester": "5th",
    "contactNumber": "9876543210"
  }'
```

### Get All Internships
```bash
curl http://localhost:5000/api/internships
```

### Get User Applications
```bash
curl http://localhost:5000/api/applications/email/john@example.com
```

### Get All Applications (Admin)
```bash
curl http://localhost:5000/api/applications
```

### Update Application Status
```bash
curl -X PUT http://localhost:5000/api/applications/507f1f77bcf86cd799439013 \
  -H "Content-Type: application/json" \
  -d '{"status": "approved"}'
```

---

## Frontend TypeScript Usage

### Data Interface
```typescript
interface ApplicationData {
  internshipId: string;
  internshipTitle: string;
  name: string;
  email: string;
  college: string;
  semester: string;
  contactNumber: string;
}

interface Internship {
  id: number;
  title: string;
  duration: string;
  description: string;
  slug: string;
  company: string;
  stipend: string;
  requirements: string;
}
```

### Using API Functions

```typescript
import { submitApplication, getApplicationsByEmail } from "@/lib/api";

// Submit Application
try {
  const result = await submitApplication({
    internshipId: "1",
    internshipTitle: "Web Development Internship",
    name: "John Doe",
    email: "john@example.com",
    college: "IIT Delhi",
    semester: "5th",
    contactNumber: "9876543210"
  });
  
  console.log("Success:", result.message);
} catch (error) {
  console.error("Error:", error.message);
}

// Get User Applications
try {
  const applications = await getApplicationsByEmail("john@example.com");
  console.log("Applications:", applications);
} catch (error) {
  console.error("Error:", error.message);
}
```

---

## HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successfully retrieved data |
| 201 | Created | Application submitted successfully |
| 400 | Bad Request | Missing required fields |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Database connection failed |

---

## Validation Rules

### Contact Number
- Must be 10 digits
- Numbers only
- Example: `9876543210`

### Email
- Valid email format
- Example: `john@example.com`

### Semester
- Dropdown values: 1st, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th
- Can't be empty

### Application Status
- `pending` (default)
- `approved`
- `rejected`

---

## MongoDB Query Examples

### Find all applications
```javascript
db.applications.find()
```

### Find applications by email
```javascript
db.applications.find({ email: "john@example.com" })
```

### Find applications by internship
```javascript
db.applications.find({ internshipId: "1" })
```

### Find approved applications
```javascript
db.applications.find({ status: "approved" })
```

### Count total applications
```javascript
db.applications.countDocuments()
```

### Delete duplicate applications
```javascript
db.applications.deleteMany({ email: "john@example.com", internshipId: "1" })
```

---

## Testing the System

### 1. Test Apply Modal
```bash
# Visit http://localhost:3000/internships
# Click "Apply Now" on any internship
# Fill form with test data:
# name: John Doe
# email: john@example.com
# college: IIT Delhi
# semester: 5th
# contact: 9876543210
# Click Submit
# Should see: "✓ You successfully applied!"
```

### 2. Test Database
```bash
# Open MongoDB connection
mongo

# Check database
use infobharat
db.applications.find()

# Should show the application you just submitted
```

### 3. Test Duplicate Prevention
```bash
# Try to apply again with same email and internship
# Should show error: "You have already applied for this internship"
```

---

**All endpoints ready for testing!** ✅
