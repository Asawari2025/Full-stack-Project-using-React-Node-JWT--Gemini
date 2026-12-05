const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require('../models/blacklist.model');

/**
 * @route registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */

async function registerUserController(req, res) {
 const { username, email, password } = req.body;

 if(!username || !email || !password) {
  return res.status(400).json({ message: "All fields are required" });
  //if anything from username, email or password is missing, return 400 status code with message "All fields are required"
 }
 
 const isUserExists = await userModel.findOne({ 
    $or: [{ username }, { email }]
    //[{ can have more than one condition checked},{another condition}]
  });
  if(isUserExists) {
    return isUserExists.username == username ? res.status(400).json({ message: "Username already exists" }) : res.status(400).json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  // bcrypt.hash method is used to hash the password, 10 is the rounds means how many times the password will be hashed

  const user = await userModel.create({
    username,
    email,
    password: hashedPassword
  });

  const token = jwt.sign(
    { id:user._id, username: user.username},
    process.env.JWT_SECRET,
    { expiresIn: "1d"}
    //we are using JWT_SECRET from .env file to mask the token
    );
    //token is used to authenticate the user,
    // it is generated using jwt.sign() method which takes three parameters,
    // first is the payload which is the data we want to store in the token,
    // second is the secret key which is used to sign meaning to mask the token and 
    // third is used to set the expiration time of the token

    res.cookie("token", token)
    //cookie() method is used to set the cookie in the response, 
    // first parameter is the name of the cookie and second parameter 
    // is the value of the cookie, here we are setting the token in the cookie with name "token" and value as the token generated above
    res.status(201).json({
        message:"User  registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
    });
    //201 status code means resource created successfully here new user is created successfully and we are sending the token in cookie


}

/**
 * @name loginUserController
 * @description login a user, expects username and password in the request body
 * @access Public   
 */
async function loginUserController(req, res) { 
    const { email, password } = req.body;

    const user = await userModel.findOne({ email});
    if(!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
        { id:user._id, username: user.username},
        process.env.JWT_SECRET,
        { expiresIn: "1d"}
    );
    res.cookie("token", token);
    res.status(200).json({
        message: "User Loged in successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

/**
 * @name logoutUserController
 * @description logout a user, clears the token from the cookie
 * @access Public   
 */

async function logoutUserController(req, res) {
    const token = req.cookies.token;
    if(token){
        await tokenBlacklistModel.create({ token });
    }
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
}

/**
 * @name getMeController
 * @description get the current logged in user details
 * @access private
 */

async function getMeController(req, res) { 
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,   
            username: user.username,
            email: user.email
        }
    })

}

module.exports = { 
    registerUserController, 
    loginUserController, 
    logoutUserController, 
    getMeController };