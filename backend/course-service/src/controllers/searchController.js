import Course from '../models/Course.js';
import { searchCourses } from '../services/elastic.js';
import { getCache, setCache } from '../services/cache.js';

function buildCacheKey(params) {
  // deterministic cache key for queries
  return `course_search:${JSON.stringify(params)}`;
}

export const search = async (req, res) => {
  try {
    const { q, category, instructor, size = 10, from = 0 } = req.query;
    const params = { q: q || '', category: category || '', instructor: instructor || '', size: Number(size), from: Number(from) };
    const key = buildCacheKey(params);

    // check cache first
    const cached = await getCache(key);
    if (cached) {
      return res.json({ source: 'cache', results: cached });
    }

    // search in Elasticsearch
    const results = await searchCourses(params);

    // store in cache
    await setCache(key, results);

    res.json({ source: 'elasticsearch', results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Simple course GET (with redis caching)
export const getCourse = async (req, res) => {
  try {
    const id = req.params.id;
    const key = `course:${id}`;
    const cached = await getCache(key);
    if (cached) return res.json({ source: 'cache', course: cached });

    const course = await Course.findOne({ course_id: id });
    if (!course) return res.status(404).json({ message: 'Not found' });

    await setCache(key, course);
    res.json({ source: 'mongo', course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
