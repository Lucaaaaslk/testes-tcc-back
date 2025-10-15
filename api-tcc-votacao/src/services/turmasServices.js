import prisma from "../models/prisma-client.js";

// Criar turma
export const createTurma = async (id_serie, nome_turma) => {
  return await prisma.turmas.create({
    data: { id_serie, nome_turma },
  });
};

// Listar todas as turmas
export const getTurmas = async () => {
  return await prisma.turmas.findMany({
    include: { series: true, projetos: true },
  });
};

// Buscar turma por ID
export const getTurmaById = async (id) => {
  return await prisma.turmas.findUnique({
    where: { id_turma: id },
    include: {
      series: true,
      projetos: {
        include: {
          _count: {
            select: { votos: true }
          }
        }
      }
    }
  });
};



// Atualizar turma
export const updateTurma = async (id, nome_turma) => {
  return await prisma.turmas.update({
    where: { id_turma: id },
    data: { nome_turma },
  });
};

// Deletar turma
export const deleteTurma = async (id) => {
  return await prisma.turmas.delete({
    where: { id_turma: id },
  });
};
