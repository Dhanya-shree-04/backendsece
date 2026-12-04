
const mongoose = require('mongoose');

const connection = async () => {
    try {
        await mongoose.connect(process.env.MONGODBURL);
        console.log("db connected");
    } catch (error) {
        throw error;
    }
};

module.exports = connection;
