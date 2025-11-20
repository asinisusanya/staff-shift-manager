import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const { page = '1', limit = '10', search = '' } = req.query;
      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const where = search
        ? {
            OR: [
              { name: { contains: search as string, mode: 'insensitive' } },
              { department: { contains: search as string, mode: 'insensitive' } },
              { role: { contains: search as string, mode: 'insensitive' } },
            ],
          }
        : {};

      const [staff, total] = await Promise.all([
        prisma.staff.findMany({
          where,
          skip,
          take: limitNum,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.staff.count({ where }),
      ]);

      res.status(200).json({
        data: staff,
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch staff' });
    }
  } else if (req.method === 'POST') {
    try {
      const { name, department, role, contact, status = 'active' } = req.body;

      if (!name || !department || !role || !contact) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const staff = await prisma.staff.create({
        data: { name, department, role, contact, status },
      });

      res.status(201).json(staff);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create staff' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
