import { Router, Request, Response } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// MOCK MIDDLEWARE: Ensure user is admin
const isAdmin = (req: Request, res: Response, next: any) => {
  // In production, decode JWT and check role === 'ADMIN'
  next();
};

// Get pending providers
router.get('/providers/pending', isAdmin, async (req: Request, res: Response) => {
  try {
    const pending = await prisma.providerProfile.findMany({
      where: { verificationStatus: 'PENDING' },
      include: { user: true }
    });
    res.status(200).json(pending);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pending providers' });
  }
});

// Verify Provider
router.put('/providers/:id/verify', isAdmin, async (req: Request, res: Response) => {
  try {
    const { status } = req.body; // VERIFIED or REJECTED
    const updated = await prisma.providerProfile.update({
      where: { id: req.params.id },
      data: { verificationStatus: status }
    });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify provider' });
  }
});

// Platform Stats
router.get('/stats', isAdmin, async (req: Request, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalBookings = await prisma.booking.count();
    const revenue = await prisma.booking.aggregate({
      _sum: { platformFee: true },
      where: { paymentStatus: 'PAID' }
    });
    
    res.status(200).json({
      totalUsers,
      totalBookings,
      platformRevenue: revenue._sum.platformFee || 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

export default router;
