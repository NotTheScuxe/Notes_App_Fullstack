
const express = require('express');
const cors = require('cors');

const nodeRoutes = require('./Routes/nodesRoutes.js');
const connect = require('./config/db.js');

const rateLimiter = require('./middleware/rateLimiter.js');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:5173",
    })
);

connect();
const PORT = process.env.PORT || 3000;

app.use("/api/notes", nodeRoutes);
app.use(rateLimiter);

app.use((req,res,next) => {
    console.log(`Request method is ${req.method} and request url is ${req.url}`);
    next();
})

app.listen(PORT, () => {
    console.log('server running on port 3000');
});
