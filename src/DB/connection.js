import mongoose from "mongoose";

export function connectDB(){
    mongoose.connect("mongodb://127.0.0.1:27017/saraha").then(()=>{
        console.log("connection successfully");
        
    }).catch((err)=>{
        console.log(" fail connection ",err.message);
    })

}