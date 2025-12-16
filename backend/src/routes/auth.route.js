import express from "express";
import { login, logout, signup ,updateProfile,checkAuth} from "../controllers/auth.controller.js";
import protectRoute from "../middleware/auth.middleware.js";

const authRoute=express.Router()


// Routes
authRoute.post('/signup', signup);
  // login
authRoute.post('/login', login);
  // logout
authRoute.post('/logout',logout);

//update profile
authRoute.put('/update-profile',protectRoute,updateProfile);

authRoute.get('/check',protectRoute,checkAuth);







export default authRoute;