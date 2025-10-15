import prisma from "../models/prisma-client.js";

// Criar voto
export const createVoto = async (id_projeto) => {
  return await prisma.votos.create({
    data: { id_projeto },
  });
};

// Listar todos os votos
export const getVotos = async () => {
  return await prisma.votos.findMany({
    include: { projeto: true },
  });
};

// Buscar voto por ID
export const getVotoById = async (id) => {
  return await prisma.votos.findUnique({
    where: { id_voto: id },
    include: { projeto: true },
  });
};

// Deletar voto
export const deleteVoto = async (id) => {
  return await prisma.votos.delete({
    where: { id_voto: id },
  });
};
