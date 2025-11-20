# Staff & Shift Manager - Setup Guide

A complete full-stack application for managing staff members and shift scheduling with real-time conflict detection.

## 🎯 Project Overview

### Features Implemented

✅ **Staff Management**
- Add, edit, delete staff members
- Fields: name, department, role, contact, status
- Search and filter functionality
- Pagination (10 items per page)
- Support for 50+ employees
- Mobile-responsive card layouts

✅ **Shift Scheduling**
- Weekly calendar view
- Create shifts with date, start/end times, and employee assignment
- Automatic shift conflict detection (same employee double-booked)
- Visual conflict indicators
- Week navigation controls

✅ **Dashboard**
- Key metrics: Total staff, Active staff, Weekly shifts, Conflicts
- Quick statistics
- Mobile-first responsive design

✅ **Mobile-First UI**
- TailwindCSS responsive design
- Clean card layouts
- Icons via Lucide React
- Consistent spacing and typography

## 📁 Project Structure

```
app/
├── src/
│   ├── pages/
│   │   ├── index.tsx              # Dashboard page
│   │   ├── staff.tsx              # Staff management page
│   │   ├── shifts.tsx             # Shift scheduling page
│   │   ├── _app.tsx               # Next.js app wrapper
│   │   ├── _document.tsx          # HTML document wrapper
│   │   └── api/
│   │       ├── staff/
│   │       │   ├── index.ts       # GET/POST staff (with pagination/search)
│   │       │   └── [id].ts        # GET/PUT/DELETE staff by ID
│   │       ├── shifts/
│   │       │   ├── index.ts       # GET/POST shifts
│   │       │   ├── [id].ts        # GET/PUT/DELETE shifts by ID
│   │       │   └── conflicts.ts   # GET shift conflicts
│   │       └── dashboard.ts       # GET dashboard metrics
│   ├── components/
│   │   ├── Layout.tsx             # Main layout wrapper
│   │   ├── Header.tsx             # App header with navigation
│   │   ├── Navigation.tsx         # Mobile navigation menu
│   │   ├── Modal.tsx              # Reusable modal component
│   │   ├── StaffForm.tsx          # Staff form (add/edit)
│   │   ├── StaffList.tsx          # Staff cards grid
│   │   └── ShiftCalendar.tsx      # Weekly shift calendar
│   ├── lib/
│   │   ├── types.ts               # TypeScript interfaces
│   │   ├── api.ts                 # API client functions
│   │   ├── utils.ts               # Utility functions
│   │   └── validators.ts          # Form validation
│   └── styles/
│       └── globals.css            # Global Tailwind styles
├── prisma/
│   ├── schema.prisma              # Database schema
│   └── seed.js                    # Sample data (30+ staff, shifts)
├── public/
│   └── manifest.json              # PWA manifest
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── next.config.js                 # Next.js config
├── tailwind.config.js             # Tailwind config
├── postcss.config.js              # PostCSS config
├── .env.example                   # Environment template
├── .gitignore                     # Git ignore rules
├── README.md                      # Full documentation
├── DATABASE_SETUP.md              # Database setup guide
└── SETUP_GUIDE.md                 # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL (local, Docker, or cloud)
- npm or yarn

### Step 1: Install Dependencies

```bash
cd app
npm install
```

### Step 2: Set Up Database

1. **Create PostgreSQL Database:**

   **Option A: Local PostgreSQL**
   ```bash
   createdb staff_manager
   ```

   **Option B: Docker**
   ```bash
   docker run --name staff-manager-db \
     -e POSTGRES_PASSWORD=password \
     -e POSTGRES_DB=staff_manager \
     -p 5432:5432 \
     -d postgres:latest
   ```

2. **Create `.env.local` file:**
   ```bash
   cp .env.example .env.local
   ```

3. **Update `.env.local` with your database URL:**
   ```
   DATABASE_URL="postgresql://postgres:password@localhost:5432/staff_manager"
   ```

### Step 3: Initialize Database

```bash
# Generate Prisma client
npm run prisma:generate

# Create tables
npm run prisma:migrate

# Seed sample data
npm run prisma:seed
```

### Step 4: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## 📚 API Routes Reference

### Staff API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/staff` | List staff (with pagination & search) |
| POST | `/api/staff` | Create staff |
| GET | `/api/staff/[id]` | Get staff by ID |
| PUT | `/api/staff/[id]` | Update staff |
| DELETE | `/api/staff/[id]` | Delete staff |

**Query Parameters (GET /api/staff):**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by name, department, or role

**Request Body (POST/PUT):**
```json
{
  "name": "string",
  "department": "string",
  "role": "string",
  "contact": "string",
  "status": "active|inactive"
}
```

### Shifts API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/shifts` | List shifts (with date filtering) |
| POST | `/api/shifts` | Create shift |
| GET | `/api/shifts/[id]` | Get shift by ID |
| PUT | `/api/shifts/[id]` | Update shift |
| DELETE | `/api/shifts/[id]` | Delete shift |
| GET | `/api/shifts/conflicts` | Get shift conflicts |

**Query Parameters (GET /api/shifts):**
- `startDate` - Filter from date (ISO format)
- `endDate` - Filter to date (ISO format)

**Request Body (POST/PUT):**
```json
{
  "date": "2024-01-15",
  "startTime": "09:00",
  "endTime": "13:00",
  "staffId": "string",
  "department": "string"
}
```

### Dashboard API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Get dashboard metrics |

**Response:**
```json
{
  "totalStaff": 30,
  "activeStaff": 28,
  "weeklyShifts": 84,
  "conflicts": 2
}
```

## 🗄️ Database Schema

### Staff Table
```prisma
model Staff {
  id        String   @id @default(cuid())
  name      String
  department String
  role      String
  contact   String
  status    String   @default("active")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  shifts    Shift[]
}
```

### Shift Table
```prisma
model Shift {
  id        String   @id @default(cuid())
  date      DateTime
  startTime String   // HH:mm format
  endTime   String   // HH:mm format
  staffId   String
  department String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  staff     Staff @relation(fields: [staffId], references: [id])
}
```

## 🎨 UI Components

### Reusable Components
- `Layout` - Main wrapper with header and navigation
- `Header` - App header with logo and main navigation
- `Navigation` - Mobile dropdown menu
- `Modal` - Reusable modal dialog
- `StaffForm` - Add/edit staff form with validation
- `StaffList` - Staff cards grid
- `ShiftCalendar` - Weekly shift table with conflict highlighting

### Tailwind Utilities
- `.card` - Basic card styling
- `.card-hover` - Card with hover effect
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.btn-danger` - Danger/delete button
- `.btn-sm` - Small button variant
- `.input` - Form input styling
- `.label` - Form label styling
- `.badge` - Badge component (with variants)
- `.grid-responsive` - Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server at http://localhost:3000

# Production
npm run build            # Build for production
npm start               # Start production server

# Database
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run migrations
npm run prisma:seed     # Seed sample data
npm run prisma:studio   # Open Prisma Studio GUI

# Linting
npm run lint            # Run ESLint
```

## 📱 Pages

### Dashboard (`/`)
- Total staff count
- Active staff count
- Weekly shifts count
- Shift conflicts count
- Quick statistics

### Staff Management (`/staff`)
- Search and filter staff
- Pagination (10 per page)
- Add new staff button
- Staff cards with actions (edit, delete)
- Add/edit modal with form validation

### Shift Scheduling (`/shifts`)
- Weekly calendar view
- Week navigation
- Shift conflict alerts
- Add new shift button
- Shift details with employee name and time
- Automatic conflict highlighting

## 🚨 Conflict Detection

Shifts are automatically checked for conflicts when:
1. A new shift is created
2. A shift is updated
3. The conflicts page loads

**Conflict Logic:**
- Same employee assigned to overlapping time slots on the same day
- Example: If John has 09:00-13:00 and 12:00-16:00, it's a conflict
- Visual indicator: Red border on conflicting shifts

## 🌐 Responsive Design

The application is built mobile-first:
- **Mobile (< 768px):** Single column, collapsible navigation
- **Tablet (768px - 1024px):** Two columns for cards
- **Desktop (> 1024px):** Three columns, full navigation

## 📦 Dependencies

### Core
- **next** (14.0.0) - React framework
- **react** (18.2.0) - UI library
- **@prisma/client** (5.7.0) - Database ORM

### Styling
- **tailwindcss** (3.3.0) - Utility-first CSS
- **lucide-react** (0.294.0) - Icon library

### Development
- **prisma** (5.7.0) - Database schema & migration
- **typescript** - Type safety
- **eslint** - Code linting

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_APP_URL` | Application URL | No (defaults to localhost) |

## 📖 Sample Data

The seed file creates:
- **30+ staff members** across 7 departments
  - HR (3 members)
  - IT (5 members)
  - Sales (5 members)
  - Finance (4 members)
  - Operations (4 members)
  - Marketing (4 members)
  - Customer Service (5 members)

- **Shifts for 2 weeks** (weekdays only)
  - Multiple shifts per day
  - Realistic time slots (09:00-13:00, 13:00-17:00, 17:00-21:00)
  - Some intentional conflicts for demonstration

## 🐛 Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Ensure PostgreSQL is running and `DATABASE_URL` is correct.

### Prisma Client Not Found
```
npm run prisma:generate
```

### Port 3000 Already in Use
```
npm run dev -- -p 3001
```

### Module Not Found Errors
```
rm -rf node_modules package-lock.json
npm install
npm run prisma:generate
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel dashboard
3. Add `DATABASE_URL` environment variable
4. Deploy

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
RUN npm run prisma:migrate
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 License

MIT

## 🤝 Support

For issues and questions:
1. Check DATABASE_SETUP.md for database setup help
2. Review API documentation in this file
3. Check Next.js and Prisma documentation
