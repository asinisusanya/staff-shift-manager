import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const shift = await prisma.shift.findUnique({
        where: { id: id as string },
        include: { staff: true },
      });

      if (!shift) {
        return res.status(404).json({ error: 'Shift not found' });
      }

      res.status(200).json(shift);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch shift' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { date, startTime, endTime, staffId, department } = req.body;

      const shift = await prisma.shift.update({
        where: { id: id as string },
        data: {
          ...(date && { date: new Date(date) }),
          ...(startTime && { startTime }),
          ...(endTime && { endTime }),
          ...(staffId && { staffId }),
          ...(department && { department }),
        },
        include: { staff: true },
      });

      res.status(200).json(shift);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update shift' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await prisma.shift.delete({
        where: { id: id as string },
      });

      res.status(200).json({ message: 'Shift deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete shift' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
