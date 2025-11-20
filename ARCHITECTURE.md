# Architecture & Data Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT SIDE (Browser)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Next.js React Application                  │   │
│  │                                                         │   │
│  │  Pages:                                                │   │
│  │  - / (Dashboard)                                       │   │
│  │  - /staff (Staff Management)                          │   │
│  │  - /shifts (Shift Scheduling)                         │   │
│  │                                                         │   │
│  │  Components:                                           │   │
│  │  - Header, Navigation, Layout                         │   │
│  │  - StaffForm, StaffList                               │   │
│  │  - ShiftCalendar, Modal                               │   │
│  │                                                         │   │
│  │  Libraries:                                            │   │
│  │  - TailwindCSS (Styling)                             │   │
│  │  - Lucide React (Icons)                              │   │
│  │  - TypeScript (Type Safety)                          │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│           ⬇️  HTTP Requests (fetch API)  ⬇️                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    SERVER SIDE (Node.js)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          Next.js API Routes (pages/api/)                │  │
│  │                                                          │  │
│  │  /api/staff          (GET, POST)                        │  │
│  │  /api/staff/[id]     (GET, PUT, DELETE)               │  │
│  │  /api/shifts         (GET, POST)                       │  │
│  │  /api/shifts/[id]    (GET, PUT, DELETE)              │  │
│  │  /api/shifts/conflicts (GET)                          │  │
│  │  /api/dashboard      (GET)                            │  │
│  │                                                          │  │
│  │  ⬇️  Uses Prisma ORM  ⬇️                              │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────┐        │  │
│  │  │      Prisma Client                         │        │  │
│  │  │  - Database queries                        │        │  │
│  │  │  - Data validation                         │        │  │
│  │  │  - Relationship management                │        │  │
│  │  └────────────────────────────────────────────┘        │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│           ⬇️  SQL Queries  ⬇️                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE (PostgreSQL)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────┐         ┌─────────────────┐              │
│  │  Staff Table    │         │  Shift Table    │              │
│  ├─────────────────┤         ├─────────────────┤              │
│  │ id (PK)         │         │ id (PK)         │              │
│  │ name            │         │ date            │              │
│  │ department      │         │ startTime       │              │
│  │ role            │         │ endTime         │              │
│  │ contact         │         │ staffId (FK)    │◄─────────┐   │
│  │ status          │         │ department      │          │   │
│  │ createdAt       │         │ createdAt       │          │   │
│  │ updatedAt       │         │ updatedAt       │          │   │
│  │                 │◄─────────│                 │          │   │
│  │ (30+ records)   │         │ (100+ records)  │          │   │
│  └─────────────────┘         └─────────────────┘          │   │
│                                                             │   │
│  Relationship: One Staff → Many Shifts                     │   │
│                                                              │   │
└─────────────────────────────────────────────────────────────────┘
```

---

## User Interaction Flow

### Staff Management Flow

```
User (Browser)
    │
    ├─ 1. Clicks "Add Staff" or "Edit"
    │    ↓
    ├─ 2. Modal opens with StaffForm
    │    ├─ Form fields: name, department, role, contact, status
    │    └─ JavaScript validates input
    │
    ├─ 3. User fills form and clicks "Save"
    │    ↓
    ├─ 4. Form submits via fetch()
    │    ├─ Method: POST (add) or PUT (edit)
    │    ├─ Endpoint: /api/staff or /api/staff/[id]
    │    └─ Headers: Content-Type: application/json
    │
    ├─ 5. Server (Next.js API Route)
    │    ├─ Validates input data
    │    ├─ Calls Prisma client
    │    └─ Executes SQL query
    │
    ├─ 6. Database (PostgreSQL)
    │    ├─ Inserts/Updates staff record
    │    ├─ Validates constraints
    │    └─ Returns updated record
    │
    ├─ 7. Server returns JSON response
    │    ├─ Status: 200 or 201
    │    └─ Body: { id, name, department, ... }
    │
    ├─ 8. Client receives response
    │    ├─ Sets state with new staff
    │    ├─ Closes modal
    │    └─ Re-fetches staff list
    │
    └─ 9. UI updates with new/updated staff
         └─ StaffList re-renders
```

### Shift Scheduling Flow

```
User (Browser)
    │
    ├─ 1. Views weekly calendar on /shifts
    │    │
    │    ├─ ShiftCalendar component mounted
    │    ├─ Fetches shifts: GET /api/shifts?startDate=...&endDate=...
    │    ├─ Fetches staff: GET /api/staff?limit=100
    │    └─ Fetches conflicts: GET /api/shifts/conflicts
    │
    ├─ 2. Clicks "Add Shift"
    │    └─ Modal opens with shift form
    │
    ├─ 3. Selects date, time, and staff member
    │    └─ Clicks "Add Shift"
    │
    ├─ 4. Submits shift via POST /api/shifts
    │    ├─ Data: { date, startTime, endTime, staffId, department }
    │    └─ Server validates and creates shift
    │
    ├─ 5. Database stores new shift
    │    └─ Linked to staff member via staffId (Foreign Key)
    │
    ├─ 6. Component re-fetches all data
    │    ├─ Shifts updated
    │    └─ Conflicts recalculated
    │
    ├─ 7. Conflict detection runs
    │    ├─ Checks if staff has overlapping times
    │    ├─ If conflict found: marks with red color
    │    └─ Updates conflict count
    │
    └─ 8. Calendar re-renders
         └─ New shift visible (green if OK, red if conflict)
```

### Dashboard Flow

```
User (Browser)
    │
    ├─ 1. Visits / (home page)
    │    └─ Dashboard component mounted
    │
    ├─ 2. useEffect hook fires
    │    ├─ Calls getDashboardMetrics()
    │    └─ Sends GET /api/dashboard
    │
    ├─ 3. Server calculates metrics
    │    ├─ Counts total staff: Prisma.staff.count()
    │    ├─ Counts active staff: Prisma.staff.count({status:'active'})
    │    ├─ Counts shifts: Prisma.shift.count()
    │    └─ Detects conflicts: loops through shifts
    │
    ├─ 4. Returns JSON response
    │    ├─ totalStaff: 30
    │    ├─ activeStaff: 28
    │    ├─ weeklyShifts: 84
    │    └─ conflicts: 2
    │
    ├─ 5. Client receives data
    │    └─ Sets state with metrics
    │
    └─ 6. Dashboard cards display metrics
         ├─ Total Staff: 30
         ├─ Active Staff: 28
         ├─ Weekly Shifts: 84
         └─ Conflicts: 2
```

---

## Search & Pagination Flow

```
Staff List Page (/staff)

┌─ User types in search box
│  └─ "john" in search
│
├─ onChange event triggered
│  ├─ Updates search state: "john"
│  └─ Resets pagination: page = 1
│
├─ useEffect re-runs
│  └─ Calls fetchStaff()
│
├─ Fetch request sent
│  ├─ GET /api/staff?page=1&limit=10&search=john
│  └─ Server receives query parameters
│
├─ Server processes search
│  ├─ Prisma query with WHERE clause:
│  │  OR: [
│  │    { name: { contains: "john" } },
│  │    { department: { contains: "john" } },
│  │    { role: { contains: "john" } }
│  │  ]
│  ├─ Counts matching records
│  ├─ Limits results to 10 (limit)
│  ├─ Skips 0 (page 1)
│  └─ Orders by createdAt DESC
│
├─ Returns paginated results
│  ├─ data: [ { id, name, department, ... } ]
│  ├─ total: 3 matching records
│  ├─ page: 1
│  ├─ limit: 10
│  └─ pages: 1 (Math.ceil(3/10))
│
├─ Client receives response
│  ├─ Updates staff state
│  ├─ Updates total count
│  └─ Disables Next button (only 1 page)
│
└─ UI displays filtered results
```

---

## Conflict Detection Logic

```
When shift is created/updated:

1. POST /api/shifts { date, staffId, startTime, endTime }
   
2. Server creates shift in database

3. Component re-fetches shifts and calls:
   GET /api/shifts/conflicts

4. Server algorithm:
   
   For each shift in database:
     - Group by staffId and date
     - Key: "staffId-date" (e.g., "abc123-2024-01-15")
   
   For each day+staff combination:
     - If more than 1 shift exists:
       - Check each pair of shifts
       - Convert times to minutes:
         start1 = parseInt("09:00".replace(":", "")) = 0900 = 900 min
         end1 = parseInt("13:00".replace(":", "")) = 1300 = 1300 min
         start2 = parseInt("12:00".replace(":", "")) = 1200 = 1200 min
         end2 = parseInt("16:00".replace(":", "")) = 1600 = 1600 min
       
       - Check overlap:
         IF start1 < end2 AND start2 < end1
           THEN CONFLICT = TRUE
           
         Example: 900 < 1600 AND 1200 < 1300 = TRUE (CONFLICT!)
   
   - Return array of conflicts

5. Client receives conflicts array
   [
     { staffId: "abc123", date: "2024-01-15", shifts: [...], hasConflict: true },
     { staffId: "def456", date: "2024-01-16", shifts: [...], hasConflict: true }
   ]

6. Component renders:
   - Alert box showing conflicts
   - Calendar cells with red highlighting
   - Dashboard shows conflict count
```

---

## Component Lifecycle

```
App Start
    │
    ├─ _app.tsx mounts
    │  ├─ Imports global CSS
    │  ├─ Renders <Component>
    │  └─ Renders children with props
    │
    ├─ Layout component renders
    │  ├─ Header (always visible)
    │  ├─ Navigation (mobile only)
    │  └─ Page content
    │
    ├─ User navigates to /staff
    │  │
    │  ├─ staff.tsx page component mounts
    │  │  ├─ useState for staff, search, page
    │  │  ├─ useEffect hook fires
    │  │  └─ Calls fetchStaff()
    │  │
    │  ├─ API request sent: GET /api/staff
    │  │  ├─ Server processes request
    │  │  ├─ Prisma queries database
    │  │  └─ Returns paginated data
    │  │
    │  ├─ Response arrives
    │  │  ├─ Updates state: setStaff(data)
    │  │  └─ Component re-renders
    │  │
    │  ├─ StaffList component renders
    │  │  ├─ Maps staff array to cards
    │  │  ├─ Each card: Staff info + Edit/Delete buttons
    │  │  └─ Attaches event handlers
    │  │
    │  ├─ User clicks "Add Staff"
    │  │  └─ Modal opens with StaffForm
    │  │
    │  ├─ User submits form
    │  │  ├─ Validation runs
    │  │  ├─ POST /api/staff sent
    │  │  ├─ Staff created in database
    │  │  ├─ Modal closes
    │  │  └─ Staff list re-fetched
    │  │
    │  └─ Page updates with new staff
    │
    └─ User navigates away
       ├─ Component unmounts
       ├─ Event listeners cleaned up
       └─ Memory freed
```

---

## Responsive Design Breakpoints

```
Mobile (< 768px):
├─ Hamburger menu for navigation
├─ Single column grid
├─ Full-width cards
├─ Stacked form elements
└─ Touch-friendly buttons

Tablet (768px - 1024px):
├─ Top navigation visible
├─ 2-column grid for cards
├─ Adjusted spacing
└─ Comfortable touch targets

Desktop (> 1024px):
├─ Horizontal navigation
├─ 3-column grid for cards
├─ Maximum width container
├─ Hover effects
└─ Mouse-friendly interactions


TailwindCSS Classes Used:
- md: (medium, 768px+)  - "md:flex-row", "md:grid-cols-2"
- lg: (large, 1024px+)  - "lg:grid-cols-3"
- Responsive spacing: "px-4", "md:px-6", "lg:px-8"
- Responsive text: "text-sm", "md:text-base", "lg:text-lg"
```

---

## Error Handling Flow

```
User submits invalid form

1. Client-side validation (StaffForm.tsx)
   ├─ validateStaff() checks fields
   ├─ If errors found:
   │  ├─ setErrors() with error messages
   │  ├─ Alert box displays errors
   │  └─ Form NOT submitted
   └─ If valid: continue to API

2. API request sent
   ├─ Server validates again
   └─ If error: catch block

3. Server validation fails
   ├─ Returns 400 status
   ├─ Error message in response
   └─ No database operation

4. Client catches error
   ├─ Catch block in handleSubmit
   ├─ setErrors() with error text
   ├─ Alert displayed to user
   └─ User can retry

5. Database error occurs
   ├─ Prisma throws exception
   ├─ Try/catch catches it
   ├─ Returns 500 status
   ├─ Error logged (dev only)
   └─ Generic error to user
```

---

This architecture provides:
✅ Clean separation of concerns
✅ Type-safe operations
✅ Responsive UI
✅ Efficient data fetching
✅ Conflict detection
✅ Error handling
✅ Scalability
