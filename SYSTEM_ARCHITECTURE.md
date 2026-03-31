# 🔄 System Architecture & Data Flow

## User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                   │
│  1. Browse Internships                                           │
│  ─────────────────────                                           │
│  User visits /internships                                        │
│         │                                                        │
│         ▼                                                        │
│  Page loads 5 internship cards                                   │
│  ├── Web Development (₹15,000/month)                             │
│  ├── AI & ML (₹20,000/month)                                    │
│  ├── Data Science (₹18,000/month)                                │
│  ├── Mobile App Dev (₹16,000/month)                              │
│  └── Cloud & DevOps (₹22,000/month)                              │
│         │                                                        │
│         ▼                                                        │
│  2. Click "Apply Now"                                            │
│  ──────────────────────                                          │
│  User clicks apply button on internship card                     │
│         │                                                        │
│         ▼                                                        │
│  3. Modal Opens                                                  │
│  ──────────────────                                              │
│  Modal overlay appears with form                                 │
│  ┌──────────────────────────────────────┐                        │
│  │  Apply for Internship                │                        │
│  │  Web Development Internship          │                        │
│  │  ────────────────────────────────    │                        │
│  │  Name: [________]                    │                        │
│  │  Email: [________]                   │                        │
│  │  College: [________]                 │                        │
│  │  Semester: [Dropdown ▼]              │                        │
│  │  Contact: [________]                 │                        │
│  │  [Submit]  [Cancel]                  │                        │
│  └──────────────────────────────────────┘                        │
│         │                                                        │
│         ▼                                                        │
│  4. Fill Form                                                    │
│  ─────────────                                                   │
│  User enters:                                                    │
│  - Name: John Doe                                                │
│  - Email: john@example.com                                       │
│  - College: IIT Delhi                                            │
│  - Semester: 5th                                                 │
│  - Contact: 9876543210                                           │
│         │                                                        │
│         ▼                                                        │
│  5. Submit Application                                           │
│  ─────────────────────                                           │
│  User clicks "Submit Application"                                │
│         │                                                        │
│         ▼                                                        │
│  6. Data Sent to Backend                                         │
│  ──────────────────────────                                      │
│  POST /api/applications/submit                                   │
│         │                                                        │
│         ▼                                                        │
│  7. Backend Processes                                            │
│  ────────────────────                                            │
│  - Validate all fields                                           │
│  - Check for duplicates (email + internshipId)                   │
│  - Hash/store data                                               │
│         │                                                        │
│         ▼                                                        │
│  8. Save to MongoDB                                              │
│  ──────────────────                                              │
│  Insert application document:                                    │
│  {                                                               │
│    internshipId: 1,                                              │
│    internshipTitle: "Web Development",                           │
│    name: "John Doe",                                             │
│    email: "john@example.com",                                    │
│    college: "IIT Delhi",                                         │
│    semester: "5th",                                              │
│    contactNumber: "9876543210",                                  │
│    status: "pending",                                            │
│    appliedAt: 2024-03-31T15:30:45Z                               │
│  }                                                               │
│         │                                                        │
│         ▼                                                        │
│  9. Success Response                                             │
│  ──────────────────                                              │
│  Backend sends 201 Created response                              │
│         │                                                        │
│         ▼                                                        │
│  10. Frontend Shows Success                                      │
│  ─────────────────────────                                       │
│  ┌──────────────────────────────────────────┐                    │
│  │ ✓ You successfully applied!              │                    │
│  │                                          │                    │
│  │ [Auto-closes in 2 seconds]               │                    │
│  └──────────────────────────────────────────┘                    │
│         │                                                        │
│         ▼                                                        │
│  11. Complete!                                                   │
│  ─────────────                                                   │
│  Modal closes                                                    │
│  User is back at internships page                                │
│  Application saved in database ✓                                 │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technical Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React/Next.js)                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  InternshipsPage                                                 │
│  ├── State: selectedInternship, isModalOpen                      │
│  ├── useEffect: Load internships from static data                │
│  │                                                               │
│  ├── Render: 5 Internship Cards                                  │
│  │   ├── Card 1: Web Development                                 │
│  │   │   └── Button: "Apply Now"                                 │
│  │   ├── Card 2: AI & ML                                         │
│  │   │   └── Button: "Apply Now"                                 │
│  │   ├── Card 3: Data Science                                    │
│  │   │   └── Button: "Apply Now"                                 │
│  │   ├── Card 4: Mobile Dev                                      │
│  │   │   └── Button: "Apply Now"                                 │
│  │   └── Card 5: Cloud & DevOps                                  │
│  │       └── Button: "Apply Now"                                 │
│  │                                                               │
│  └── Conditional Render: ApplyModal                              │
│      └── IF isModalOpen && selectedInternship                    │
│          │                                                       │
│          ├── ApplyModal Component                                │
│          │   ├── State: formData, loading, success, error        │
│          │   ├── handleChange: Update form fields                │
│          │   ├── handleSubmit: Submit form                       │
│          │   │   └── Call: submitApplication(data)               │
│          │   ├── Render: Form with 5 inputs                      │
│          │   │   ├── name (text)                                 │
│          │   │   ├── email (email)                               │
│          │   │   ├── college (text)                              │
│          │   │   ├── semester (select)                           │
│          │   │   └── contactNumber (tel)                         │
│          │   └── Show: Success/Error message                     │
│          │                                                       │
│          └── lib/api.ts                                          │
│              └── submitApplication(data)                        │
│                  └── POST /api/applications/submit               │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS/API Call
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│                        BACKEND (Express.js)                      │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  server.js                                                       │
│  ├── Express App Start                                           │
│  ├── Database Connection (MongoDB)                               │
│  ├── Routes Setup                                                │
│  │   └── app.use("/api/applications", applicationRoutes)         │
│  │                                                               │
│  └── applicationRoutes.js                                        │
│      └── POST /api/applications/submit                           │
│          └── Call: applicationController.submitApplication()     │
│              │                                                   │
│              ├── Validate Input                                  │
│              │   ├── Check all fields present                    │
│              │   ├── Validate email format                       │
│              │   └── Validate contact number                     │
│              │                                                   │
│              ├── Check Duplicates                                │
│              │   └── Query: Application.findOne({                │
│              │        email: email,                              │
│              │        internshipId: internshipId                 │
│              │      })                                           │
│              │                                                   │
│              ├── Create New Document                             │
│              │   └── new Application({                           │
│              │        internshipId,                              │
│              │        internshipTitle,                           │
│              │        name,                                      │
│              │        email,                                     │
│              │        college,                                   │
│              │        semester,                                  │
│              │        contactNumber,                             │
│              │        status: "pending"                          │
│              │      })                                           │
│              │                                                   │
│              └── Save to Database                                │
│                  └── application.save()                          │
│                      │                                           │
│                      ▼                                           │
└──────────────────────────────────────────────────────────────────┘
                            │
                            │ MongoDB Insert
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│                    MONGODB (Database)                            │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Database: infobharat                                            │
│                                                                   │
│  Collections:                                                    │
│  ├── internships (5 documents)                                   │
│  │   ├── {_id, title, slug, duration, description,              │
│  │   │    company, stipend, requirements, createdAt}            │
│  │   ├── {_id, title, slug, duration, description,              │
│  │   │    company, stipend, requirements, createdAt}            │
│  │   └── ... 3 more                                              │
│  │                                                               │
│  └── applications (N documents)                                  │
│      └── {_id, internshipId, internshipTitle, name, email,       │
│          college, semester, contactNumber, status, appliedAt}    │
│                                                                   │
│  Indexes:                                                        │
│  - applications: unique({email, internshipId})                   │
│  - applications: {status: 1}                                     │
│  - applications: {appliedAt: -1}                                 │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
User Input
   │
   ▼
┌─────────────────────┐
│ ApplyModal Form     │
│ - name              │
│ - email             │
│ - college           │
│ - semester          │
│ - contactNumber     │
└─────────────────────┘
   │
   │ (onClick) handleSubmit()
   ▼
┌─────────────────────────────┐
│ Frontend Validation         │
│ - All fields filled?        │
│ - Valid email format?       │
│ - Valid phone number?       │
└─────────────────────────────┘
   │
   │ YES ──────────────────────┐
   │                          │
   │ NO ──────► Display Error  │
   │            Message        │
   │                          │
   ▼                          │
┌──────────────────────────────┘
│
│ Call: submitApplication()
│
▼
┌────────────────────────────────┐
│ API Call                        │
│ POST /api/applications/submit   │
│ {                              │
│   internshipId,                │
│   internshipTitle,             │
│   name,                        │
│   email,                       │
│   college,                     │
│   semester,                    │
│   contactNumber                │
│ }                              │
└────────────────────────────────┘
   │
   ▼
┌────────────────────────────────┐
│ Backend - Validate             │
│ ✓ Check all fields             │
│ ✓ Check data types             │
└────────────────────────────────┘
   │
   ├─ Fields Missing ──► 400 Error
   │
   ▼
┌────────────────────────────────┐
│ Backend - Check Duplicates     │
│ Query MongoDB for existing:    │
│ email + internshipId           │
└────────────────────────────────┘
   │
   ├─ Found ──────────────────► 400 Error
   │                           "Already Applied"
   │
   ▼
┌────────────────────────────────┐
│ Backend - Create Document      │
│ new Application({...data})     │
│ status: 'pending'              │
└────────────────────────────────┘
   │
   ▼
┌────────────────────────────────┐
│ Backend - Save to DB           │
│ application.save()             │
│ in MongoDB                     │
└────────────────────────────────┘
   │
   ├─ Failed ─────────────────► 500 Error
   │
   ▼
┌────────────────────────────────┐
│ Backend - Send Response        │
│ 201 Created                    │
│ {                              │
│   message: "You successfully   │
│             applied!",         │
│   application: {document}      │
│ }                              │
└────────────────────────────────┘
   │
   ▼
┌──────────────────────────────────────┐
│ Frontend - Process Response          │
│ setSuccess(true)                     │
│ Clear form data                      │
│ Show success message                 │
│ Auto-close modal in 2 seconds        │
└──────────────────────────────────────┘
   │
   ▼
User sees: "✓ You successfully applied!"
```

---

## Component Hierarchy

```
App
└── Layout
    └── Navbar
    └── Page: /internships
        │
        └── InternshipsPage
            ├── useState: isModalOpen, selectedInternship
            │
            ├── Render: Heading
            │   "Internship Opportunities"
            │
            ├── Render: Grid of Cards
            │   ├── Card 1: Web Development
            │   │   ├── Header: Title + Company
            │   │   ├── Body: Details
            │   │   └── Footer: Apply Button
            │   │       └── onClick: handleApplyClick()
            │   ├── Card 2: AI & ML
            │   ├── Card 3: Data Science
            │   ├── Card 4: Mobile Dev
            │   └── Card 5: Cloud & DevOps
            │
            └── Conditional Render: Modals
                └── IF isModalOpen
                    └── ApplyModal
                        ├── Props:
                        │   ├── internshipId
                        │   ├── internshipTitle
                        │   ├── isOpen
                        │   └── onClose
                        │
                        ├── State:
                        │   ├── formData
                        │   ├── loading
                        │   ├── success
                        │   └── error
                        │
                        ├── Render: Overlay
                        │   └── Modal Box
                        │       ├── Title
                        │       ├── Internship Name
                        │       ├── Form
                        │       │   ├── Input: name
                        │       │   ├── Input: email
                        │       │   ├── Input: college
                        │       │   ├── Select: semester
                        │       │   ├── Input: contact
                        │       │   └── Buttons
                        │       │       ├── Submit
                        │       │       └── Cancel
                        │       └── Messages
                        │           ├── Success: ✓ You successfully applied!
                        │           └── Error: Display error message
                        │
                        └── Functions:
                            ├── handleChange()
                            ├── handleSubmit()
                            └── onClose()
```

---

## Database Schema Relationship

```
┌─────────────────────────────────────────┐
│          INTERNSHIPS Collection         │
├─────────────────────────────────────────┤
│ _id                      (ObjectId)     │
│ title                    (String)       │
│ slug                     (String)       │ ◄──┐
│ duration                 (String)       │    │
│ description              (String)       │    │
│ company                  (String)       │    │
│ stipend                  (String)       │    │
│ requirements             (String)       │    │
│ createdAt                (Date)         │    │
│                                         │    │
│ Example:                                │    │
│ {                                       │    │
│   _id: ObjectId(...),                   │    │
│   title: "Web Development",             │    │
│   slug: "web-dev",                      │————┤
│   duration: "2 months",                 │    │
│   company: "Tech Startup",              │    │
│   stipend: "₹15,000/month",            │    │
│   requirements: "HTML, CSS, JS"         │    │
│ }                                       │    │
└─────────────────────────────────────────┘    │
                                               │
                                               │
    Referenced by internshipId                │
                                               │
                                               │
┌─────────────────────────────────────────┐    │
│       APPLICATIONS Collection           │    │
├─────────────────────────────────────────┤    │
│ _id                      (ObjectId)     │    │
│ internshipId             (String) ──────┘    │
│ internshipTitle          (String)       │
│ name                     (String)       │
│ email                    (String)       │
│ college                  (String)       │
│ semester                 (String)       │
│ contactNumber            (String)       │
│ status                   (String)       │
│ appliedAt                (Date)         │
│                                         │
│ Unique Index:                           │
│ { email + internshipId } = unique       │
│                                         │
│ Example:                                │
│ {                                       │
│   _id: ObjectId(...),                   │
│   internshipId: "1",                    │
│   internshipTitle: "Web Development",   │
│   name: "John Doe",                     │
│   email: "john@example.com",            │
│   college: "IIT Delhi",                 │
│   semester: "5th",                      │
│   contactNumber: "9876543210",          │
│   status: "pending",                    │
│   appliedAt: 2024-03-31T15:30:45Z       │
│ }                                       │
└─────────────────────────────────────────┘
```

---

**Complete system architecture and data flow!** ✅
