import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import gradeItemRoutes from './routes/gradeItemRoutes.js';
import gradeRoutes from './routes/gradeRoutes.js';
import { requireAuth } from './middlewares/authMiddleware.js';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'API is ready' });
});

app.use('/api/auth', requireAuth, authRoutes);
app.use('/api/courses', requireAuth, courseRoutes);
app.use('/api/students', requireAuth, studentRoutes);
app.use('/api/grade-items', requireAuth, gradeItemRoutes);
app.use('/api/grades', requireAuth, gradeRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.message || 'Server error'
  });
});

export default app;
