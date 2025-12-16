import express from "express";
import authRoute from "./routes/auth.route.js";


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Routes
app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use("/api/auth",authRoute)

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
