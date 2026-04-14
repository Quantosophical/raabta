import { Router, Request, Response } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// Get all providers (mocked basic filter)
router.get('/', async (req: Request, res: Response) => {
  try {
    const providers = await prisma.providerProfile.findMany({
      include: {
        user: { select: { name: true, avatar: true } },
        services: true,
      }
    });
    res.status(200).json(providers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch providers' });
  }
});

// Get a specific provider
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const provider = await prisma.providerProfile.findUnique({
      where: { id: req.params.id },
      include: {
        user: { select: { name: true, avatar: true, phone: true } },
        services: true,
        reviews: true,
      }
    });

    if (!provider) {
      return res.status(404).json({ error: 'Provider not found' });
    }

    res.status(200).json(provider);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch provider details' });
  }
});

export default router;
