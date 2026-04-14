import { Router, Request, Response } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// Create a booking
router.post('/', async (req: Request, res: Response) => {
  try {
    const { customerId, providerId, serviceId, scheduledAt, address } = req.body;
    
    // MOCK: In production, there would be payment verification or proper checking.
    const booking = await prisma.booking.create({
      data: {
        customerId,
        providerId,
        serviceId,
        scheduledAt: new Date(scheduledAt),
        address,
        totalAmount: 500, // mock calculation
        platformFee: 40,
        providerEarning: 460,
        paymentMethod: 'CASH',
        status: 'PENDING'
      }
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Get user bookings
router.get('/customer/:customerId', async (req: Request, res: Response) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { customerId: req.params.customerId },
      include: { provider: { include: { user: true } } }
    });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

export default router;
