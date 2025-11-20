# PostgreSQL Connection Setup

To use this application, you need to set up a PostgreSQL database.

## Quick Setup

### Option 1: Local PostgreSQL (Windows)

1. **Install PostgreSQL:**
   - Download from https://www.postgresql.org/download/windows/
   - Follow the installer and remember your password

2. **Create Database:**
   ```bash
   createdb staff_manager
   ```

3. **Set Environment Variable:**
   Create `.env.local` in the project root:
   ```
   DATABASE_URL="postgresql://postgres:your_password@localhost:5432/staff_manager"
   ```
   Replace `your_password` with the password you set during PostgreSQL installation.

### Option 2: Docker (Recommended)

1. **Install Docker Desktop** from https://www.docker.com/products/docker-desktop

2. **Run PostgreSQL in Docker:**
   ```bash
   docker run --name staff-manager-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=staff_manager -p 5432:5432 -d postgres:latest
   ```

3. **Set Environment Variable:**
   Create `.env.local`:
   ```
   DATABASE_URL="postgresql://postgres:password@localhost:5432/staff_manager"
   ```

### Option 3: Cloud Database

- **Railway.app**: https://railway.app
- **Vercel Postgres**: https://vercel.com/docs/storage/vercel-postgres
- **Supabase**: https://supabase.com

## Setup Instructions

1. Create `.env.local` file with your PostgreSQL connection string
2. Run `npm run prisma:migrate` to create database tables
3. Run `npm run prisma:seed` to populate sample data
4. Start development server: `npm run dev`
