import Redis from 'ioredis';
const redis = new Redis({
  host: process.env.REDIS_HOST || 'redis',
  port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379
});

const TTL = process.env.CACHE_TTL_SECONDS ? parseInt(process.env.CACHE_TTL_SECONDS) : 300;

async function getCache(key) {
  const val = await redis.get(key);
  return val ? JSON.parse(val) : null;
}

async function setCache(key, value, ttl = TTL) {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
}

async function delCache(key) {
  await redis.del(key);
}

export { getCache, setCache, delCache };
