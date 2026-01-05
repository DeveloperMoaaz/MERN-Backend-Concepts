const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/mydb')

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    phone: Number,
});

module.exports = mongoose.model('user', userSchema);