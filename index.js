import express from "express";
import dotenv from "dotenv";
import errorHandler from "./src/middlewares/errorHandler.js";
import connectDB from "./src/config/db.js";
import authRouter from "./src/routes/authRoutes.js";
import infoRouter from "./src/routes/infoRoutes.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Applicatiojn is running...");
});
app.use("/api/auth", authRouter);
app.use("/api/info", infoRouter);


app.use(errorHandler)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});

