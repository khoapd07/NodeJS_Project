// Import thư viện mongoose
const mongoose = require('mongoose');

// Khai báo Schema từ thư viện mongoose
const Schema = mongoose.Schema;

// Khai báo schema với các thuộc tính yêu cầu
const userSchema = new Schema({
    _id: mongoose.Types.ObjectId,
    fullName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        default: "Level 0"
    }
});

// Biên dịch schema thành model
module.exports = mongoose.model('User', userSchema);
