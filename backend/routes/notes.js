const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

let notes = [];

// CREATE
router.post("/", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title & content required" });
  }

  const newNote = {
    id: uuidv4(),
    title,
    content,
    isPinned: false,
    createdAt: new Date()
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// READ
router.get("/", (req, res) => {
  res.json(notes);
});

// DELETE
router.delete("/:id", (req, res) => {
  const exists = notes.find(n => n.id === req.params.id);
  if (!exists) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes = notes.filter(note => note.id !== req.params.id);
  res.json({ message: "Deleted successfully" });
});

// PIN / UNPIN
router.patch("/:id", (req, res) => {
  const note = notes.find(n => n.id === req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  note.isPinned = !note.isPinned;
  res.json(note);
});

module.exports = router;