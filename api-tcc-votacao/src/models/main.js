import prisma from "./prisma-client.js";

async function main() {
  // Definindo as séries
  const series = ["1°", "2°", "3°"];

  // Criando ou garantindo que as séries existam
  const seriesMap = {};
  // Dados das turmas e projetos
  const turmas = {
    "1°": {
      "1°A": [
        "sangue do diabo", "holograma", "chuva ácida", "labirinto elétrico",
        "robô hidráulico", "ponte de macarrão", "tabuleiro elétrico", "camaleão",
      ],
      "1°B": [
        "Gênio da garrafa", "Protozoário de água doce", "Sistema cardio circulatório",
        "Ponte de macarrão", "Pasta de elefante", "Mini gerador eólico",
        "Jogos de raciocino lógico",
      ],
      "1°C": [
        "Reação de combustão", "Poço infinito", "Jogo tetris", "Bactérias no meio ambiente",
        "Observação no microscópio", "Espectro azul de cobre", "Reação exotérmico",
        "Alumínio que reflete a luz do cobre", "Cama de prego", "Lâmpada de lava",
      ],
      "1°D": ["sala temática - 5 sentidos"],
      "1°E": [
        "copo de pitagoras", "torre de hanoi", "água de fogo", "célula do sangue",
        "violeta desaparece", "observação microscópica",
      ],
      "1°F": [
        "Pressão atmosférica", "Mesa de gravidade", "Cometa com gelo seco",
        "holograma dos planetas", "Maquete do sistema solar giratória",
        "Constelação interativa (Órion e Cruzeiro do Sul)",
      ],
    },
    "2°": {
      "2°A": [
        "Fogo invisível", "Fogo dançante", "Trem magnético", "Escova robô",
        "Bazuca de carbeto de cálcio", "Robô que desenha", "Sistema cardiovascular",
        "Simulação teoria do Big Bang",
      ],
      "2°B": [
        "Líquido do mal", "Robô aranha de palito", "Extração do DNA - Saliva humana",
        "Eletroímã", "Vacina e imunidade",
      ],
      "2°C": ["Roleta matemática", "Relógio de ouro", "Observação microscópio"],
      "2°DS": [
        "Eletrólitos", "Carrinho de arduíno", "Acelerador de projetos e turbina eólica",
        "Fonte de água infinita", "Avaliando os malefícios do cigarro",
      ],
      "2°ENF": ["Sala imersiva"],
      "2°FAR": [
        "Tangram", "Bolha de gelo seco", "Nitrogênio de pobre", "Tornado de fogo",
        "Pendolo", "Combustão da celulose", "Lodopovidona 10% e oxirredução",
      ],
      "2°ADM": [
        "Furacão de gelo seco", "Cupcake químico", "Escola acessível e sustentável maquete",
        "Bombina de tesla", "Gênio da garrafa", "Sólidos de Platão", "Gênio da garrafa",
      ],
    },
    "3°": {
      "3°A": ["Tsunami", "Vulcão", "Abalo sísmico", "Sismógrafo"],
      "3°B": [
        "tornado", "bomba nuclear", "bazuca de plasma", "câmara obscura",
        "serpente de faraó", "cuspir fogo", "lançador de teia",
      ],
      "3°DS": [
        "Pilha humana", "Guindaste com arduíno", "Relógio de iodo",
        "Torre de blocos com arduíno", "Medidor de temperatura com arduíno",
      ],
      "3°FAR1": [
        "Chama Fria", "Aurora boreal de Bohr", "Gel de Carbopol",
        "Coleta de impressão digital", "Conservação do momento angular - cadeira giratória",
        "Bazuca de batata", "Tornado luminosos",
      ],
      "3°FAR2": [
        "Creme movido a água", "Cosméticos Processo do Creme,Perfume e Sabonete em Barra",
        "Gerador de energia heolica", "Cultura de células",
      ],
      "3°ADM": [
        "Foguete com ar comprimido", "Tornado de aurorea boreal", "Bobina de tesla",
        "Bomba de cO2", "Piano de banana",
      ],
    },
  };

for (const nome of series) {
    const serie = await prisma.series.upsert({
      where: { nome_serie: nome },
      update: {},
      create: { nome_serie: nome },
    });
    seriesMap[nome] = serie.id_serie;
  }

  for (const serieNome of Object.keys(turmas)) {
    for (const [turmaNome, projetos] of Object.entries(turmas[serieNome])) {
      const turma = await prisma.turmas.upsert({
        where: {
          id_serie_nome_turma: {
            id_serie: seriesMap[serieNome],
            nome_turma: turmaNome,
          },
        },
        update: {},
        create: {
          id_serie: seriesMap[serieNome],
          nome_turma: turmaNome,
        },
      });

      for (const projetoNome of projetos) {
        await prisma.projetos.upsert({
          where: {
            id_turma_nome_projeto: {
              id_turma: turma.id_turma,
              nome_projeto: projetoNome,
            },
          },
          update: {},
          create: {
            id_turma: turma.id_turma,
            nome_projeto: projetoNome,
          },
        });
      }
    }
  }

  console.log("✅ Dados inseridos com sucesso!");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
