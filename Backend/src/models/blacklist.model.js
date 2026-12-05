const mongoose = require("mongoose");

const blacklistTokenSChema = new mongoose.Schema({
    token:{
        type: String,
        required:[true, "token is required"]
    },
    }, {
        timestamps:true
       }
)

const tokenBlacklistModel = mongoose.model("blacklistTokens", blacklistTokenSChema);

module.exports = tokenBlacklistModel;