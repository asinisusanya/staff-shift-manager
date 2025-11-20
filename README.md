# Staff & Shift Manager

A full-stack web application for managing staff members and scheduling shifts with conflict detection.

## Features

- **Staff Management**: Add, edit, delete, and search staff members
- **Shift Scheduling**: Create weekly schedules with shift conflict detection
- **Dashboard**: View key metrics and statistics
- **Mobile-Friendly**: Responsive design optimized for all devices
- **PostgreSQL Database**: Persistent data storage with Prisma ORM

## Tech Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS, Lucide Icons
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: TailwindCSS with mobile-first approach

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```
DATABASE_URL="postgresql://user:password@localhost:5432/staff_manager"
```

4. Set up the database:
```bash
npm run prisma:migrate
npm run prisma:seed
```

5. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
app/
├── src/
│   ├── pages/
│   │   ├── index.tsx          # Dashboard
│   │   ├── staff.tsx          # Staff Management
│   │   ├── shifts.tsx         # Shift Scheduling
│   │   └── api/
│   │       ├── staff/
│   │       │   └── [...id].ts # Staff API routes
│   │       └── shifts/
│   │           └── [...id].ts # Shifts API routes
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── StaffList.tsx
│   │   ├── StaffForm.tsx
│   │   ├── ShiftCalendar.tsx
│   │   ├── Dashboard.tsx
│   │   └── Modal.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── api.ts
│   │   └── validators.ts
│   └── styles/
│       └── globals.css
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.js                # Sample data
├── public/
└── .env.local
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data
- `npm run prisma:studio` - Open Prisma Studio

## API Endpoints

### Staff
- `GET /api/staff` - List all staff
- `GET /api/staff/[id]` - Get specific staff
- `POST /api/staff` - Create new staff
- `PUT /api/staff/[id]` - Update staff
- `DELETE /api/staff/[id]` - Delete staff

### Shifts
- `GET /api/shifts` - List all shifts
- `GET /api/shifts/conflicts` - Get shift conflicts
- `POST /api/shifts` - Create new shift
- `PUT /api/shifts/[id]` - Update shift
- `DELETE /api/shifts/[id]` - Delete shift

## Features Details

### Staff Management
- Add up to 50+ employees
- Track: name, department, role, contact, status
- Search and filter by department or status
- Pagination support
- Edit and delete existing staff

### Shift Scheduling
- Weekly calendar view
- Assign shifts by employee and time
- Automatic conflict detection (double-booking)
- View conflicts by date or employee
- Color-coded status indicators

### Dashboard
- Total staff count
- Active staff count
- Weekly shift count
- Conflict alerts

## Database Schema

### Staff Table
- id: String (Primary Key)
- name: String
- department: String
- role: String
- contact: String
- status: String (active/inactive)
- createdAt: DateTime
- updatedAt: DateTime

### Shift Table
- id: String (Primary Key)
- date: DateTime
- startTime: String (HH:mm)
- endTime: String (HH:mm)
- staffId: String (Foreign Key)
- department: String
- createdAt: DateTime
- updatedAt: DateTime

## License

MIT
