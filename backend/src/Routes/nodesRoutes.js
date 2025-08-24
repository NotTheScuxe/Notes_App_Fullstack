const express = require('express');
const {getAllNotes, getNoteById, createNote, updateNote, deleteNote} = require('../controllers/controllers.js')

const router = express.Router();

router.get('/', getAllNotes);
router.post('/', createNote);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;