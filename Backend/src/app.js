const express = require("express");
const app = express();
const cors = require("cors");
const path = require('path')
app.use(express.json())
app.use(cors());
app.use(express.static("./public"))
const notesmodel = require("../models/notes.module");
const connectingToDb = require("../config/database")

connectingToDb();

app.post('/data',async(req,res)=>{
    const{title,description} = req.body;

    const  note = await notesmodel.create({
        title,description
    })

    res.status(201).json({
        message:"Note sent successfully",
        note
    })
})
app.get('/data',async(req,res)=>{
    const notes = await notesmodel.find()

    res.json({
        message:"Data Fetched",
        notes
    })
})

app.delete('/data/:id',async(req,res)=>{
    const id = req.params.id;
   await notesmodel.findByIdAndDelete(id)

   res.status(200).json({
    message:"Deleted Successfully",

   })
})

app.patch('/data/:id',async(req,res)=>{
    const id = req.params.id;
    const {title,description}= req.body
   await notesmodel.findByIdAndUpdate(id,{title,description});

   res.status(200).json({
    message:"Updated Successfully"
   })
})

app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname, "..", "public", "index.html"))
})
module.exports = app;
