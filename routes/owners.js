const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

// ----------------------------------------
// GET ALL OWNERS
// ----------------------------------------
router.get("/", async (req, res) => {
  try {
    const owners = await prisma.owner.findMany({
      orderBy: { id: "asc" },
    });

    res.json({
      success: true,
      data: owners,
    });
  } catch (error) {
    console.error("Error fetching owners:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch owners.",
    });
  }
});

// create new owner
router.post("/", async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "name is required" });
  }

  try {
    const newOwner = await prisma.owner.create({
      data: { name },
    });
    res.status(201).json(newOwner);
  } catch (error) {
    console.error("Error creating owner:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create owner.",
    });
  }
});

module.exports = router;
