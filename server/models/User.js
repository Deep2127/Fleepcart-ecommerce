const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    addresses: [{ type: String }], // <-- NEW: Array to store multiple addresses
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);