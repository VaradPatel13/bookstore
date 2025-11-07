import express from 'express';
import connectDB from '../config/db.js';
import authRoutes from "../routes/auth.routes.js"



const app=express();

app.use(express.json());
connectDB()

const PORT=3000;

app.get("/",(req,res)=>{
    res.send("Bookstore Api is running");
});

app.use('/api/auth',authRoutes)


app.listen(PORT,()=>{
   console.log(`Server is running at ${PORT}`) ;
});
