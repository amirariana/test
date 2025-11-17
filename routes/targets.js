const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

// Get all targets
router.get("/", async (req, res) => {
  try {
    const targets = await prisma.target.findMany({ orderBy: { id: "desc" } });
    res.json(targets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching targets" });
  }
});

// Get one target
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const target = await prisma.target.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ message: "Target not found" });
    res.json(target);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching target" });
  }
});

// Create new target
router.post("/", async (req, res) => {
  const { title, description, deadline, owner, quarter, progress, categoryId } =
    req.body;

  if (!title || !deadline || !owner || !quarter) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const newTarget = await prisma.target.create({
      data: {
        title,
        description,
        progress,
        deadline: new Date(deadline),
        owner,
        quarter,
        categoryId,
      },
    });

    res.status(201).json(newTarget);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating target" });
  }
});

// Update existing target
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, description, deadline, owner, quarter, progress, categoryId } =
    req.body;

  try {
    const updatedTarget = await prisma.target.update({
      where: { id },
      data: {
        title,
        progress,
        categoryId,
        description,
        ...(deadline ? { deadline: new Date(deadline) } : {}),
        owner,
        quarter,
      },
    });

    res.json(updatedTarget);
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ message: "Target not found" });
    res.status(500).json({ message: "Error updating target" });
  }
});

// Delete target
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    await prisma.target.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ message: "Target not found" });
    res.status(500).json({ message: "Error deleting target" });
  }
});

module.exports = router;
