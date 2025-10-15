import express from "express";
import cors from "cors";

import projetosRoutes from "./src/routes/projetos.js";
import seriesRoutes from "./src/routes/series.js";
import turmasRoutes from "./src/routes/turmas.js";
import votosRoutes from "./src/routes/votos.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API funcionando! Acesse /api/ para ver os recursos.");
});
// Rotas
app.use("/api/projetos", projetosRoutes);
app.use("/api/series", seriesRoutes);
app.use("/api/turmas", turmasRoutes);
app.use("/api/votos", votosRoutes);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
