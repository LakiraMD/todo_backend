import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.route";
import userRoutes from "./routes/user.route";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok", time: new Date() }));

app.use("/users", userRoutes);
app.use("/todos", todoRoutes);

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
