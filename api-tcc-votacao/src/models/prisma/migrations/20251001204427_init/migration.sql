-- CreateTable
CREATE TABLE "Series" (
    "id_serie" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome_serie" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Turmas" (
    "id_turma" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "id_serie" INTEGER NOT NULL,
    "nome_turma" TEXT NOT NULL,
    CONSTRAINT "Turmas_id_serie_fkey" FOREIGN KEY ("id_serie") REFERENCES "Series" ("id_serie") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Projetos" (
    "id_projeto" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "id_turma" INTEGER NOT NULL,
    "nome_projeto" TEXT NOT NULL,
    CONSTRAINT "Projetos_id_turma_fkey" FOREIGN KEY ("id_turma") REFERENCES "Turmas" ("id_turma") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Votos" (
    "id_voto" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "id_projeto" INTEGER NOT NULL,
    CONSTRAINT "Votos_id_projeto_fkey" FOREIGN KEY ("id_projeto") REFERENCES "Projetos" ("id_projeto") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Series_nome_serie_key" ON "Series"("nome_serie");

-- CreateIndex
CREATE UNIQUE INDEX "Turmas_id_serie_nome_turma_key" ON "Turmas"("id_serie", "nome_turma");

-- CreateIndex
CREATE UNIQUE INDEX "Projetos_id_turma_nome_projeto_key" ON "Projetos"("id_turma", "nome_projeto");
