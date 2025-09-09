require("dotenv").config()
//8th step
const connectDB = require("./db/connect")
//9th
const Product = require("./models/product")
//11th
const ProductJson = require("./products.json")
//10th
const start = async ()=>{
    try {
        await connectDB(process.env.MONGODB_URL)
        //delete previous data
        await Product.deleteMany();
        //12th 
        await Product.create(ProductJson)
        console.log("success")
    } catch (error) {
        console.log(error)
    }
};

//using node productDB.js use can ad to backend and run this file
start();