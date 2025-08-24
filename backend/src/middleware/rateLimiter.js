const rateLimit =  require('../config/upstash.js');

async function rateLimiter(req, res, next){
    try {
        const {success} = await rateLimit.limit("my-limit-key");
        if(!success)
        {
            return res.status(429).json({
                message: "Error: too many request have arrived"
            })
        }

        next();

    } catch (error) {
        console.log("Rate limit error");
        next(error);
    }
}

module.exports = rateLimiter;