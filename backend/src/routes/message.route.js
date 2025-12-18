import express from "express";
import protectRoute from "../middleware/auth.middleware.js";
import { getUserForSidebar,getMessages, sendMessage } from "../controllers/message.controller.js";

const messageRoute=express.Router()

messageRoute.get('/user', protectRoute,getUserForSidebar);
messageRoute.get('/:id', protectRoute,getMessages);
messageRoute.post('/send/:id', protectRoute,sendMessage);



export default messageRoute;