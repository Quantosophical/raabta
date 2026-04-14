import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';

// MOCK: In production, generate OTP using MSG91/Twilio.
const OTP_STORE: Record<string, string> = {}; 

const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'mock_jwt_secret', { expiresIn: '7d' });
};

export const sendOtp = async (req: Request, res: Response) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    // Mock OTP logic
    const mockOtp = '123456'; 
    OTP_STORE[phone] = mockOtp;

    console.log(`[MOCK EMAIL/SMS] Sending OTP ${mockOtp} to ${phone}`);

    res.status(200).json({ message: 'OTP sent successfully', mockOtp }); // Remove mockOtp in production
  } catch (error) {
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { phone, otp, name } = req.body;
    
    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone and OTP are required' });
    }

    if (OTP_STORE[phone] !== otp) {
      return res.status(401).json({ error: 'Invalid OTP' });
    }

    // OTP matched
    delete OTP_STORE[phone];

    // Find or create user
    let user = await prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          phone,
          name: name || 'New User',
          isVerified: true
        }
      });
    }

    const token = generateToken(user.id);
    res.status(200).json({ token, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};

export const googleAuth = async (req: Request, res: Response) => {
  // MOCK: Google Auth parsing placeholder
  res.status(200).json({ message: 'Mock Google Auth Success' });
};

export const refreshToken = async (req: Request, res: Response) => {
  res.status(200).json({ message: 'Mock Token Refresh Success' });
};
