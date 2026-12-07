const express = require("express");
const NoteModel = require("./modles/note.model");
const connectDB = require("./config/db");
const notesRouter = require("./routes/note.route")
const cors = require('cors')
const app = express()
app.use(express.json());
connectDB()
app.use(cors({
  origin:"http://localhost:5173",
}),);
app.get("/",(req,res)=>{
    console.log("ok got it ");
      res.send("Server is working");
});
app.use("/notes", notesRouter);



module.exports = app; 