const express=require("express")

const app=express()
app.use(express.json())
let notes=[]
app.post("/notes",(req,res)=>{
  const {title,des}=req.body

  notes.push({title,des})
  res.status(201).json({message:"notes created"})
})

app.get("/notes",(req,res)=>{
  
  res.status(200).json({message:"notes get",notes})
})
const port=5000
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
    
})