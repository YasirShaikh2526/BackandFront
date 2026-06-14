const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    title:String,
    description:String,
})

const notesmodel = mongoose.model("data",noteSchema);

module.exports = notesmodel;