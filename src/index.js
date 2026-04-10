import authRouter from "./Auth/auth.controller.js";
import { connectDB } from "./DB/connection.js";
import express from "express";
import {userRouter,messageRouter } from "./modules/index.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { redisConnect } from "./DB/redis.connection.js";
const app = express();
const port = 3000;
connectDB();
redisConnect();


app.use(helmet());
const limit=rateLimit({
  windowMs:30*1000,
  limit:3,
  // statusCode:500,
  // message:"too many tries"
  handler:(req,res,next)=>{
    throw new Error("too many requests",{cause:400});
  }
})
app.use(limit);
app.use(express.json());
app.use("/auth",authRouter);
app.use("/users",userRouter);
app.use("/message",messageRouter);
app.use((error,req,res,next)=>{
  console.warn(error.message);
  res.status(error.cause||500).json({message:error.message && error.stack,details:error.details, success:false});
})
app.listen(port, () => {
  console.log("the port->", port);
});



