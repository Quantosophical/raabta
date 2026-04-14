import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import aiRoutes from './routes/ai.routes';
import providerRoutes from './routes/provider.routes';
import bookingRoutes from './routes/booking.routes';
import adminRoutes from './routes/admin.routes';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
  },
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);
// app.use('/api/services', serviceRoutes);

// Socket.io for Real-time Tracking and Chat
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });

  // Providers emit location updates
  socket.on('provider:update_location', (data: { lat: number; lng: number; providerId: string }) => {
    // Broadcast location to specific customer or globally
    socket.broadcast.emit('provider:location', data);
  });

  // Chat message sending
  socket.on('message:send', (data: { conversationId: string; message: string; senderId: string }) => {
    io.emit('message:new', data);
  });
});

const PORT = process.env.PORT || 3000;
const SOCKET_PORT = process.env.SOCKET_PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server API listening on port ${PORT}`);
});

httpServer.listen(SOCKET_PORT, () => {
  console.log(`Socket.io listening on port ${SOCKET_PORT}`);
});
