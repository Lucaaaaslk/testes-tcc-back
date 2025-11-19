import prisma from "../models/prisma-client.js";

// Criar projeto
export const createProjeto = async (id_turma, nome_projeto) => {
  return await prisma.projetos.create({
    data: { id_turma, nome_projeto },
  });
};

// Listar todos os projetos
export const getProjetos = async () => {
  return await prisma.projetos.findMany({
    include: { turma: true, votos: true },
  });
};

// Buscar projeto por ID
export const getProjetoById = async (id) => {
  return await prisma.projetos.findUnique({
    where: { id_projeto: id },
    include: { turma: true, votos: true },
  });
};

// Buscar projetos por turma
export const getProjetosByTurma = async (id_turma) => {
  return await prisma.projetos.findMany({
    where: { id_turma },
    include: { turma: true, votos: true },
  });
};

//  Buscar projetos por série (todas as turmas dessa série)
export const getProjetosBySerie = async (id_serie) => {
  const projetos = await prisma.projetos.findMany({
    where: {
      turma: {
        id_serie: id_serie, // pega todas as turmas com esse id_serie
      },
    },
    include: {
      turma: true,
      votos: true,
    },
    orderBy: {
      id_projeto: "asc",
    },
  });

  console.log("Projetos encontrados:", projetos.length);
  return projetos;
};

// Atualizar projeto
export const updateProjeto = async (id, nome_projeto) => {
  return await prisma.projetos.update({
    where: { id_projeto: id },
    data: { nome_projeto },
  });
};

// Deletar projeto
export const deleteProjeto = async (id) => {
  return await prisma.projetos.delete({
    where: { id_projeto: id },
  });
};

