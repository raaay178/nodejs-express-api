import { createClient } from 'redis'

// redis 連線
const redisHost = process.env.REDIS_HOST
export const redisClient = createClient({
  url: redisHost
})
