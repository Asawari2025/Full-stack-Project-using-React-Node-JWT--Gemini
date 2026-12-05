const express = require('express');
const cookieParser = require('cookie-parser');
//cookie-parser is a middleware that parses cookies attached to the client request object. It populates the req.cookies object with all the cookies sent by the client.
const cors = require('cors');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    withCredentials: true
}));

app.use(express.json())
app.use(cookieParser())
//we need cookie-parser middleware to send the cookies attached to the client request object. 
const authRouter = require('./routes/auth.routes')
//require all the routes here 

app.use('/api/auth', authRouter)
//using all the auth routes here
//app.use() method is used to mount routes. Here, we are mounting the authRouter at the path /api/auth



module.exports = app;