import express from "express";
import {
  createProjeto,
  getProjetos,
  getProjetoById,
  updateProjeto,
  deleteProjeto,
  getProjetosBySerie
} from "../services/projetosServices.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { id_turma, nome_projeto } = req.body;
  const projeto = await createProjeto(id_turma, nome_projeto);
  res.json(projeto);
});

router.get("/", async (req, res) => {
  const projetos = await getProjetos();
  res.json(projetos);
});

router.get("/:id", async (req, res) => {
  const projeto = await getProjetoById(parseInt(req.params.id));
  res.json(projeto);
});

router.get("/:id_serie", async (req, res) => {
  const id_serie = parseInt(req.params.id_serie)
  const projeto = await getProjetosBySerie(id_serie);
  res.json(projeto);
});

// router.get("/turma/:id_turma", async (req, res) => {
//   const projetos = await getProjetosByTurma(parseInt(req.params.id_turma));
//   res.json(projetos);
// });

router.put("/:id", async (req, res) => {
  const { nome_projeto } = req.body;
  const projeto = await updateProjeto(parseInt(req.params.id), nome_projeto);
  res.json(projeto);
});

router.delete("/:id", async (req, res) => {
  const projeto = await deleteProjeto(parseInt(req.params.id));
  res.json({ deleted: true });
});

export default router;
