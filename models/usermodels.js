const mongoose = require('mongoose')

let userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        min: 8
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    role: {
        type: String,
        required: true,
        enum: ["seller", "buyer", "admin"]
    }

}, { timestamps: true })


let Users = mongoose.model('users', userSchema)

module.exports = Users