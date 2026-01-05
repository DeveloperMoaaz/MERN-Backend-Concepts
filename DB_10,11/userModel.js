const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/mydb')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const userSchema = mongoose.Schema({
    name: String,
    userName: String,
    email: String,
});

module.exports = mongoose.model("User", userSchema);
