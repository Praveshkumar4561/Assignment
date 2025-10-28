import dotenv from "dotenv";
dotenv.config();
import express from "express";
import router from "./routes/router.js";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
connectDB();

app.use("/api", router);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
