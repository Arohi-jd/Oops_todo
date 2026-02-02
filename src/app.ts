import express from "express";
import cors from "cors";
import studentRouter from "./routes/studentRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/students", studentRouter);

app.get("/", (req, res) => res.send({ ok: true, message: "Student API" }));

export default app;
