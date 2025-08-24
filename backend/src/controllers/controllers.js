const Notes = require('../models/Note.js');


async function getAllNotes(req, res){
    try{
        const notes = await Notes.find().sort({createdAt: -1});
        res.status(200).json(notes);
    }
    catch(error)
    {
        console.error("Error in getting all notes", error);
        res.status(500).json({message: "Internal server error"});
    }
}

async function getNoteById(req,res){
    try {

        const note = await Notes.findById(req.params.id);
        if(!note) return res.status(404).json({message:"Note not found"});
        res.status(200).json(note);

    } catch (error) {

        console.log("Note not found");
        res.status(500).json({message:"Unable to fetch note"})
    }
}

async function createNote(req, res){
    try{
        const { title,content } = req.body;
        const newNote = new Notes({ title,content });

        await newNote.save();
        res.status(201).json({message: "Note created successfully"});
    }
    catch(error)
    {
        console.error("Unable to create note");
        res.status(501).json({message: "Could not create note"});
    }
};

async function updateNote(req, res) {
    try {
        const { title, content } = req.body;

        const updatedNote = await Notes.findByIdAndUpdate(
            req.params.id,                      // which note to update
            { title, content },                 // what to update
            { new: true, runValidators: true }  // options: return updated note + validate
        );

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });
    } catch (error) {
        console.error("Error in the update controller", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

async function deleteNote(req, res){
    try {
        const delNote = await Notes.findByIdAndDelete(req.params.id);
        if(!delNote) return res.status(404).json({message: "Note not found"});

        res.status(201).json({message: "Node deletion was indeed successful"});
    } 
    catch (error) {
        console.error("Node deletion was unseccessful");
        res.status(501).json({me})
    }
};

// Export all functions as properties of a single object
module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};