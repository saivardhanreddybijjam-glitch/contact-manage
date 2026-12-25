const express=require("express");
const cors=require("cors");
const connectDB=require("./config/db");
const Contact=require("./contact");

const app=express();

connectDB();

app.use(cors());

app.use(express.json());

//Create contact
app.post("/api/contacts",async (req,res)=>{
  const contact=await Contact.create(req.body);
  res.send(contact);
});

//Get all contacts
app.get("/api/contacts",async (req,res)=>{
  const contacts=await Contact.find();
  res.send(contacts);
});

//update contacts
app.put("/api/contacts/:id",async (req,res)=>{
  const contact=await Contact.findByIdAndUpdate(req.params.id,req.body,{new:true,});
  res.send(contact);
});

//Delete Contact
app.delete("/api/contacts/:id",async (req,res)=>{
  await Contact.findByIdAndDelete(req.params.id);
  res.send({message:"Deleted"});
});

app.listen(5000,()=>{
  console.log("server running on 5000");
});






