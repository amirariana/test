const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

/**
 * ======================
 *       ROUTES
 * ======================
 */

// GET all categories
router.get("/", async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: "asc" },
    });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error loading categories" });
  }
});

// GET category by id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category)
      return res.status(404).json({ message: "Category not found" });

    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error loading category" });
  }
});

// CREATE category
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const newCategory = await prisma.category.create({
      data: { name },
    });

    res.status(201).json(newCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating category" });
  }
});

// UPDATE category
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;
    const id = Number(req.params.id);

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const updated = await prisma.category.update({
      where: { id },
      data: { name },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ message: "Category not found" });
    res.status(500).json({ message: "Error updating category" });
  }
});

// DELETE category
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.category.delete({
      where: { id },
    });

    res.json({ message: "Category deleted" });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025")
      return res.status(404).json({ message: "Category not found" });
    res.status(500).json({ message: "Error deleting category" });
  }
});

module.exports = router;
