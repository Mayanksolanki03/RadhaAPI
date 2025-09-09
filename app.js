require("dotenv").config(); //5th step
const express = require("express");
const app=express();
//here import routes to use in middleware jisse / ke baad ky hoga pata lage
const product_routes= require("./routes/products")
const connectDB =require("./db/connect")

const PORT = process.env.PORT || 3000;
//1st step
app.get("/",(req,res)=>{
    res.send("Hi, I am live")
});

//use middleware
// "/" pe toh hi, i am live chalega but /api/products ke baad product_routes chalega 
//5th step
app.use("/api/products",product_routes);


const start=async()=>{
    try {
        //6th step .env
        await connectDB(process.env.MONGODB_URL);

        app.listen(PORT,()=>{
        console.log(`${PORT} Yes i am connected`)    
        });
    } catch (error) {
        console.log(error)
    }
}

start();