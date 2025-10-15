import prisma from "../models/prisma-client.js";

// Criar série
export const createSerie = async (nome_serie) => {
  return await prisma.series.create({
    data: { nome_serie },
  });
};

// Listar todas as séries
export const getSeries = async () => {
  return await prisma.series.findMany({
    include: { turmas: true },
  });
};

// Buscar série por ID
export const getSerieById = async (id) => {
  return await prisma.series.findUnique({
    where: { id_serie: id },
    include: { turmas: true },
  });
};

// Atualizar série
export const updateSerie = async (id, nome_serie) => {
  return await prisma.series.update({
    where: { id_serie: id },
    data: { nome_serie },
  });
};

// Deletar série
export const deleteSerie = async (id) => {
  return await prisma.series.delete({
    where: { id_serie: id },
  });
};
