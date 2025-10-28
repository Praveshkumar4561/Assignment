import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User, Project, Task } from "./models/userModel.js";
import connectDB from "./config/db.js";

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await Task.deleteMany();
    await Project.deleteMany();
    await User.deleteMany();

    const hashedPassword = await bcrypt.hash("Test@123", 10);
    const user = await User.create({
      email: "test@example.com",
      password: hashedPassword,
      name: "Test User",
    });

    const projects = await Project.insertMany([
      {
        title: "Ecommerce Website",
        description: "Online store app",
        userId: user._id,
      },
      {
        title: "Portfolio Site",
        description: "Personal portfolio",
        userId: user._id,
      },
    ]);

    const tasks = [];
    for (const project of projects) {
      tasks.push(
        {
          title: "Design UI",
          description: "Create layout",
          status: "todo",
          projectId: project._id,
        },
        {
          title: "Setup Backend",
          description: "Connect DB",
          status: "in-progress",
          projectId: project._id,
        },
        {
          title: "Testing",
          description: "Final QA",
          status: "done",
          projectId: project._id,
        }
      );
    }

    await Task.insertMany(tasks);

    console.log("Database seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
