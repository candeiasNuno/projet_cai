import express from "express";
import authRoutes from "./routes/auth.routes.js";
import reparateursRoutes from "./routes/reparateur.routes.js";
import adminRoutes from "./routes/admins.routes.js";
import demandesRoutes from "./routes/demandes.routes.js";
import qaRoutes from "./routes/qa.routes.js";
import devisRoutes from "./routes/devis.routes.js";
import cors from "cors";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", reparateursRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/demandes", demandesRoutes);
app.use("/api/demandes/:id/questions", qaRoutes);
app.use("/api/demandes/:id/devis", devisRoutes);


app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`API RepairLoop écoute sur http://localhost:${port}`);
});
