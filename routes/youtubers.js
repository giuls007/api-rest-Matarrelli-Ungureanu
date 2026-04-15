const express = require("express");
const router = express.Router();
let { youtubers } = require("../data/db");

// GET - Recupera tutti gli youtubers
router.get("/", (req, res) => {
  res.json(youtubers);
});

// GET - Recupera per ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const youtuber = youtubers.find(p => p.id === id);
  if (!youtuber) return res.status(404).json({ message: "Youtuber non trovato" });
  res.json(youtuber);
});

// POST - Aggiungi un nuovo youtuber
router.post("/", (req, res) => {
  const { name, work, followers } = req.body;
  
  const newYoutuber = {
    id: youtubers.length > 0 ? Math.max(...youtubers.map(y => y.id)) + 1 : 1,
    name: name || "Sconosciuto",
    work: work || "youtuber",
    followers: followers || 0
  };

  youtubers.push(newYoutuber);
  res.status(201).json(newYoutuber);
});

// PUT - Modifica dati
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = youtubers.findIndex(p => p.id === id);

  if (index !== -1) {
    youtubers[index] = { ...youtubers[index], ...req.body, id };
    res.json(youtubers[index]);
  } else {
    res.status(404).json({ message: "Youtuber non trovato" });
  }
});

// DELETE - Rimuovi youtuber
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = youtubers.findIndex(p => p.id === id);

  if (index !== -1) {
    const deleted = youtubers.splice(index, 1);
    res.json({ message: "Youtuber rimosso", youtuber: deleted[0] });
  } else {
    res.status(404).json({ message: "Youtuber non trovato" });
  }
});

module.exports = router;