import fs from 'fs';
import { parse } from 'csv-parse';
import Course from '../models/Course.js';
import { indexCourse, ensureIndex } from '../services/elastic.js';



async function parseCSVAndSave(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(parse({ columns: true, skip_empty_lines: true, trim: true }))
      .on('data', (row) => {
        results.push(row);
      })
      .on('error', reject)
      .on('end', () => resolve(results));
  });
}

export const createCourse = async (req, res) => {
  try {
    const { course_id, title, description, category, instructor, duration } = req.body;

    if (!course_id || !title) {
      return res.status(400).json({ message: "course_id & title required" });
    }

    // Check if course already exists
    const existing = await Course.findOne({ course_id });
    if (existing) {
      return res.status(409).json({ message: "Course already exists" });
    }

    // Create new course
    const newCourse = new Course({
      course_id,
      title,
      description,
      category,
      instructor,
      duration,
    });

    const savedCourse = await newCourse.save();

    // index into Elasticsearch
    await ensureIndex();
    await indexCourse(savedCourse);

    res.status(201).json(savedCourse);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


export const uploadCsv = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const rows = await parseCSVAndSave(req.file.path);

    // ensure index exists
    await ensureIndex();

    const saved = [];
    for (const row of rows) {
      // Expect CSV headers like: course_id,title,description,category,instructor,duration
      const doc = {
        course_id: row.course_id || row.id || row.courseId,
        title: row.title || '',
        description: row.description || '',
        category: row.category || '',
        instructor: row.instructor || '',
        duration: row.duration || ''
      };

      if (!doc.course_id) continue; // skip if no id

      const existing = await Course.findOneAndUpdate(
        { course_id: doc.course_id },
        doc,
        { upsert: true, new: true }
      );

      // index into elastic
      await indexCourse({
        course_id: existing.course_id,
        title: existing.title,
        description: existing.description,
        category: existing.category,
        instructor: existing.instructor,
        duration: existing.duration
      });

      saved.push(existing);
    }

    // remove uploaded file
    fs.unlinkSync(req.file.path);

    res.json({ message: 'Uploaded and indexed', count: saved.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
