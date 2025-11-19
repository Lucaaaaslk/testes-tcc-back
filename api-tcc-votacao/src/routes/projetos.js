import express from "express";
import {
  createProjeto,
  getProjetos,
  getProjetoById,
  updateProjeto,
  deleteProjeto,
  getProjetosBySerie,
  getProjetosByTurma
} from "../services/projetosServices.js";

const router = express.Router();

// Criar novo projeto
router.post("/", async (req, res) => {
  const { id_turma, nome_projeto } = req.body;
  const projeto = await createProjeto(id_turma, nome_projeto);
  res.json(projeto);
});

// Listar todos os projetos
router.get("/", async (req, res) => {
  const projetos = await getProjetos();
  res.json(projetos);
});

// ✅ Buscar projetos por série (todas as turmas do mesmo ano)
router.get("/serie/:id_serie", async (req, res) => {
  const id_serie = parseInt(req.params.id_serie);
  const projetos = await getProjetosBySerie(id_serie);
  res.json(projetos);
});

// Buscar projetos por turma específica
router.get("/turma/:id_turma", async (req, res) => {
  const projetos = await getProjetosByTurma(parseInt(req.params.id_turma));
  res.json(projetos);
});

// Buscar projeto por ID
router.get("/projeto/:id", async (req, res) => {
  const projeto = await getProjetoById(parseInt(req.params.id));
  res.json(projeto);
});

// Atualizar projeto
router.put("/:id", async (req, res) => {
  const { nome_projeto } = req.body;
  const projeto = await updateProjeto(parseInt(req.params.id), nome_projeto);
  res.json(projeto);
});

// Deletar projeto
router.delete("/:id", async (req, res) => {
  const projeto = await deleteProjeto(parseInt(req.params.id));
  res.json({ deleted: true });
});

export default router;
