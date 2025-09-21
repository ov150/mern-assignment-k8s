import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import cors from 'cors';
import { ensureIndex } from './services/elastic.js';
import * as uploadController from './controllers/uploadController.js';
import * as searchController from './controllers/searchController.js';


const app = express();
app.use(cors())
app.use(express.json());

// multer setup for CSV
const upload = multer({ dest: '/tmp/uploads' });

app.post('/api/course/upload', upload.single('file'), uploadController.uploadCsv);
app.get('/api/course/search', searchController.search);
app.get('/api/course/:id', searchController.getCourse);
app.post('/api/course', uploadController.createCourse);

const start = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/mern_assessment_courses', {});
  await ensureIndex(); // create ES index if missing
  const port = process.env.PORT || 4100;
  app.listen(port, () => console.log(`Course service running on ${port}`));
};

start().catch(err => {
  console.error(err);
  process.exit(1);
});
