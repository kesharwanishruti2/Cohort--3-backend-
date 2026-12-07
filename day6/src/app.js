const express = require("express");
const NoteModel = require("./modles/note.model");
const connectDB = require("./config/db");
const notesRouter = require("./routes/note.route")
const app = express()
app.use(express.json());
connectDB()

app.get("/",(req,res)=>{
    console.log("ok got it ");
      res.send("Server is working");
});
app.use("/notes", notesRouter);


module.exports = app; 