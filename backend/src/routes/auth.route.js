import express from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";

const authRoute=express.Router()


// Routes
authRoute.get('/signup', signup);
  // login
authRoute.get('/login', login);
  // logout
authRoute.get('/logout',logout);





export default authRoute;