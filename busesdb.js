import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotnev from "dotenv";

dotnev.config();

let app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB Connected")).catch(err=>console.log(err));

let table = new mongoose.Schema({
    bus_no:String,
    from:String,
    to:String,
    type:String,
    stops:[String],
    frequency_mins:Number,
    first_bus:String,
    last_bus:String
})

let collection =  mongoose.model("db",table);

app.get("/db",async(req,res)=>{
    let res1 = await collection.find();
    res.json(res1);
})

app.post("/db",async(req,res)=>{
    let data = new collection(req.body);
    await data.save();

    res.send("Saved Successfully");
})

let PORT = process.env.PORT || 7780;

app.listen(PORT,()=>{
    console.log(`Server is Running on ${PORT}`);
})