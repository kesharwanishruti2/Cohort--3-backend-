const NoteModel = require("../modles/note.model");
const createNotesController = async (req,res)=>{
    try{
let {title,description} = req.body
let newNote =  await NoteModel.create({
    title,
    description,
});
return res.status(201).json({
    message:"Note created sucessfully",
    data:newNote,
});
    }
    catch(error){
        console.log("error in creation",error);
           return res.status(500).json({
            message: "Error while creating note",
        });
    }
}
const getAllNoteController = async (req,res)=>{
    try{
    const allNotes = await NoteModel.find();

    res.status(200).json({
        message:"all notes fetched",
        data:allNotes,
    })
    }
    catch(error){
        console.log("error in get note api",error)
    }
}
const getSingleNoteController = async (req,res)=>{
    try{
 let noteId = req.params.id;
 let note = await NoteModel.findById(noteId);
 res.status(200).json({
    message:"Note fetched sucessfully",
    data:note,
 })
    }
    catch(error){
        console.log("error in  single note api",error)
    }
}
const updatedNoteController = async (req,res)=>{
    try{
        let noteId = req.params.id;
        let body = req.body;
        let updateNote = await NoteModel.findOneAndUpdate({ _id: noteId },body,{ returnDocument: "after" });
        return res.status(200).json({
            message:"Note updated  sucessfully",
            data:updateNote,
        });

    }
    catch(error){
        return res.status(500).json({
            message:"Internal server error"
        });
    }
}
const deleteNoteController = async(req,res)=>{
    try{
        let noteId = req.params.id;
        await NoteModel.findByIdAndDelete(noteId);
        return res.status(200).json({
            message:"Notes deleted successfylly",
        });

    }
    catch(error){
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}
const singleEntityUpdateController = async (req,res)=>{
    try{
let noteId = req.params.id;
let body = req.body;
let udateNote = await NoteModel.findByIdAndUpdate(noteId,body,{new:true});
return res.status(200).json({
    message:"Note updated sucessfully",
    data: udateNote,
})
    }
    catch(error){
 return res.status(500).json({
    message:"Internal server error",
 });
    }
}
module.exports = {
    createNotesController,
    getAllNoteController,
    getSingleNoteController,
     updatedNoteController,
     deleteNoteController,
     singleEntityUpdateController
}