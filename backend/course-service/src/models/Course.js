import mongoose from 'mongoose';
const CourseSchema = new mongoose.Schema({
  course_id: { type: String, required: true, unique: true },
  title: String,
  description: String,
  category: String,
  instructor: String,
  duration: String // or Number depending on your CSV
}, { timestamps: true });

export default mongoose.model('Course', CourseSchema);
