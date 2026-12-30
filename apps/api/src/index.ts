import express from "express";
import authRoutes from "./routes/auth.routes.js";
import reparateursRoutes from "./routes/reparateur.routes.js";
import adminRoutes from "./routes/admins.routes.js";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", reparateursRoutes);
app.use("/api/admin", adminRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`API RepairLoop écoute sur http://localhost:${port}`);
});
