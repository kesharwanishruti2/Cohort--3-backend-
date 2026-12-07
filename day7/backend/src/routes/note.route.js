const express = require("express")
const {createNotesController,getAllNoteController,
    getSingleNoteController, updatedNoteController,deleteNoteController,singleEntityUpdateController} = require("../controllers/notes.controllers");
const NoteModel = require("../modles/note.model");

const router = express.Router();
//create
router.post("/create",createNotesController);
//Read 
router.get("/allNotes",getAllNoteController);
//Read one
router.get("/:id", getSingleNoteController);
//update by  put
router.put("/:id", updatedNoteController)
//delete
router.delete("/:id",deleteNoteController)
//update by patch 
router.patch("/:id/single",singleEntityUpdateController)

module.exports = router;