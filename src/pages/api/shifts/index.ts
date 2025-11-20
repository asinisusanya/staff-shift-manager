import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const { startDate, endDate } = req.query;

      const where: any = {};
      if (startDate) {
        where.date = { gte: new Date(startDate as string) };
      }
      if (endDate) {
        if (where.date) {
          where.date.lte = new Date(endDate as string);
        } else {
          where.date = { lte: new Date(endDate as string) };
        }
      }

      const shifts = await prisma.shift.findMany({
        where,
        include: { staff: true },
        orderBy: { date: 'asc' },
      });

      res.status(200).json(shifts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch shifts' });
    }
  } else if (req.method === 'POST') {
    try {
      const { date, startTime, endTime, staffId, department } = req.body;

      if (!date || !startTime || !endTime || !staffId || !department) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const shift = await prisma.shift.create({
        data: {
          date: new Date(date),
          startTime,
          endTime,
          staffId,
          department,
        },
        include: { staff: true },
      });

      res.status(201).json(shift);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create shift' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
