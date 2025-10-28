import dotenv from "dotenv";
dotenv.config();
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, Project, Task } from "../models/userModel.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET_KEY;

router.post("/userregister", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword });

    res
      .status(201)
      .json({ success: true, data: { email: user.email, _id: user._id } });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/userlogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email }, JWT_SECRET, {
      expiresIn: "2h",
    });

    res.cookie("userToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 2 * 60 * 60 * 1000,
    });

    res.status(200).json({ success: true, message: "Login successful", token });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("userToken");
  res.status(200).json({ success: true, message: "Logged out successfully" });
});

router.post("/addproject", async (req, res) => {
  try {
    const { userId, title, description, status } = req.body;

    if (!userId || !title || !description)
      return res.status(400).json({ message: "All fields are required" });

    const newProject = await Project.create({
      userId,
      title,
      description,
      status: status || "active",
    });

    res
      .status(201)
      .json({ message: "Project added successfully", project: newProject });
  } catch (err) {
    console.error("Add Project Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/projects/:userId", async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

router.get("/project/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Error fetching project" });
  }
});

router.put("/project/:id", async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ message: "Project not found" });
    res
      .status(200)
      .json({ message: "Project updated successfully", project: updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating project" });
  }
});

router.delete("/project/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting project" });
  }
});

router.post("/addtask", async (req, res) => {
  try {
    const { projectId, title, description, status, dueDate } = req.body;

    const task = new Task({
      projectId,
      title,
      description,
      status,
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    await task.save();
    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    res.status(500).json({ message: "Error creating task", error });
  }
});

router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (err) {
    console.error("Fetch All Tasks Error:", err);
    res.status(500).json({ message: "Error fetching all tasks" });
  }
});

router.get("/task/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error fetching task" });
  }
});

router.put("/task/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedTask)
      return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task updated successfully", updatedTask });
  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
});

router.delete("/task/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task" });
  }
});

export default router;
