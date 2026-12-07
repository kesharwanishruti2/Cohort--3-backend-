const express = require("express")
const connectDb = require("./config/db");
const NotesModel = require("./model/note.model");
const app = express();

app.use(express.json());
connectDb();

app.get("/",(req,res)=>{
    res.send("dsfasf")
})

app.post("/create",async(req,res)=>{
let {title, description} = req.body

const newNote = await NotesModel.create({
    title,
    description,
});
res.send({
    sucess:true,
    message:"Notes created successfully",
    data:newNote,

});
});
module.exports = app;