const express = require("express");
const app = require("./src/app");
const port = 3000;



app.listen(port,(req,res)=>{
    console.log("port is running on 3000");
})