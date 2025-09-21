import { Client } from '@elastic/elasticsearch';
const client = new Client({ node: process.env.ELASTICSEARCH_NODE || 'http://elasticsearch:9200' });

const INDEX = 'courses';

async function ensureIndex() {
  const exists = await client.indices.exists({ index: INDEX });
  if (!exists) {
    await client.indices.create({
      index: INDEX,
      body: {
        mappings: {
          properties: {
            course_id: { type: 'keyword' },
            title: { type: 'text' },
            description: { type: 'text' },
            category: { type: 'keyword' },
            instructor: { type: 'keyword' },
            duration: { type: 'keyword' }
          }
        }
      }
    });
  }
}

async function indexCourse(course) {
  await client.index({
    index: INDEX,
    id: course.course_id,
    document: course
  });
  // make refresh immediate for simplicity (not for high throughput)
  await client.indices.refresh({ index: INDEX });
}

async function searchCourses({ q, category, instructor, size = 10, from = 0 }) {
  const must = [];
  if (q) {
    must.push({
      multi_match: {
        query: q,
        fields: ['title^3', 'description', 'instructor']
      }
    });
  }
  if (category) {
    must.push({ term: { category } });
  }
  if (instructor) {
    must.push({ term: { instructor } });
  }

  const body = {
    from,
    size,
    query: must.length ? { bool: { must } } : { match_all: {} }
  };

  const result = await client.search({ index: INDEX, body });
  return result.hits.hits.map(h => ({ id: h._id, ...h._source }));
}

export { ensureIndex, indexCourse, searchCourses };
