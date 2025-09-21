import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { authMiddleware, requireAdmin } from './middleware/auth.js';
import * as authController from './controllers/authController.js';

const app = express();
app.use(cors());
app.use(express.json());

// auth endpoints
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// admin-only route (example)
app.get('/api/admin/secret', authMiddleware, requireAdmin, (req, res) => {
  res.json({ secret: 'this is admin-only data' });
});

const start = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/mern_assessment_auth', { });
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`Auth service running on ${port}`));
};

start().catch(err => {
  console.error(err);
  process.exit(1);
});
