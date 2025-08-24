const {Ratelimit} = require('@upstash/ratelimit');
const {Redis} = require('@upstash/redis');
const dotenv = require('dotenv');
const { model } = require('mongoose');

dotenv.config();

const rateLimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limit: Ratelimit.slidingWindow(5, "20 s")
});

module.exports = rateLimit;