const { Router} = require("express");
const authController = require("../controllers/auth.controller");
const authRouter = Router()
//authRouter is an instance of express router which is used to define 
// the routes for authentication. It is used to handle the requests and responses 
// for authentication related operations like register, login, logout and get-me.
const authMiddleware = require("../middlewares/auth.middleware")

/**
 * @route POST api/auth/register
 * @description This route is used to register a new user
 * @access Public
 */


authRouter.post("/register",authController.registerUserController)

/**
 * @route POST api/auth/login
 * @description This route is used to login a user with email and password 
 * @access Public
 */

authRouter.post("/login",authController.loginUserController)

/**
 * @route GET api/auth/logout
 * @description This route is used to logout a user by clearing token from the cookie and blacklist token
 * @access Public
 */

authRouter.get("/logout",authController.logoutUserController)

/**
 * @route GET api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */

authRouter.get("/get-me", authMiddleware, authController.getMeController)

module.exports = authRouter;