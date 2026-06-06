const mongoose = require('mongoose');
const bctypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,"Username is required",
        trim: true,
    
    },
    email: {
        
    }
)

