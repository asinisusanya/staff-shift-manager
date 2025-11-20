## Project Structure Overview

```
app/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies & scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── next.config.js            # Next.js configuration
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── .gitignore                # Git ignore rules
│   ├── .env.example              # Environment variables template
│   └── .env.local                # (CREATE THIS) Actual environment variables
│
├── 📁 src/                       # Application source code
│   │
│   ├── pages/                    # Next.js pages and API routes
│   │   ├── index.tsx             # Dashboard homepage (/)
│   │   ├── staff.tsx             # Staff management page (/staff)
│   │   ├── shifts.tsx            # Shift scheduling page (/shifts)
│   │   ├── _app.tsx              # Next.js app wrapper
│   │   ├── _document.tsx         # HTML document wrapper
│   │   │
│   │   └── api/                  # API routes (backend)
│   │       ├── staff/
│   │       │   ├── index.ts      # GET /api/staff (list, search, pagination)
│   │       │   │                 # POST /api/staff (create)
│   │       │   └── [id].ts       # GET/PUT/DELETE /api/staff/[id]
│   │       ├── shifts/
│   │       │   ├── index.ts      # GET /api/shifts (list, filter by date)
│   │       │   │                 # POST /api/shifts (create)
│   │       │   ├── [id].ts       # GET/PUT/DELETE /api/shifts/[id]
│   │       │   └── conflicts.ts  # GET /api/shifts/conflicts
│   │       └── dashboard.ts      # GET /api/dashboard (metrics)
│   │
│   ├── components/               # Reusable React components
│   │   ├── Layout.tsx            # Main layout wrapper
│   │   ├── Header.tsx            # App header with navigation
│   │   ├── Navigation.tsx        # Mobile dropdown menu
│   │   ├── Modal.tsx             # Reusable modal dialog
│   │   ├── StaffForm.tsx         # Staff add/edit form
│   │   ├── StaffList.tsx         # Staff cards grid
│   │   └── ShiftCalendar.tsx     # Weekly shift table
│   │
│   ├── lib/                      # Utility functions and logic
│   │   ├── types.ts              # TypeScript interfaces
│   │   ├── api.ts                # API client functions
│   │   ├── utils.ts              # Helper utilities
│   │   └── validators.ts         # Form validation logic
│   │
│   └── styles/
│       └── globals.css           # Global Tailwind CSS
│
├── 📁 prisma/                    # Database configuration
│   ├── schema.prisma             # Database schema (Staff & Shift tables)
│   └── seed.js                   # Seed script (30+ staff, 2 weeks of shifts)
│
├── 📁 public/                    # Static files
│   └── manifest.json             # PWA manifest
│
├── 📁 .next/                     # (AUTO-GENERATED) Next.js build output
│
└── 📄 Documentation Files
    ├── README.md                 # Complete documentation
    ├── SETUP_GUIDE.md            # Detailed setup instructions
    ├── QUICK_START.md            # Quick start checklist
    ├── DATABASE_SETUP.md         # Database setup help
    └── PROJECT_STRUCTURE.md      # This file


═════════════════════════════════════════════════════════════════════════════


## Core Components Breakdown


### 📄 Pages

1. **index.tsx (Dashboard)**
   - Displays: Total staff, Active staff, Weekly shifts, Conflicts
   - Stats: Utilization rate, Average shifts per person
   - Real-time data from /api/dashboard

2. **staff.tsx (Staff Management)**
   - Features: Add, Edit, Delete, Search, Pagination
   - Search by: Name, Department, Role
   - Pagination: 10 items per page
   - Modal for add/edit form

3. **shifts.tsx (Shift Scheduling)**
   - Weekly calendar view
   - Add shifts with date/time/employee
   - Conflict detection and alerts
   - Week navigation

4. **_app.tsx (App Wrapper)**
   - Imports global styles
   - Wraps all pages

5. **_document.tsx (HTML Document)**
   - Sets up HTML structure
   - Meta tags for PWA


### 🔌 API Routes

**Staff API:**
- GET /api/staff?page=1&limit=10&search="" → List staff
- POST /api/staff → Create staff
- GET /api/staff/[id] → Get staff details
- PUT /api/staff/[id] → Update staff
- DELETE /api/staff/[id] → Delete staff

**Shifts API:**
- GET /api/shifts?startDate=...&endDate=... → List shifts
- POST /api/shifts → Create shift
- GET /api/shifts/[id] → Get shift details
- PUT /api/shifts/[id] → Update shift
- DELETE /api/shifts/[id] → Delete shift
- GET /api/shifts/conflicts → Get conflicts

**Dashboard API:**
- GET /api/dashboard → Get metrics (total staff, active staff, shifts, conflicts)


### 🧩 Components

1. **Layout.tsx**
   - Wrapper for all pages
   - Includes Header and Navigation
   - Main content area

2. **Header.tsx**
   - Logo and app name
   - Desktop navigation links
   - Blue background styling

3. **Navigation.tsx**
   - Mobile menu (hamburger icon)
   - Hidden on desktop
   - Dropdown navigation

4. **Modal.tsx**
   - Reusable modal dialog
   - Title, content, footer
   - Close button

5. **StaffForm.tsx**
   - Add/Edit form
   - Fields: name, department, role, contact, status
   - Validation with error display
   - Submit and cancel buttons

6. **StaffList.tsx**
   - Responsive grid (1/2/3 columns)
   - Staff card with details
   - Edit and Delete buttons per card
   - Loading state

7. **ShiftCalendar.tsx**
   - Weekly table view
   - 3 time slots per day
   - Conflict detection (red highlighting)
   - Staff names and times displayed


### 📚 Library Files

1. **types.ts**
   - Staff interface
   - Shift interface
   - Input/Output types
   - Conflict types
   - Dashboard metrics type

2. **api.ts**
   - fetch() wrappers for all endpoints
   - Functions: getStaff, createStaff, updateStaff, deleteStaff
   - Functions: getShifts, createShift, updateShift, deleteShift
   - Function: getShiftConflicts
   - Function: getDashboardMetrics

3. **utils.ts**
   - formatDate() - Format dates
   - formatTime() - Format times (HH:mm)
   - getWeekDates() - Get Monday-Sunday dates
   - timeToMinutes() - Convert HH:mm to minutes
   - checkShiftConflict() - Detect time overlaps
   - getInitials() - Get name initials

4. **validators.ts**
   - validateStaff() - Validate staff form
   - validateShift() - Validate shift form
   - isValidEmail() - Email validation
   - isValidPhone() - Phone validation


### 🗄️ Database

**Schema (schema.prisma):**

```
Staff Table:
- id (String, Primary Key)
- name (String)
- department (String)
- role (String)
- contact (String)
- status (String: "active" | "inactive")
- createdAt (DateTime)
- updatedAt (DateTime)
- shifts (Relation to Shift[])

Shift Table:
- id (String, Primary Key)
- date (DateTime)
- startTime (String: HH:mm)
- endTime (String: HH:mm)
- staffId (String, Foreign Key)
- department (String)
- createdAt (DateTime)
- updatedAt (DateTime)
- staff (Relation to Staff)
```

**Seed Data (seed.js):**
- 30 staff members across 7 departments
- 2 weeks of shifts (weekdays only)
- Multiple shifts per day
- Sample conflicts for demonstration


═════════════════════════════════════════════════════════════════════════════


## Data Flow

```
User Interface (React Components)
        ↓
State Management (useState, useEffect)
        ↓
API Client Library (lib/api.ts)
        ↓
HTTP Requests (fetch)
        ↓
Next.js API Routes (pages/api/*)
        ↓
Prisma ORM (Database operations)
        ↓
PostgreSQL Database
        ↓
(Reverse flow for responses)
```


## User Journey

### Creating a Staff Member
1. User clicks "Add Staff" button on /staff
2. Modal opens with StaffForm component
3. User fills form (name, department, role, contact, status)
4. Form validates input using validators.ts
5. On submit, calls createStaff() from lib/api.ts
6. POST request to /api/staff with form data
7. API creates record in database via Prisma
8. Response returned to component
9. StaffList re-fetches and displays updated list

### Creating a Shift
1. User clicks "Add Shift" on /shifts page
2. Modal opens with shift form
3. User selects date, times, and staff member
4. On submit, calls createShift() from lib/api.ts
5. POST request to /api/shifts with shift data
6. API creates record in database
7. ShiftCalendar re-renders
8. Conflict detection runs automatically
9. Conflicts highlighted in red on calendar

### Viewing Dashboard
1. User visits / (home)
2. Component fetches metrics via getDashboardMetrics()
3. GET request to /api/dashboard
4. API calculates: total staff, active staff, weekly shifts, conflicts
5. Returns metrics as JSON
6. Dashboard displays cards with numbers


═════════════════════════════════════════════════════════════════════════════


## Technology Stack

Frontend:
✅ Next.js 14.0 - React framework
✅ React 18.2 - UI library
✅ TypeScript - Type safety
✅ TailwindCSS 3.3 - Styling
✅ Lucide React - Icons

Backend:
✅ Next.js API Routes - Server endpoints
✅ Prisma 5.7 - ORM & database
✅ PostgreSQL - Database

Development:
✅ Node.js 18+
✅ npm/yarn - Package manager
✅ ESLint - Code linting


═════════════════════════════════════════════════════════════════════════════


## Getting Started

1. Install: npm install
2. Setup .env.local with DATABASE_URL
3. Migrate: npm run prisma:migrate
4. Seed: npm run prisma:seed
5. Run: npm run dev
6. Open: http://localhost:3000

See QUICK_START.md for step-by-step instructions!
