import express from "express";
import {
  createTurma,
  getTurmas,
  getTurmaById,
  updateTurma,
  deleteTurma
} from "../services/turmasServices.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { id_serie, nome_turma } = req.body;
  const turma = await createTurma(id_serie, nome_turma);
  res.json(turma);
});

router.get("/", async (req, res) => {
  const turmas = await getTurmas();
  res.json(turmas);
});

router.get("/:id", async (req, res) => {
  const turma = await getTurmaById(parseInt(req.params.id));
  res.json(turma);
});

router.put("/:id", async (req, res) => {
  const { nome_turma } = req.body;
  const turma = await updateTurma(parseInt(req.params.id), nome_turma);
  res.json(turma);
});

router.delete("/:id", async (req, res) => {
  await deleteTurma(parseInt(req.params.id));
  res.json({ deleted: true });
});

export default router;
