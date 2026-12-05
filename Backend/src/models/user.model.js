const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    //defining the schema of user model
    username:{
        type:String,
        unique:[true,"username already exists"],
        required:true,
    },
    email:{
        type:String,
        unique:[true,"email is already taken"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;