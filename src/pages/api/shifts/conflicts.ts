import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      // Get all shifts
      const shifts = await prisma.shift.findMany({
        orderBy: { date: 'asc' },
      });

      // Detect conflicts
      const conflictMap: { [key: string]: any[] } = {};

      shifts.forEach(shift => {
        const key = `${shift.staffId}-${shift.date.toISOString().split('T')[0]}`;
        if (!conflictMap[key]) {
          conflictMap[key] = [];
        }
        conflictMap[key].push(shift);
      });

      const conflicts = Object.values(conflictMap)
        .filter(dayShifts => dayShifts.length > 1)
        .map(dayShifts => {
          // Check for time overlaps
          let hasConflict = false;
          for (let i = 0; i < dayShifts.length; i++) {
            for (let j = i + 1; j < dayShifts.length; j++) {
              const start1 = parseInt(dayShifts[i].startTime.replace(':', ''));
              const end1 = parseInt(dayShifts[i].endTime.replace(':', ''));
              const start2 = parseInt(dayShifts[j].startTime.replace(':', ''));
              const end2 = parseInt(dayShifts[j].endTime.replace(':', ''));

              if (start1 < end2 && start2 < end1) {
                hasConflict = true;
                break;
              }
            }
            if (hasConflict) break;
          }

          return {
            staffId: dayShifts[0].staffId,
            date: dayShifts[0].date,
            shifts: dayShifts,
            hasConflict,
          };
        })
        .filter(c => c.hasConflict);

      res.status(200).json(conflicts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch conflicts' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
