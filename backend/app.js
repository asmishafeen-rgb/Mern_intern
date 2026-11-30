import express from "express";  // FOR ROUTING PURPOSE 
import helmet from "helmet" ;   // FOR SECURITY PURPOSE
import errorHandler from "./middleware/errorHandler.js";

const app=express();

app.use(express.json());  // read json data from request body
app.use(helmet());  


//simple api route

app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api routes"
    })
})

app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error") )
})
app.use(errorHandler);
export default app;