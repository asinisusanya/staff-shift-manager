const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.shift.deleteMany({});
  await prisma.staff.deleteMany({});

  // Create sample staff
  const staff = await prisma.staff.createMany({
    data: [
      // HR Department
      { name: 'Alice Johnson', department: 'HR', role: 'HR Manager', contact: 'alice@company.com', status: 'active' },
      { name: 'Bob Smith', department: 'HR', role: 'Recruiter', contact: 'bob@company.com', status: 'active' },
      { name: 'Carol Davis', department: 'HR', role: 'HR Specialist', contact: 'carol@company.com', status: 'active' },
      
      // IT Department
      { name: 'David Wilson', department: 'IT', role: 'IT Manager', contact: 'david@company.com', status: 'active' },
      { name: 'Eve Martinez', department: 'IT', role: 'Developer', contact: 'eve@company.com', status: 'active' },
      { name: 'Frank Chen', department: 'IT', role: 'DevOps Engineer', contact: 'frank@company.com', status: 'active' },
      { name: 'Grace Lee', department: 'IT', role: 'QA Engineer', contact: 'grace@company.com', status: 'active' },
      { name: 'Henry Brown', department: 'IT', role: 'Developer', contact: 'henry@company.com', status: 'active' },
      
      // Sales Department
      { name: 'Ivy Taylor', department: 'Sales', role: 'Sales Manager', contact: 'ivy@company.com', status: 'active' },
      { name: 'Jack Anderson', department: 'Sales', role: 'Sales Representative', contact: 'jack@company.com', status: 'active' },
      { name: 'Kelly White', department: 'Sales', role: 'Sales Representative', contact: 'kelly@company.com', status: 'active' },
      { name: 'Leo Garcia', department: 'Sales', role: 'Sales Representative', contact: 'leo@company.com', status: 'active' },
      { name: 'Maria Rodriguez', department: 'Sales', role: 'Inside Sales', contact: 'maria@company.com', status: 'active' },
      
      // Finance Department
      { name: 'Nathan King', department: 'Finance', role: 'Finance Manager', contact: 'nathan@company.com', status: 'active' },
      { name: 'Olivia Jones', department: 'Finance', role: 'Accountant', contact: 'olivia@company.com', status: 'active' },
      { name: 'Peter Harris', department: 'Finance', role: 'Accountant', contact: 'peter@company.com', status: 'active' },
      { name: 'Quinn Clark', department: 'Finance', role: 'Financial Analyst', contact: 'quinn@company.com', status: 'active' },
      
      // Operations Department
      { name: 'Rachel Lewis', department: 'Operations', role: 'Operations Manager', contact: 'rachel@company.com', status: 'active' },
      { name: 'Sam Walker', department: 'Operations', role: 'Operations Coordinator', contact: 'sam@company.com', status: 'active' },
      { name: 'Tina Young', department: 'Operations', role: 'Logistics Coordinator', contact: 'tina@company.com', status: 'active' },
      { name: 'Uma Patel', department: 'Operations', role: 'Supply Chain Specialist', contact: 'uma@company.com', status: 'active' },
      
      // Marketing Department
      { name: 'Victor Martinez', department: 'Marketing', role: 'Marketing Manager', contact: 'victor@company.com', status: 'active' },
      { name: 'Wendy Scott', department: 'Marketing', role: 'Marketing Specialist', contact: 'wendy@company.com', status: 'active' },
      { name: 'Xavier Green', department: 'Marketing', role: 'Content Creator', contact: 'xavier@company.com', status: 'active' },
      { name: 'Yara Adams', department: 'Marketing', role: 'Social Media Manager', contact: 'yara@company.com', status: 'active' },
      
      // Customer Service Department
      { name: 'Zoe Nelson', department: 'Customer Service', role: 'Customer Service Manager', contact: 'zoe@company.com', status: 'active' },
      { name: 'Aaron Baker', department: 'Customer Service', role: 'Customer Service Rep', contact: 'aaron@company.com', status: 'active' },
      { name: 'Bella Murphy', department: 'Customer Service', role: 'Customer Service Rep', contact: 'bella@company.com', status: 'active' },
      { name: 'Charles Rivera', department: 'Customer Service', role: 'Support Specialist', contact: 'charles@company.com', status: 'active' },
      { name: 'Diana Cooper', department: 'Customer Service', role: 'Support Specialist', contact: 'diana@company.com', status: 'active' },
    ],
  });

  console.log(`Created ${staff.count} staff members`);

  // Get all staff for shift creation
  const allStaff = await prisma.staff.findMany();

  // Create sample shifts for the next 2 weeks
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() + 1); // Start from tomorrow
  baseDate.setHours(0, 0, 0, 0);

  const shiftsData = [];
  for (let day = 0; day < 14; day++) {
    const shiftDate = new Date(baseDate);
    shiftDate.setDate(shiftDate.getDate() + day);

    // Skip weekends
    if (shiftDate.getDay() === 0 || shiftDate.getDay() === 6) continue;

    // Assign shifts to random staff
    for (let i = 0; i < 3; i++) {
      const randomStaff = allStaff[Math.floor(Math.random() * allStaff.length)];
      shiftsData.push({
        date: shiftDate,
        startTime: i === 0 ? '09:00' : i === 1 ? '13:00' : '17:00',
        endTime: i === 0 ? '13:00' : i === 1 ? '17:00' : '21:00',
        staffId: randomStaff.id,
        department: randomStaff.department,
      });
    }
  }

  const shifts = await prisma.shift.createMany({
    data: shiftsData,
  });

  console.log(`Created ${shifts.count} shifts`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
