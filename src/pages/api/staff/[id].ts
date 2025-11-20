import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const staff = await prisma.staff.findUnique({
        where: { id: id as string },
      });

      if (!staff) {
        return res.status(404).json({ error: 'Staff not found' });
      }

      res.status(200).json(staff);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch staff' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { name, department, role, contact, status } = req.body;

      const staff = await prisma.staff.update({
        where: { id: id as string },
        data: {
          ...(name && { name }),
          ...(department && { department }),
          ...(role && { role }),
          ...(contact && { contact }),
          ...(status && { status }),
        },
      });

      res.status(200).json(staff);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update staff' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await prisma.staff.delete({
        where: { id: id as string },
      });

      res.status(200).json({ message: 'Staff deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete staff' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
