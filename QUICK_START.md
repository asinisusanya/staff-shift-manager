# 🚀 Quick Start Checklist

## Before You Start
- [ ] Node.js 18+ installed
- [ ] PostgreSQL installed or Docker available
- [ ] Your favorite code editor ready

## Installation Steps

### 1️⃣ Install Dependencies
```bash
cd app
npm install
```
⏱️ Expected time: 2-3 minutes

### 2️⃣ Set Up Database

**Choose one option:**

**Option A: Local PostgreSQL (Windows)**
```bash
# Create database
createdb staff_manager

# Create .env.local
copy .env.example .env.local

# Edit .env.local - update DATABASE_URL:
# DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/staff_manager"
```

**Option B: Docker**
```bash
# Start PostgreSQL container
docker run --name staff-manager-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=staff_manager -p 5432:5432 -d postgres:latest

# Create .env.local
copy .env.example .env.local

# Edit .env.local - use:
# DATABASE_URL="postgresql://postgres:password@localhost:5432/staff_manager"
```

### 3️⃣ Initialize Database
```bash
# Generate Prisma client
npm run prisma:generate

# Create database tables
npm run prisma:migrate

# Seed with sample data
npm run prisma:seed
```
✅ Creates 30+ staff members and 2 weeks of shifts

### 4️⃣ Start Development Server
```bash
npm run dev
```

### 5️⃣ Open Browser
```
👉 http://localhost:3000
```

---

## What You'll See

### Dashboard (/)
- 📊 Staff and shift metrics
- 📈 Utilization statistics
- 🚨 Conflict count

### Staff Management (/staff)
- 👥 All staff members
- 🔍 Search functionality
- ➕ Add/Edit/Delete staff
- 📄 Pagination

### Shift Scheduling (/shifts)
- 📅 Weekly calendar view
- ⏰ Time slot assignments
- ⚠️ Conflict detection with red highlighting
- ◀️ ▶️ Week navigation

---

## Common Issues & Solutions

### Issue: "Cannot find module 'next'"
```bash
npm install
npm run prisma:generate
```

### Issue: "Database connection refused"
- Check PostgreSQL is running
- Verify DATABASE_URL in .env.local
- Try the Docker option

### Issue: Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Issue: "Error: relation "Staff" does not exist"
```bash
npm run prisma:migrate
npm run prisma:seed
```

---

## Features Checklist

### ✅ Staff Management
- [x] Add staff members
- [x] Edit staff details
- [x] Delete staff
- [x] Search by name/department/role
- [x] Pagination (10 per page)
- [x] Status tracking (active/inactive)
- [x] Department organization

### ✅ Shift Scheduling
- [x] Create shifts
- [x] Assign to staff
- [x] View weekly calendar
- [x] Edit shifts
- [x] Delete shifts
- [x] Week navigation
- [x] Time slot management

### ✅ Conflict Detection
- [x] Detect overlapping shifts
- [x] Visual alerts (red highlighting)
- [x] Conflict count on dashboard
- [x] Dedicated conflicts endpoint

### ✅ User Interface
- [x] Mobile-first responsive
- [x] Clean card layouts
- [x] Icons (Lucide React)
- [x] Modal dialogs
- [x] Form validation
- [x] Dark mode ready (Tailwind)

### ✅ Backend
- [x] REST API
- [x] CRUD operations
- [x] Pagination
- [x] Search filtering
- [x] Data validation
- [x] Error handling

### ✅ Database
- [x] PostgreSQL schema
- [x] Prisma ORM
- [x] Data relationships
- [x] Indexes for performance
- [x] Seed script
- [x] Migration support

---

## Next Steps

1. **Explore the UI** - Navigate through all three pages
2. **Add test data** - Create staff and shifts
3. **Test conflicts** - Assign overlapping shifts
4. **Customize** - Modify colors, add fields, etc.
5. **Deploy** - Push to Vercel or your hosting

---

## Useful Commands

```bash
# Development
npm run dev                 # Start dev server

# Database
npm run prisma:studio      # Open GUI to manage data
npm run prisma:seed        # Re-seed sample data

# Production
npm run build              # Build for production
npm start                  # Run production server

# Debugging
npm run prisma:generate    # Regenerate Prisma client
```

---

## File Structure Quick Reference

```
app/
├── src/pages/              # Pages & API routes
├── src/components/         # Reusable components
├── src/lib/               # Utilities & API client
├── prisma/schema.prisma   # Database schema
├── prisma/seed.js         # Sample data
└── README.md              # Full documentation
```

---

## Estimated Setup Time

- Install dependencies: **2-3 min**
- Database setup: **2-5 min**
- First run: **<1 min**

**Total: ~5-10 minutes** ⚡

---

## Support Resources

- 📖 [README.md](./README.md) - Full documentation
- 🗄️ [DATABASE_SETUP.md](./DATABASE_SETUP.md) - Database help
- 📋 [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup guide
- 🔗 [Next.js Docs](https://nextjs.org/docs)
- 🔗 [Prisma Docs](https://www.prisma.io/docs/)
- 🔗 [Tailwind CSS](https://tailwindcss.com/docs)

---

Happy coding! 🎉
