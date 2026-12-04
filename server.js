const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();
const helmet=require('helmet')
const connection = require('./config/db');
const limiter = require('./middlewares/ratelimit');
let globalerrors=require('./middleware/globalcatches')
const app = express();
const port = process.env.PORT || 3000;



// Routes
let productrouter = require('./routes/productroutes');
let userrouter = require('./routes/userroutes');

// Middleware
app.use(express.json());
app.use(morgan('combined'));
app.use(cors());
app.use(limiter);
app.use(helmet())

// Route mounting
app.use('/', productrouter);
app.use('/api', userrouter);
app.use(globalerrors)
app.get('/health', (req, res) => {
    res.json({ msg: "server is active 🟢" });
});

// Connect database first
const startServer = async () => {
    try {
        await connection();

        app.listen(port, () => {
            console.log(`server is running on ${port}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();
