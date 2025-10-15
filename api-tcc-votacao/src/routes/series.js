import express from "express";
import {
  createSerie,
  getSeries,
  getSerieById,
  updateSerie,
  deleteSerie
} from "../services/seriesService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { nome_serie } = req.body;
  const serie = await createSerie(nome_serie);
  res.json(serie);
});

router.get("/", async (req, res) => {
  const series = await getSeries();
  res.json(series);
});

router.get("/:id", async (req, res) => {
  const serie = await getSerieById(parseInt(req.params.id));
  res.json(serie);
});

router.put("/:id", async (req, res) => {
  const { nome_serie } = req.body;
  const serie = await updateSerie(parseInt(req.params.id), nome_serie);
  res.json(serie);
});

router.delete("/:id", async (req, res) => {
  await deleteSerie(parseInt(req.params.id));
  res.json({ deleted: true });
});

export default router;
