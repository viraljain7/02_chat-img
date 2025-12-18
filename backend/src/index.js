import express from "express";
import authRoute from "./routes/auth.route.js";
import connectDB from "./lib/db.js";
import dotenv from "dotenv"
import cookieParse from "cookie-parser"
import messageRoute from "./routes/message.route.js";
import cors from "cors";

dotenv.config()
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cookieParse());
app.use(express.urlencoded({ extended: true }));

// ✅ CORS (LOCKED + CORRECT)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


// Routes
app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use("/api/auth",authRoute)
app.use("/api/message",messageRoute)


app.listen(PORT,async()=>{
    await connectDB();
    console.log(`Server is running on http://localhost:${PORT}`);
})
