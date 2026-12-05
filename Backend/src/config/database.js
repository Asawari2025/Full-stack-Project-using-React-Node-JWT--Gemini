const mongoose = require('mongoose');
//mongoose helps to connect your app with mongodb database with use of .connect() method

async function connecToDB(){
    //to connnect express app with mongodb database 
    try {
        await mongoose.connect(process.env.MONGO_URI);
        //always use async await while writing mongoose.connect() method because it returns a promise 
        console.log("connected to database");
    }catch(err){
        console.log(err);
    }
}

module.exports = connecToDB;