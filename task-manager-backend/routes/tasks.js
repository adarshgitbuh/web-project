const express = require("express");
const { body, validationResult } = require("express-validator");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE TASK
router.post("/", auth, [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ msg: errors.array()[0].msg });
    }

    const { title, description } = req.body;

    const newTask = new Task({
      title,
      description: description || "",
      user: req.user,
    });

    await newTask.save();
    res.json(newTask);

  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET ALL TASKS of logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE TASK
router.put("/:id", auth, [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("description").optional().trim(),
  body("status").optional().isIn(["Pending", "Completed"]).withMessage("Invalid status")
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ msg: errors.array()[0].msg });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(updatedTask);

  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// DELETE TASK
router.delete("/:id", auth, async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user
    });

    if (!deletedTask) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted" });

  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;