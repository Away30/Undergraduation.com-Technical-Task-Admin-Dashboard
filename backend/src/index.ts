import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { db } from './config/firebase';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Import routes
import studentsRouter from './routes/students';
import interactionsRouter from './routes/interactions';
import communicationsRouter from './routes/communications';
import notesRouter from './routes/notes';
import tasksRouter from './routes/tasks';
import dashboardRouter from './routes/dashboard';
import seedRouter from './routes/seed';

// API routes
app.use('/api/students', studentsRouter);
app.use('/api/interactions', interactionsRouter);
app.use('/api/communications', communicationsRouter);
app.use('/api/notes', notesRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/seed', seedRouter);

// Test route
app.get('/api/test', async (req, res) => {
  try {
    if (db) {
      // Test Firebase connection
      const testDoc = await db.collection('_test').add({ timestamp: new Date() });
      await db.collection('_test').doc(testDoc.id).delete();

      res.json({
        message: 'University CRM API is running',
        firebase: 'Connected',
        timestamp: new Date().toISOString()
      });
    } else {
      res.json({
        message: 'University CRM API is running',
        firebase: 'Using in-memory storage (development mode)',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('Firebase connection error:', error);
    res.json({
      message: 'University CRM API is running',
      firebase: 'Using in-memory storage (Firebase connection failed)',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 University CRM Backend running on port ${PORT}`);
  console.log(`🔥 Firebase project: ${process.env.FIREBASE_PROJECT_ID || 'Not configured'}`);
});