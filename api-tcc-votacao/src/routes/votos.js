import express from "express";
import {
  createVoto,
  getVotos,
  getVotoById,
  deleteVoto
} from "../services/votosService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const id = req.body.id_projeto; // pega o campo correto enviado pelo front
    const voto = await createVoto(id);
    res.json(voto);
  } catch (err) {
    console.error("Erro ao criar voto:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const votos = await getVotos();
    res.json(votos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const voto = await getVotoById(parseInt(req.params.id));
    res.json(voto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await deleteVoto(parseInt(req.params.id));
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
