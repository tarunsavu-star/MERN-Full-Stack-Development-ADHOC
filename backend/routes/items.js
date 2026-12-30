const express = require("express");
const Item = require("../models/Item");
const router = express.Router();
router.get("/", async (req, res) => res.json(await Item.find().sort({ createdAt: -1 })));
router.post("/", async (req, res) => {
  const item = await Item.create({ name: req.body.name, description: req.body.description });
  res.status(201).json(item);
});
router.delete("/:id", async (req, res) => { await Item.findByIdAndDelete(req.params.id); res.json({ message: "Deleted" }); });
module.exports = router;
