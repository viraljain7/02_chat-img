import express from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";

const authRoute=express.Router()


// Routes
authRoute.post('/signup', signup);
  // login
authRoute.post('/login', login);
  // logout
authRoute.post('/logout',logout);





export default authRoute;