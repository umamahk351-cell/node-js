const express=require("express")

const app=express()

app.get("/",async(req,res)=>{
    res.send({message:"server is running"})
})

app.listen(5000,()=>{
    console.log("server is running on port 5000");
    
})