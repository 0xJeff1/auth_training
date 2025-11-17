import express from 'express';
import dotenv from "dotenv"
import { connectDB } from './db/connectdb.js';
import authRoutes from "./Routes/auth.route.js";

dotenv.config()
const app = express();
const PORT = 8000;

app.get("/" ,(req , res) => {
   res.send("hello");

    connectDB();
});

app.use("/api/auth/" , authRoutes)

app.listen(PORT , ()=>{
     console.log("server is running")
})

