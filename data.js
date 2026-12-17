// VERALICE EM SÃO PAULO — Zine Interativo de Verão
// Todos os 12 rolês, links oficiais, mapas e guia de metrô baseados no zine original.

window.ZINE_DATA = window.ZINE_DATA || {};
window.ZINE_DATA.SUPABASE = {
  url: "https://zthngvbxpxctopghrsxv.supabase.co",
  key: "sb_publishable_m3AS9q8sVQhfEEGt1o62uA_uN2XzQ5O",
  table: "ideias_roles"
};
window.ZINE_DATA.ROLES = [
  {
    id: 1,
    slug: "role-01",
    number: "01",
    shortName: "Feira do Bom Retiro",
    nextLabel: "Villa-Lobos",
    dateShort: "02/01 • SÁB (DIA)",
    dateBadge: "ROLÊ 01 • SÁBADO, 02/01 (DIA)",
    footerLabel: "Fim de Semana de Abertura",
    highlightTag: "ENTRADA GRÁTIS",
    bgTheme: "pink-dots",
    cardColor: "#ffdbe9",
    period: "dia",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "K-pop, corndog e tteokbokki • Jabaquara",
    titleParts: [
      { text: "FEIRA DO", bg: "#ffffff", color: "#1c2434", rotate: -1 },
      { text: "BOM RETIRO", bg: "#ffe066", color: "#1c2434", rotate: 1.2 },
      { text: "K-POP & STREET FOOD", bg: "#1c2434", color: "#ffe066", rotate: -0.6 }
    ],
    tapeColor: "#8de4c4",
    paragraphs: [
      "Abertura da viagem no clima certo: a feira reúne barracas de <strong>tteokbokki, hot dog coreano (corndog), kimbap</strong>, doces asiáticos, itens fan-made de K-pop (photocards e bottons) e apresentações de dance cover."
    ],
    hours: "<strong>Horário:</strong> Sábados, das 10h às 17h (entrada gratuita — você só paga o que comer).",
    links: [
      {
        label: "Instagram Oficial da Feira",
        url: "https://www.instagram.com/feiradobomretiro/",
        style: "pink"
      },
      {
        label: "Guia Bom Retiro (Cidade de SP)",
        url: "https://www.cidadedesaopaulo.com/atrativos/bom-retiro/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Feira do Bom Retiro",
        query: "Feira do Bom Retiro Rua Cônego Martins São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (SEM BALDEAÇÃO!)",
    ticketHtml:
      'Saída pelo <span class="line-azul">Metrô Jabaquara (Linha 1-Azul)</span> → desça direto na estação <strong>Tiradentes</strong> ou <strong>Luz</strong>.',
    postIts: [
      {
        title: "★ DICA DE OURO",
        text: "Depois da feira, caminhem pelas ruas <strong>Prates</strong> e <strong>José Paulino</strong> para entrar nos mercadinhos coreanos e comprar lámen diferente e salgadinhos baratos!",
        bg: "#fff08a",
        rotate: 1.2
      }
    ],
    polaroid: {
      src: "assets/polaroid-bom-retiro.jpg",
      caption: "Modo Seul em SP ativado!",
      alt: "Ilustração estilo zine da Veralice com fones rosa, câmera e comida coreana no Bom Retiro"
    }
  },
  {
    id: 2,
    slug: "role-02",
    number: "02",
    shortName: "Parque Villa-Lobos + BVL",
    nextLabel: "CCSP",
    dateShort: "03/01 • DOM (DIA)",
    dateBadge: "ROLÊ 02 • DOMINGO, 03/01 (DIA)",
    footerLabel: "Fim de Semana de Abertura",
    highlightTag: "100% GRATUITO",
    bgTheme: "mint-grid",
    cardColor: "#d6f8e2",
    period: "dia",
    stations: ["jurubatuba"],
    stationSummary: "Jurubatuba",
    tracklistSubtitle: "Piquenique e HQs no ar • Jurubatuba",
    titleParts: [
      { text: "PARQUE", bg: "#2eb872", color: "#ffffff", rotate: -1 },
      { text: "VILLA-LOBOS", bg: "#ffffff", color: "#1c2434", rotate: 0.8 },
      { text: "+ BIBLIOTECA BVL", bg: "#ffe066", color: "#1c2434", rotate: -0.7 }
    ],
    tapeColor: "#ffe066",
    paragraphs: [
      "O passeio ao ar livre mais prático saindo de casa: gramados enormes, bosque sombreado e clima super tranquilo para estender a canga e fazer piquenique.",
      "<strong>Refúgio no ar-condicionado:</strong> dentro do próprio parque fica a <strong>Biblioteca Parque Villa-Lobos (BVL)</strong>, com acervo incrível de HQs, livros de cinema, cultura pop e poltronas confortáveis."
    ],
    hours: "<strong>Horários:</strong> Parque das 5h30 às 19h • Biblioteca das 9h30 às 18h30.",
    links: [
      {
        label: "Site do Parque",
        url: "https://parquevillalobos.com.br/",
        style: "pink"
      },
      {
        label: "Biblioteca Parque Villa-Lobos",
        url: "https://bvl.org.br/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Parque Villa-Lobos & BVL",
        query: "Biblioteca Parque Villa-Lobos São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE TREM (DIRETO!)",
    ticketHtml:
      'Saída pela <span class="line-esmeralda">Estação Jurubatuba (Linha 9-Esmeralda)</span> → desça direto em <strong>Villa-Lobos–Jaguaré</strong>.',
    postIts: [
      {
        title: "★ KIT PIQUENIQUE",
        text: "Levem canga, água gelada, frutas e uns lanches de mercado para passar o domingo inteiro sem gastar um centavo dentro do parque.",
        bg: "#ffcce0",
        rotate: -1.1
      }
    ],
    polaroid: {
      src: "assets/polaroid-villa-lobos.jpg",
      caption: "Domingo de sol & HQs",
      alt: "Ilustração estilo zine de piquenique no parque lendo HQ"
    }
  },
  {
    id: 3,
    slug: "role-03",
    number: "03",
    shortName: "CCSP (Vergueiro)",
    nextLabel: "Museu do Ipiranga",
    dateShort: "05/01 • TER (NOITE)",
    dateBadge: "ROLÊ 03 • TERÇA, 05/01 (FIM DE TARDE / NOITE)",
    footerLabel: "Semana 1",
    highlightTag: "GRÁTIS / CINE POPULAR",
    bgTheme: "lavender-grid",
    cardColor: "#eedcff",
    period: "noite",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "Dance cover de K-pop + cine • Jabaquara",
    titleParts: [
      { text: "CENTRO CULTURAL", bg: "#7c63f2", color: "#ffffff", rotate: -0.9 },
      { text: "SÃO PAULO", bg: "#ffffff", color: "#1c2434", rotate: 0.7 },
      { text: "CCSP", bg: "#f45b93", color: "#ffffff", rotate: -1.2 }
    ],
    tapeColor: "#ffa8c8",
    paragraphs: [
      "Parada obrigatória na Zona Sul! Os corredores e vãos do CCSP são o ponto de encontro clássico de <strong>grupos de dance cover de K-pop</strong> ensaiando no fim da tarde e à noite.",
      "Além disso, tem a <strong>Gibiteca</strong>, exposições gratuitas, jardins suspensos e salas de cinema com sessões gratuitas ou a preços simbólicos."
    ],
    hours: "<strong>Horário:</strong> Terça a domingo, das 10h às 22h.",
    links: [
      {
        label: "Programação e Cinema do CCSP",
        url: "https://centrocultural.sp.gov.br/",
        style: "pink"
      }
    ],
    maps: [
      {
        label: "Centro Cultural São Paulo",
        query: "Centro Cultural São Paulo Rua Vergueiro 1000"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (DIRETO!)",
    ticketHtml:
      'Saída pelo <span class="line-azul">Metrô Jabaquara (Linha 1-Azul)</span> → desça direto na estação <strong>Vergueiro</strong> (colado no CCSP).',
    postIts: [
      {
        title: "★ DICA DE CINEMA",
        text: "Para sessões gratuitas de cinema no CCSP, os ingressos são retirados na bilheteria <strong>1 hora antes</strong> da sessão começar.",
        bg: "#bae3ff",
        rotate: -0.9
      },
      {
        title: "★ VIBE DO ROLÊ",
        text: "Arquitetura icônica, galera jovem, ensaios de K-pop ao vivo e pôr do sol visto do jardim suspenso.",
        bg: "#fff08a",
        rotate: 1.1
      }
    ],
    polaroid: null
  },
  {
    id: 4,
    slug: "role-04",
    number: "04",
    shortName: "Museu do Ipiranga",
    nextLabel: "Ibirapuera + MAC",
    dateShort: "06/01 • QUA (DIA)",
    dateBadge: "ROLÊ 04 • QUARTA, 06/01 (DIA DE SEMANA — DIA)",
    footerLabel: "Semana 1",
    highlightTag: "QUARTA GRATUITA!",
    bgTheme: "yellow-grid",
    cardColor: "#fef5b8",
    period: "dia",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "Quarta grátis + jardins • Jabaquara",
    titleParts: [
      { text: "MUSEU DO", bg: "#1c2434", color: "#ffe066", rotate: -0.7 },
      { text: "IPIRANGA", bg: "#ffe066", color: "#1c2434", rotate: 0.9 },
      { text: "+ PARQUE INDEPENDÊNCIA", bg: "#2eb872", color: "#ffffff", rotate: -0.8 }
    ],
    tapeColor: "#8ec5fc",
    paragraphs: [
      "Escolhemos a quarta-feira especialmente porque a entrada no <strong>Museu do Ipiranga é gratuita para todos!</strong> O prédio histórico totalmente restaurado está lindo e tem vista incrível da escadaria.",
      "Saindo do museu, estendam a tarde nos jardins inspirados em Versalhes do <strong>Parque Independência</strong>, com chafarizes e ótimo cenário para fotos."
    ],
    hours: "<strong>Horários:</strong> Museu das 10h às 17h (última entrada 16h) • Parque das 5h às 20h.",
    links: [
      {
        label: "Informações de Visitação",
        url: "https://museudoipiranga.org.br/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Museu do Ipiranga",
        query: "Museu do Ipiranga Parque da Independência São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (1 BALDEAÇÃO)",
    ticketHtml:
      '<span class="line-azul">Jabaquara</span> até Ana Rosa → <span class="line-verde">Linha 2-Verde</span> até <strong>Alto do Ipiranga</strong> ou <strong>Sacomã</strong>.',
    postIts: [
      {
        title: "★ COMO PEGAR O INGRESSO",
        text: "Às quartas-feiras, os ingressos gratuitos são retirados <strong>direto na bilheteria no dia</strong> (distribuição a cada 15 min a partir das 10h). Vale chegar cedinho!",
        bg: "#ffcce0",
        rotate: -0.8
      },
      {
        title: "★ EXPOSIÇÃO EXTRA",
        text: "Aproveitem para ver a mostra temporária sobre a história do bairro da Liberdade que está em cartaz no museu.",
        bg: "#c1f4d6",
        rotate: 1.0
      }
    ],
    polaroid: null
  },
  {
    id: 5,
    slug: "role-05",
    number: "05",
    shortName: "Ibirapuera + MAC USP",
    nextLabel: "Paulista Asiática",
    dateShort: "08/01 • SEX (NOITE)",
    dateBadge: "ROLÊ 05 • SEXTA, 08/01 (FIM DE TARDE / NOITE)",
    footerLabel: "Semana 1",
    highlightTag: "100% GRATUITO",
    bgTheme: "peach-dots",
    cardColor: "#d6efff",
    period: "noite",
    stations: ["jabaquara", "jurubatuba", "lilas"],
    stationSummary: "Linha 5-Lilás",
    tracklistSubtitle: "Pôr do sol no mirante • Linha 5-Lilás",
    titleParts: [
      { text: "PARQUE IBIRAPUERA", bg: "#2eb872", color: "#ffffff", rotate: -0.8 },
      { text: "+ MAC USP", bg: "#f45b93", color: "#ffffff", rotate: 0.9 },
      { text: "PÔR DO SOL", bg: "#ffffff", color: "#1c2434", rotate: -0.6 }
    ],
    tapeColor: "#c4b5fd",
    paragraphs: [
      "Comecem pelo <strong>Parque Ibirapuera</strong> no fim da tarde (quando o sol já está mais fresco) para caminhar perto do lago e curtir a marquise.",
      "Depois, atravessem a passarela direto para o <strong>MAC USP (Museu de Arte Contemporânea)</strong>: exposições gratuitas e um <strong>terraço panorâmico no último andar</strong> com uma das melhores vistas do pôr do sol em São Paulo."
    ],
    hours: "<strong>Horários:</strong> Parque até 23h • MAC USP até 21h.",
    links: [
      {
        label: "Site do MAC USP",
        url: "https://www.mac.usp.br/",
        style: "pink"
      },
      {
        label: "Guia do Ibirapuera",
        url: "https://www.parquedoibirapuera.org/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "MAC USP (Mirante)",
        query: "MAC USP Avenida Pedro Álvares Cabral 1301 São Paulo"
      },
      {
        label: "Parque Ibirapuera",
        query: "Parque Ibirapuera São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (ESCOLHA SUA SAÍDA!)",
    ticketHtml:
      '<span class="line-azul">Jabaquara</span> (via Santa Cruz) ou <span class="line-esmeralda">Jurubatuba</span> (via Santo Amaro) → <span class="line-lilas">Linha 5-Lilás</span> até <strong>AACD-Servidor</strong>.',
    postIts: [
      {
        title: "★ HORA MÁGICA",
        text: "Subam ao terraço do MAC USP por volta das <strong>18h15</strong> para pegar o céu dourado de verão sobre o Parque Ibirapuera.",
        bg: "#fff08a",
        rotate: 1.1
      }
    ],
    polaroid: {
      src: "assets/polaroid-mirante.jpg",
      caption: "Foto obrigatória no mirante!",
      alt: "Ilustração estilo zine do pôr do sol visto do mirante do MAC USP"
    }
  },
  {
    id: 6,
    slug: "role-06",
    number: "06",
    shortName: "Paulista Asiática",
    nextLabel: "Cinemateca",
    dateShort: "10/01 • DOM (DIA)",
    dateBadge: "ROLÊ 06 • DOMINGO, 10/01 (DIA)",
    footerLabel: "Semana 1",
    highlightTag: "3 EM 1 GRÁTIS",
    bgTheme: "blue-grid",
    cardColor: "#d6efff",
    period: "dia",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "CCCB + Japan House + Sesc • Jabaquara",
    titleParts: [
      { text: "PAULISTA", bg: "#f45b93", color: "#ffffff", rotate: -1 },
      { text: "ASIÁTICA", bg: "#4f8df5", color: "#ffffff", rotate: 0.8 },
      { text: "ABERTA", bg: "#ffe066", color: "#1c2434", rotate: -0.7 }
    ],
    tapeColor: "#ffa8c8",
    paragraphs: [
      "No domingo a Paulista fecha para carros e vira palco de artistas de rua e grupos de K-pop! Tudo aqui fica colado um no outro:"
    ],
    bulletList: [
      "<strong>1. Centro Cultural Coreano (11h–17h):</strong> cultura coreana, biblioteca e mostra de K-pop.",
      "<strong>2. Japan House SP (10h–19h):</strong> design japonês contemporâneo (<em>Pictogramas e Cerâmica</em>).",
      "<strong>3. Sesc Av. Paulista (10h–18h30):</strong> almoço/café barato na comedoria e biblioteca no 15º andar."
    ],
    hours: "",
    links: [
      {
        label: "CC Coreano",
        url: "https://brazil.korean-culture.org/",
        style: "pink"
      },
      {
        label: "Japan House",
        url: "https://www.japanhousesp.com.br/",
        style: "blue"
      },
      {
        label: "Sesc Paulista",
        url: "https://www.sescsp.org.br/unidades/avenida-paulista/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Centro Cultural Coreano",
        query: "Centro Cultural Coreano no Brasil Avenida Paulista 460"
      },
      {
        label: "Japan House & Sesc Paulista",
        query: "Japan House São Paulo Avenida Paulista 52"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (SUPER RÁPIDO)",
    ticketHtml:
      '<span class="line-azul">Jabaquara</span> até Paraíso ou Ana Rosa → <span class="line-verde">Linha 2-Verde</span> até <strong>Brigadeiro</strong>.',
    postIts: [
      {
        title: "★ ALMOÇO BARATO",
        text: "A comedoria do Sesc Avenida Paulista salva o bolso na Paulista! <em>(Obs.: a plataforma externa do mirante está em reforma, mas a vista dos andares altos continua valendo.)</em>",
        bg: "#ffcce0",
        rotate: -0.8
      },
      {
        title: "★ CLIMA DE DOMINGO",
        text: "Bandas, brechós na calçada e muita gente dançando K-pop perto do MASP e da Brigadeiro.",
        bg: "#fff08a",
        rotate: 1.0
      }
    ],
    polaroid: null
  },
  {
    id: 7,
    slug: "role-07",
    number: "07",
    shortName: "Cinemateca Brasileira",
    nextLabel: "Liberdade + ASKA",
    dateShort: "12/01 • TER (NOITE)",
    dateBadge: "ROLÊ 07 • TERÇA, 12/01 (FIM DE TARDE / NOITE)",
    footerLabel: "Semana 2",
    highlightTag: "CINEMA GRATUITO",
    bgTheme: "stripes-warm",
    cardColor: "#eedcff",
    period: "noite",
    stations: ["jabaquara", "jurubatuba", "lilas"],
    stationSummary: "Linha 5",
    tracklistSubtitle: "Cinema grátis na Zona Sul • Linha 5",
    titleParts: [
      { text: "CINEMATECA", bg: "#1c2434", color: "#ffe066", rotate: -0.8 },
      { text: "BRASILEIRA", bg: "#f45b93", color: "#ffffff", rotate: 0.9 },
      { text: "VILA CLEMENTINO", bg: "#ffffff", color: "#1c2434", rotate: -0.6 }
    ],
    tapeColor: "#ffe066",
    paragraphs: [
      "Um verdadeiro achado na Zona Sul para quem ama cinema e quer fugir dos preços de shopping! A Cinemateca ocupa galpões históricos cercados por um jardim lindo.",
      "Quase toda semana rolam <strong>sessões gratuitas</strong> de clássicos, mostras temáticas e filmes nacionais no fim da tarde e início da noite."
    ],
    hours: "<strong>Horário:</strong> Espaço aberto das 8h às 18h + sessões noturnas conforme a agenda.",
    links: [
      {
        label: "Ver Programação da Semana",
        url: "https://cinemateca.org.br/",
        style: "pink"
      }
    ],
    maps: [
      {
        label: "Cinemateca Brasileira",
        query: "Cinemateca Brasileira Largo Senador Raul Cardoso 207 São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (OS DOIS ACESSOS FUNCIONAM!)",
    ticketHtml:
      '<span class="line-azul">Jabaquara</span> (via Santa Cruz) ou <span class="line-esmeralda">Jurubatuba</span> (via Santo Amaro) → <span class="line-lilas">Linha 5-Lilás</span> até <strong>Hospital São Paulo</strong>.',
    postIts: [
      {
        title: "★ DICA DE CINÉFILA",
        text: "Cheguem 40 minutos antes da sessão para sentar no jardim histórico, bater papo e garantir lugar tranquilo na sala.",
        bg: "#bae3ff",
        rotate: -0.8
      }
    ],
    polaroid: {
      src: "assets/polaroid-cinema.jpg",
      caption: "Noite de cinema 0800!",
      alt: "Ilustração estilo zine da Veralice com pipoca e ingressos de cinema"
    }
  },
  {
    id: 8,
    slug: "role-08",
    number: "08",
    shortName: "Liberdade + Lamen ASKA",
    nextLabel: "Sesc Pinheiros",
    dateShort: "14/01 • QUI (DIA)",
    dateBadge: "ROLÊ 08 • QUINTA, 14/01 (DIA DE SEMANA — DIA)",
    footerLabel: "Semana 2",
    highlightTag: "LAMEN BARATO!",
    bgTheme: "yellow-grid",
    cardColor: "#fef5b8",
    period: "dia",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "Lamen barato e galerias • Jabaquara",
    titleParts: [
      { text: "LIBERDADE", bg: "#f45b93", color: "#ffffff", rotate: -1 },
      { text: "+", bg: "#ffffff", color: "#1c2434", rotate: 0.5 },
      { text: "LAMEN ASKA", bg: "#1c2434", color: "#ffe066", rotate: -0.7 }
    ],
    tapeColor: "#8de4c4",
    paragraphs: [
      "Ir à Liberdade numa quinta-feira é muito mais gostoso e vazio do que no fim de semana! O destaque é o almoço no lendário <strong>Lamen ASKA</strong>, que serve lamen autêntico por um dos menores preços de SP (a partir de R$ 29).",
      "Depois do almoço, rodem pelas galerias da <strong>Rua Galvão Bueno</strong> (como a Sogo Plaza) cheias de lojinhas de K-pop, photocards, animes e papelaria fofa."
    ],
    hours: "<strong>Horário do ASKA:</strong> Almoço das 11h às 14h30 (cheguem às 10h40 para pegar senha!).",
    links: [
      {
        label: "Ver Avaliações e Cardápio do ASKA",
        url: "https://www.google.com/maps/search/?api=1&query=Aska+Lamen+Rua+Barao+de+Iguape+260+Liberdade+Sao+Paulo",
        style: "pink"
      }
    ],
    maps: [
      {
        label: "Lamen ASKA",
        query: "Aska Lamen Rua Barão de Iguape 260 Liberdade São Paulo"
      },
      {
        label: "Sogo Plaza (Galvão Bueno)",
        query: "Sogo Plaza Shopping Rua Galvão Bueno Liberdade São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (DIRETO!)",
    ticketHtml:
      'Saída pelo <span class="line-azul">Metrô Jabaquara (Linha 1-Azul)</span> → desça direto em <strong>Japão-Liberdade</strong>.',
    postIts: [
      {
        title: "★ ALERTA FILA & PAGAMENTO",
        text: "O ASKA distribui senhas na porta antes de abrir. Chegando 20 min antes das 11h vocês entram logo na primeira leva! Vale levar dinheiro/Pix por garantia.",
        bg: "#ffcce0",
        rotate: -0.9
      },
      {
        title: "★ SOBREMESA",
        text: "Passem nos mercadinhos da praça para provar sorvete de melona ou moti gastando bem pouquinho.",
        bg: "#c1f4d6",
        rotate: 1.0
      }
    ],
    polaroid: null
  },
  {
    id: 9,
    slug: "role-09",
    number: "09",
    shortName: "Sesc Pinheiros",
    nextLabel: "Burle Marx",
    dateShort: "15/01 • SEX (NOITE)",
    dateBadge: "ROLÊ 09 • SEXTA, 15/01 (FIM DE TARDE / NOITE)",
    footerLabel: "Semana 2",
    highlightTag: "CULTURA & COMEDORIA",
    bgTheme: "mint-grid",
    cardColor: "#d6f8e2",
    period: "noite",
    stations: ["jurubatuba"],
    stationSummary: "Jurubatuba",
    tracklistSubtitle: "Exposições + comedoria • Jurubatuba",
    titleParts: [
      { text: "SESC", bg: "#2eb872", color: "#ffffff", rotate: -1 },
      { text: "PINHEIROS", bg: "#ffffff", color: "#1c2434", rotate: 0.7 },
      { text: "SEXTOU ECONÔMICO", bg: "#ffe066", color: "#1c2434", rotate: -0.8 }
    ],
    tapeColor: "#c4b5fd",
    paragraphs: [
      "O melhor combo de sexta à noite saindo de Jurubatuba sem pesar no bolso: o <strong>Sesc Pinheiros</strong> tem exposições sempre gratuitas, uma praça interna super gostosa e shows com preços populares.",
      "A comedoria serve lanches, salgados, cafés e pratos por uma fração do preço dos bares e restaurantes do bairro."
    ],
    hours: "<strong>Horário:</strong> Terça a sexta, das 10h às 22h.",
    links: [
      {
        label: "Programação do Sesc Pinheiros",
        url: "https://www.sescsp.org.br/unidades/pinheiros/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Sesc Pinheiros",
        query: "Sesc Pinheiros Rua Paes Leme 195 São Paulo"
      },
      {
        label: "Instituto Tomie Ohtake",
        query: "Instituto Tomie Ohtake Pinheiros São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE TREM (DIRETO!)",
    ticketHtml:
      'Saída pela <span class="line-esmeralda">Estação Jurubatuba (Linha 9-Esmeralda)</span> → desça direto em <strong>Pinheiros</strong> (+10 min a pé).',
    postIts: [
      {
        title: "★ DICA EXTRA",
        text: "Se chegarem antes das 19h, vale dar um pulo no <strong>Instituto Tomie Ohtake</strong> ali pertinho — as exposições de arte contemporânea costumam ser gratuitas!",
        bg: "#fff08a",
        rotate: 1.0
      },
      {
        title: "★ CLIMA DA SEXTA",
        text: "Bairro animado, fácil de voltar de trem e sem gastar uma fortuna.",
        bg: "#bae3ff",
        rotate: -0.9
      }
    ],
    polaroid: null
  },
  {
    id: 10,
    slug: "role-10",
    number: "10",
    shortName: "Burle Marx + Sesc S. Amaro",
    nextLabel: "Sesc Vila Mariana",
    dateShort: "16/01 • SÁB (DIA)",
    dateBadge: "ROLÊ 10 • SÁBADO, 16/01 (DIA)",
    footerLabel: "Semana 2",
    highlightTag: "ZONA SUL RAIZ",
    bgTheme: "beige-grid",
    cardColor: "#d6f8e2",
    period: "dia",
    stations: ["jurubatuba", "lilas"],
    stationSummary: "Jurubatuba",
    tracklistSubtitle: "Mata Atlântica + almoço • Jurubatuba",
    titleParts: [
      { text: "PARQUE BURLE MARX", bg: "#2eb872", color: "#ffffff", rotate: -0.8 },
      { text: "+", bg: "#ffffff", color: "#1c2434", rotate: 0.6 },
      { text: "SESC SANTO AMARO", bg: "#f45b93", color: "#ffffff", rotate: -0.9 }
    ],
    tapeColor: "#8de4c4",
    paragraphs: [
      "Manhã de natureza bem pertinho de casa: o <strong>Parque Burle Marx</strong> tem trilha leve de Mata Atlântica e jardins paisagísticos super fotogênicos (aberto das 7h às 19h, gratuito).",
      "Na volta, emendem o sábado no <strong>Sesc Santo Amaro</strong> (10h às 18h30) para almoçar barato na comedoria, visitar a biblioteca no 2º andar e curtir alguma oficina ou exposição gratuita."
    ],
    hours: "",
    links: [
      {
        label: "Parque Burle Marx",
        url: "https://parqueburlemarx.com.br/",
        style: "pink"
      },
      {
        label: "Sesc Santo Amaro",
        url: "https://www.sescsp.org.br/unidades/santo-amaro/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "Parque Burle Marx",
        query: "Parque Burle Marx Avenida Dona Helena Pereira de Moraes 200 São Paulo"
      },
      {
        label: "Sesc Santo Amaro",
        query: "Sesc Santo Amaro Rua Amador Bueno 505 São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE TREM + METRÔ",
    ticketHtml:
      '<span class="line-esmeralda">Jurubatuba</span> → <strong>Granja Julieta</strong> (+ trecho curto até o parque). Volta via Santo Amaro → <span class="line-lilas">Linha 5-Lilás</span> (Largo Treze / Adolfo Pinheiro).',
    postIts: [
      {
        title: "★ FOTOS INCRÍVEIS",
        text: "Os jardins esculpidos e o painel de concreto de Burle Marx rendem fotos lindas de manhã antes do sol ficar forte.",
        bg: "#c1f4d6",
        rotate: 0.9
      },
      {
        title: "★ PERTO DE CASA",
        text: "Rolê super leve de sábado, com retorno bem rapidinho para descansar.",
        bg: "#fff08a",
        rotate: -0.8
      }
    ],
    polaroid: null
  },
  {
    id: 11,
    slug: "role-11",
    number: "11",
    shortName: "Sesc Vila Mariana",
    nextLabel: "IMS + CineSesc",
    dateShort: "19/01 • TER (NOITE)",
    dateBadge: "ROLÊ 11 • TERÇA, 19/01 (FIM DE TARDE / NOITE)",
    footerLabel: "Semana 3",
    highlightTag: "ENTRADA GRÁTIS",
    bgTheme: "lavender-grid",
    cardColor: "#d6efff",
    period: "noite",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "Exposição + café barato • Jabaquara",
    titleParts: [
      { text: "SESC", bg: "#7c63f2", color: "#ffffff", rotate: -1 },
      { text: "VILA MARIANA", bg: "#ffffff", color: "#1c2434", rotate: 0.8 },
      { text: "NOITE TRANQUILA", bg: "#ffe066", color: "#1c2434", rotate: -0.7 }
    ],
    tapeColor: "#8ec5fc",
    paragraphs: [
      "Abrindo a última semana da viagem em ritmo relaxado na Zona Sul: o <strong>Sesc Vila Mariana</strong> tem exposições gratuitas (incluindo a mostra <em>ECOMUSICA sons da natureza</em> no térreo) e uma programação super legal de teatro e música.",
      "Ótimo para tomar um café ou jantar na comedoria gastando bem pouco."
    ],
    hours: "<strong>Horário:</strong> Terça a sexta, das 10h às 21h30.",
    links: [
      {
        label: "Programação do Sesc Vila Mariana",
        url: "https://www.sescsp.org.br/unidades/vila-mariana/",
        style: "pink"
      }
    ],
    maps: [
      {
        label: "Sesc Vila Mariana",
        query: "Sesc Vila Mariana Rua Pelotas 141 São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (DIRETO!)",
    ticketHtml:
      'Saída pelo <span class="line-azul">Metrô Jabaquara (Linha 1-Azul)</span> → desça direto em <strong>Ana Rosa</strong> ou <strong>Vila Mariana</strong> (+10 min a pé).',
    postIts: [
      {
        title: "★ DICA DE COMEDORIA",
        text: "Os salgados assados, bolos e sucos naturais da comedoria do Sesc são imbatíveis no custo-benefício em SP.",
        bg: "#ffcce0",
        rotate: -0.8
      },
      {
        title: "★ CLIMA DA NOITE",
        text: "Perto de casa, seguro, fresco e com zero pressa.",
        bg: "#bae3ff",
        rotate: 0.9
      }
    ],
    polaroid: null
  },
  {
    id: 12,
    slug: "role-12",
    number: "12",
    shortName: "IMS Paulista + CineSesc",
    nextLabel: "Guia de Metrô",
    dateShort: "21/01 • QUI (DIA)",
    dateBadge: "ROLÊ 12 • QUINTA, 21/01 (DIA DE SEMANA — DIA)",
    footerLabel: "Semana 3",
    highlightTag: "GRANDE FINALE DE CINEMA",
    bgTheme: "stripes-warm",
    cardColor: "#ffdbe9",
    period: "dia",
    stations: ["jabaquara"],
    stationSummary: "Jabaquara",
    tracklistSubtitle: "Fotografia + cinema de rua • Jabaquara",
    titleParts: [
      { text: "IMS PAULISTA", bg: "#1c2434", color: "#ffe066", rotate: -0.8 },
      { text: "+", bg: "#ffffff", color: "#1c2434", rotate: 0.5 },
      { text: "CINESESC", bg: "#f45b93", color: "#ffffff", rotate: -0.9 }
    ],
    tapeColor: "#ffa8c8",
    paragraphs: [
      "Despedida em grande estilo para quem ama fotografia e sétima arte! Comecem pelo <strong>IMS Paulista</strong> (10h às 20h), com galerias gratuitas de fotografia (incluindo a grande mostra de Fernando Lemos) e uma biblioteca maravilhosa.",
      "Depois, caminhem poucos minutos até a Rua Augusta para fechar a viagem com um filme fora do circuito comercial no <strong>CineSesc</strong> — poltronas confortáveis, tela grande e ingressos a preços populares."
    ],
    hours: "",
    links: [
      {
        label: "Exposições no IMS",
        url: "https://ims.com.br/unidade/sao-paulo/",
        style: "pink"
      },
      {
        label: "Filmes no CineSesc",
        url: "https://www.sescsp.org.br/unidades/cinesesc/",
        style: "dark"
      }
    ],
    maps: [
      {
        label: "IMS Paulista",
        query: "IMS Paulista Avenida Paulista 2424 São Paulo"
      },
      {
        label: "CineSesc",
        query: "CineSesc Rua Augusta 2075 São Paulo"
      }
    ],
    ticketTitle: "BILHETE DE METRÔ (1 BALDEAÇÃO)",
    ticketHtml:
      '<span class="line-azul">Jabaquara</span> até Paraíso → <span class="line-verde">Linha 2-Verde</span> até <strong>Consolação</strong>.',
    postIts: [
      {
        title: "★ SÁBADO, 23/01",
        text: "O último sábado ficou <strong>100% livre</strong> para arrumar as malas com calma — ou repetir o rolê favorito da viagem!",
        bg: "#fff08a",
        rotate: 1.0
      }
    ],
    polaroid: {
      src: "assets/polaroid-cinema.jpg",
      caption: "Créditos finais em SP ★",
      alt: "Ilustração estilo zine para os créditos finais da viagem em São Paulo"
    }
  }
];

window.ZINE_DATA.METRO_GUIDE = [
  {
    id: "jabaquara",
    origin: "Metrô Jabaquara",
    lineLabel: "(Linha 1-Azul)",
    lineClass: "line-azul",
    direct: [
      { label: "CCSP (Vergueiro)", roleId: 3 },
      { label: "Sesc Vila Mariana (Ana Rosa)", roleId: 11 },
      { label: "Liberdade + ASKA (Japão-Liberdade)", roleId: 8 },
      { label: "Feira do Bom Retiro (Tiradentes/Luz)", roleId: 1 }
    ],
    transfer: [
      { label: "Paulista Asiática", note: "via Paraíso → Verde", roleId: 6 },
      { label: "IMS / CineSesc", note: "via Paraíso → Verde", roleId: 12 },
      { label: "Museu do Ipiranga", note: "via Ana Rosa → Verde", roleId: 4 },
      { label: "Ibirapuera + MAC USP", note: "via Santa Cruz → Lilás", roleId: 5 },
      { label: "Cinemateca Brasileira", note: "via Santa Cruz → Lilás", roleId: 7 }
    ]
  },
  {
    id: "jurubatuba",
    origin: "Estação Jurubatuba",
    lineLabel: "(Linha 9-Esmeralda)",
    lineClass: "line-esmeralda",
    direct: [
      { label: "Parque Villa-Lobos + BVL (Villa-Lobos–Jaguaré)", roleId: 2 },
      { label: "Sesc Pinheiros (Pinheiros)", roleId: 9 },
      { label: "Parque Burle Marx (Granja Julieta)", roleId: 10 }
    ],
    transfer: [
      { label: "Sesc Santo Amaro", note: "via Santo Amaro → Lilás", roleId: 10 },
      { label: "Parque Ibirapuera + MAC USP", note: "via Santo Amaro → Lilás", roleId: 5 },
      { label: "Cinemateca Brasileira", note: "via Santo Amaro → Lilás", roleId: 7 }
    ]
  }
];

window.ZINE_DATA.KIT_VERAO_ITEMS = [
  { id: "agua", label: "Garrafinha de água" },
  { id: "protetor", label: "Protetor solar" },
  { id: "canga", label: "Canga para os parques" },
  { id: "guardachuva", label: "Guarda-chuva compacto (chuvas de verão!)" }
];

window.ZINE_DATA.IDEA_VIBES = [
  { id: "kpop", label: "★ K-pop & Ásia", color: "#ffdbe9" },
  { id: "comida", label: "🍜 Comida & Café", color: "#fff08a" },
  { id: "cultura", label: "🎨 Cultura & Museu", color: "#eedcff" },
  { id: "parque", label: "🌿 Parque & Ar Livre", color: "#c1f4d6" },
  { id: "cinema", label: "🎬 Cinema & Música", color: "#bae3ff" },
  { id: "compras", label: "🛍 Compras & Brechó", color: "#ffe4c4" }
];

// Lugares famosos de SP para detectar site/guia oficial automaticamente quando ela digitar
window.ZINE_DATA.KNOWN_SP_PLACES = [
  { keywords: ["masp"], label: "Site Oficial do MASP", url: "https://masp.org.br/" },
  { keywords: ["pinacoteca", "pina"], label: "Site da Pinacoteca", url: "https://pinacoteca.org.br/" },
  { keywords: ["mis", "museu da imagem"], label: "Site do MIS SP", url: "https://mis-sp.org.br/" },
  { keywords: ["farol santander"], label: "Farol Santander", url: "https://www.farolsantander.com.br/" },
  { keywords: ["catavento"], label: "Museu Catavento", url: "https://museucatavento.org.br/" },
  { keywords: ["beco do batman"], label: "Guia Beco do Batman", url: "https://www.cidadedesaopaulo.com/atrativos/beco-do-batman/" },
  { keywords: ["galeria do rock"], label: "Galeria do Rock", url: "https://www.galeriadorock.com.br/" },
  { keywords: ["jardim botanico", "jardim botânico"], label: "Jardim Botânico SP", url: "https://jardimbotanico.com.br/" },
  { keywords: ["museu da lingua", "museu da língua"], label: "Museu da Língua Portuguesa", url: "https://www.museudalinguaportuguesa.org.br/" },
  { keywords: ["museu do futebol"], label: "Museu do Futebol", url: "https://museudofutebol.org.br/" },
  { keywords: ["itau cultural", "itaú cultural"], label: "Itaú Cultural", url: "https://www.itaucultural.org.br/" },
  { keywords: ["casa das rosas"], label: "Casa das Rosas", url: "https://www.casadasrosas.org.br/" },
  { keywords: ["ccbb"], label: "CCBB São Paulo", url: "https://ccbb.com.br/sao-paulo/" },
  { keywords: ["mercadao", "mercadão", "mercado municipal"], label: "Mercado Municipal SP", url: "https://www.mercadomunicipalsp.com/" },
  { keywords: ["theatro municipal", "teatro municipal"], label: "Theatro Municipal", url: "https://theatromunicipal.org.br/" },
  { keywords: ["aquario", "aquário"], label: "Aquário de São Paulo", url: "https://www.aquariodesp.com.br/" },
  { keywords: ["zoologico", "zoológico", "zoo sp"], label: "Zoológico de São Paulo", url: "https://zoologico.com.br/" },
  { keywords: ["hopi hari"], label: "Hopi Hari", url: "https://www.hopihari.com.br/" },
  { keywords: ["bixiga", "feirinha do bixiga"], label: "Guia do Bixiga", url: "https://www.cidadedesaopaulo.com/atrativos/bixiga/" },
  { keywords: ["liberdade"], label: "Guia Bairro da Liberdade", url: "https://www.cidadedesaopaulo.com/atrativos/liberdade/" },
  { keywords: ["bom retiro"], label: "Guia do Bom Retiro", url: "https://www.cidadedesaopaulo.com/atrativos/bom-retiro/" },
  { keywords: ["sesc 24 de maio"], label: "Sesc 24 de Maio", url: "https://www.sescsp.org.br/unidades/24-de-maio/" },
  { keywords: ["sesc pompeia", "sesc pompéia"], label: "Sesc Pompeia", url: "https://www.sescsp.org.br/unidades/pompeia/" },
  { keywords: ["parque do povo"], label: "Parque do Povo", url: "https://www.parquedopovo.org/" },
  { keywords: ["parque augusta"], label: "Guia Parque Augusta", url: "https://www.cidadedesaopaulo.com/atrativos/parque-augusta/" },
  { keywords: ["tomie ohtake"], label: "Instituto Tomie Ohtake", url: "https://www.institutotomieohtake.org.br/" }
];

// Sugestões extras fora dos 12 rolês para ela adicionar com 1 clique
window.ZINE_DATA.BONUS_IDEA_SUGGESTIONS = [
  {
    title: "MASP (Terça Grátis!)",
    vibe: "cultura",
    note: "Na terça-feira a entrada é gratuita o dia todo — vale reservar ingresso online antes.",
    customUrl: "https://masp.org.br/"
  },
  {
    title: "Pinacoteca + Parque da Luz",
    vibe: "cultura",
    note: "Sábado a entrada na Pina é gratuita! Pertinho da estação Luz (Linha 1-Azul).",
    customUrl: "https://pinacoteca.org.br/"
  },
  {
    title: "Beco do Batman (Vila Madalena)",
    vibe: "parque",
    note: "Rua cheia de grafites, lojinhas criativas e fotos incríveis ao ar livre.",
    customUrl: "https://www.cidadedesaopaulo.com/atrativos/beco-do-batman/"
  },
  {
    title: "Karaokê na Liberdade",
    vibe: "kpop",
    note: "Cantar K-pop e clássicos com os amigos nas salas temáticas da Liberdade.",
    customUrl: ""
  },
  {
    title: "Sesc 24 de Maio (Piscina & Exposições)",
    vibe: "cultura",
    note: "Arquitetura incrível no Centro, exposições grátis e comedoria barata.",
    customUrl: "https://www.sescsp.org.br/unidades/24-de-maio/"
  },
  {
    title: "Cafeteria coreana no Bom Retiro",
    vibe: "comida",
    note: "Provar bingsu, pão doce coreano e bebidas fofas perto da Rua Prates.",
    customUrl: ""
  }
];
