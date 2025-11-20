import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const [totalStaff, activeStaff, shifts] = await Promise.all([
        prisma.staff.count(),
        prisma.staff.count({ where: { status: 'active' } }),
        prisma.shift.count(),
      ]);

      // Calculate conflicts
      const allShifts = await prisma.shift.findMany();
      const conflictMap: { [key: string]: any[] } = {};

      allShifts.forEach(shift => {
        const key = `${shift.staffId}-${shift.date.toISOString().split('T')[0]}`;
        if (!conflictMap[key]) {
          conflictMap[key] = [];
        }
        conflictMap[key].push(shift);
      });

      let conflictCount = 0;
      Object.values(conflictMap).forEach(dayShifts => {
        if (dayShifts.length > 1) {
          for (let i = 0; i < dayShifts.length; i++) {
            for (let j = i + 1; j < dayShifts.length; j++) {
              const start1 = parseInt(dayShifts[i].startTime.replace(':', ''));
              const end1 = parseInt(dayShifts[i].endTime.replace(':', ''));
              const start2 = parseInt(dayShifts[j].startTime.replace(':', ''));
              const end2 = parseInt(dayShifts[j].endTime.replace(':', ''));

              if (start1 < end2 && start2 < end1) {
                conflictCount++;
                break;
              }
            }
          }
        }
      });

      res.status(200).json({
        totalStaff,
        activeStaff,
        weeklyShifts: shifts,
        conflicts: conflictCount,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch dashboard metrics' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
