import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "es";

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
];

const pt = {
  htmlLang: "pt-BR",
  nav: {
    challenge: "Desafio",
    raas: "RaaS",
    benefits: "Benefícios",
    applications: "Aplicações",
    support: "Suporte",
    simulation: "Onde o AMR atua",
    how: "Como funciona",
    contact: "Converse com um especialista",
    nextSection: "Ir para a próxima seção",
    openMenu: "Abrir menu",
    tagline: "Pollux Automation",
    years: "30 anos",
  },
  hero: {
    title1a: "O que",
    title1h: "TRAVA",
    title1b: "na sua",
    titleMid: "operação quando",
    title2: "alguém falta?",
    sub1: "Com Pollux RaaS você automatiza a sua operação com robôs e paga uma mensalidade fixa.",
    cta1: "Converse com um especialista",
    gameCta: "Jogar RaaS Defender",
    cta2: "ENTENDA COMO FUNCIONA",
    markers: ["Sem CAPEX", "Sem demora", "Sem complexidade"],
  },
  stats: [
    "projetos RaaS",
    "pioneira global em Robot as a Service",
  ],
  problem: {
    eyebrow: "O DESAFIO",
    titleA: "80%",
    titleB: "das empresas têm",
    titleC: "severa dificuldade em",
    titleD: "contratar e reter gente",
    titleE: "qualificada no chão de fábrica.",
    sub: "A necessidade de automatizar é clara, mas algumas barreiras ainda impedem muitas indústrias de transformar esse potencial em realidade dentro de suas plantas.",
    pains: [
      "Dificuldade em provisionar verba para investimentos",
      "Dependência de especialistas internos",
      "Longo tempo de implantação",
      "Custos imprevisíveis de manutenção",
    ],
    statText:
      "das empresas têm severa dificuldade em contratar e reter gente qualificada no chão de fábrica.",
    source: "Fonte: FGV IBRE, 2026",
  },
  shift: {
    question: "E se você não precisasse comprar a automação?",
    pill: "Automação por mensalidade",
    sub: "Você não precisa imobilizar grandes volumes de capital para automatizar. A Pollux implanta a solução, disponibiliza os robôs e cuida da operação da automação enquanto sua empresa paga uma mensalidade.",
    oldTitle: "Robótica Tradicional (CAPEX)",
    newTitleA: "Robótica",
    newTitleB: "(OPEX)",
    closingA: "Você foca no resultado da operação.",
    closingB: "A Pollux cuida da tecnologia.",
    comparison: [
      {
        oldT: "Alto investimento inicial",
        oldD: "Capex elevado: imobiliza capital e pesa no balanço",
        newT: "Zero investimento inicial",
        newD: "Modelo OPEX: mensalidade previsível, sem capex",
      },
      {
        oldT: "Custos variáveis e imprevisíveis",
        oldD: "Manutenção, peças, paradas não planejadas",
        newT: "Custo fixo e previsível",
        newD: "TCO garantido com SLA incluso no contrato",
      },
      {
        oldT: "Suporte esporádico",
        oldD: "Suporte sob demanda e tempo de resposta incerto",
        newT: "Suporte permanente durante vigência",
        newD: "Garantia de funcionamento e atualizações inclusas",
      },
      {
        oldT: "Múltiplos fornecedores",
        oldD: "Interfaces complexas e responsabilidade difusa",
        newT: "Parceiro único com interface simples",
        newD: "Responsabilidade técnica clara e centralizada",
      },
      {
        oldT: "Alto risco operacional",
        oldD: "Obsolescência tecnológica e risco de parada",
        newT: "Performance sustentada e garantida",
        newD: "Atualização tecnológica contínua, sem obsolescência",
      },
    ],
  },
  timeline: {
    title1: "Mais velocidade",
    title2: "Retorno mais rápido",
    tradTitle: "Modelo Tradicional",
    tradCycle: "Ciclo Fragmentado",
    raasTitle: "Modelo",
    raasCycle: "Ciclo Reduzido",
    tradSteps: [
      "Especificação interna via RFP.",
      "Cotações múltiplas e equalização técnica.",
      "Aprovação final do Capex e P.O.",
      "Longo prazo de fabricação.",
      "Validação da solução.",
      "Integração de terceiros.",
      "Contratar especialistas em manutenção.",
    ],
    raasSteps: [
      "Engenharia e simulação dedicada.",
      "Início da produção acelerado.",
      "Monitoramento e suporte direto.",
    ],
    sixMonths: "6 meses",
    twelveMonths: "12 meses",
    twoMonths: "2 meses",
    months: "meses",
    drag: "Arraste para avançar a linha do tempo",
    complete: "Ciclo completo",
    sliderLabel: "Avance a linha do tempo",
    reductionA: "Redução aproximada de",
    reductionB: "16 meses",
    reductionC: "· Impacto direto no ROI",
    note: "* Prazos médios de referência, variáveis conforme escopo da operação.",
  },
  how: {
    eyebrow: "COMO FUNCIONA",
    title: "Cinco passos até a operação automatizada.",
    steps: [
      { t: "Entenda", d: "A Pollux avalia sua operação e identifica oportunidades de automação." },
      { t: "Projete", d: "A solução é desenvolvida de acordo com as necessidades da operação." },
      { t: "Implante", d: "Os robôs e sistemas são instalados e colocados em funcionamento." },
      { t: "Opere", d: "Sua empresa utiliza a automação pagando uma mensalidade." },
      { t: "Evolua", d: "A Pollux acompanha, mantém e suporta a solução." },
    ],
  },
  outcome: {
    title: "Você já pensou em alugar um robô?",
    titleA: "Você já ",
    titleH: "pensou em",
    titleB: " alugar um robô?",
    sub: "Confira cases de sucesso com locação por mensalidade.",
    videos: ["AMRs · Logística interna", "Paletização e fim de linha", "Movimentação de materiais"],
    goTo: "Ir para o vídeo",
    prev: "Vídeo anterior",
    next: "Próximo vídeo",
  },
  clients: {
    eyebrow: "CLIENTES",
    title: "Quem opera e valida a engenharia da Pollux.",
    titleA: "Quem ",
    titleH: "opera e valida",
    titleB: " a engenharia da Pollux.",
    sub: "Indústrias líderes confiam na Pollux para automatizar operações críticas.",
    officialSite: "Site oficial",
  },
  coverage: {
    title1a: "Serviço de ",
    titleH: "alto nível",
    title1b: "",
    title2: "requer proximidade",
    mapAlt: "Mapa de cobertura da Pollux no Brasil e no México",
    mapInstruction: "Clique sobre os pontos para ver as unidades das nossas Equipes de Service.",
    mapLegend: [
      { t: "Matriz Brasil", dot: "primary" },
      { t: "Filial México", dot: "primary" },
      { t: "Suporte Serviço", dot: "service" },
    ],
    seeUnit: "Ver unidade",
    items: [
      {
        t: "Matriz e Hubs de Engenharia",
        d: "Operações consolidadas em Joinville/SC (Brasil) e Querétaro (México).",
      },
      {
        t: "*Atendimento Presencial",
        d: "Atendimento ágil para intervenção técnica e restabelecimento das operações.",
      },
      {
        t: "Suporte Híbrido",
        d: "Inteligência analítica remota combinada à presença técnica local para assegurar estabilidade operacional.",
      },
    ],
    footnote: "Consulte nossas áreas de atuação.",
  },
  authority: {
    eyebrow: "Por que Pollux",
    title: "Mais de 30 anos transformando operações.",
    sub: "A Pollux combina experiência em automação industrial com um novo modelo de contratação: Robot as a Service.",
    cta: "Converse com um especialista",
    imgAlt: "Unidade industrial da Pollux Automation vista de cima ao entardecer",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Perguntas frequentes",
    items: [
      {
        q: "O que é o modelo RaaS da Pollux?",
        a: "Robot as a Service (RaaS) é a contratação como serviço de robôs, como robôs industriais, cobots, robôs móveis autônomos (AMRs) e outros. A Pollux cuida do projeto, da implantação, da manutenção e do suporte, e a sua operação foca no que importa: na fabricação do seu produto principal.",
      },
      {
        q: "O que está incluído no serviço?",
        a: "Gestão de projeto, projeto, programação, montagem, testes, implantação, integração com a operação, manutenção e acompanhamento contínuo, tudo com uma equipe de engenharia da Pollux, dedicada do início ao fim.",
      },
      {
        q: "Minha operação precisa mudar de layout para receber os AMRs?",
        a: "Na maioria dos casos, não. Os AMRs navegam de forma autônoma pelo ambiente existente e convivem com pessoas e outros equipamentos. O diagnóstico inicial mostra se algum ajuste é recomendado.",
      },
      {
        q: "Como saber se minha operação tem potencial para automação?",
        a: "Processos repetitivos, movimentações ou deslocamentos frequentes entre setores costumam ter alto potencial. Operações em 2 ou 3 turnos, jornada 6x1 ou funcionamento 24/7 também são bons indícios para viabilizar investimentos em automação.",
      },
    ],
  },
  simulator: {
    eyebrow: "Simulação",
    title1: "Descubra onde a",
    titleHl: "robótica móvel",
    title2: "pode tornar os seus processos mais eficientes",
    operators: "Número de operadores",
    shifts: "Quantidade de turnos",
    stations: "Número de postos",
    volume: "Volume aproximado",
    volumes: ["Baixo", "Médio", "Alto", "Muito alto"],
    operationType: "Tipo de operação",
    operations: [
      "Paletização",
      "Movimentação de materiais",
      "Pick & Place",
      "Alimentação de máquinas",
      "Inspeção",
      "Logística interna",
    ],
    potential: "Potencial de automação",
    paybackLabel: "Payback estimado",
    levels: { high: "8 a 12 meses", relevant: "12 a 18 meses", initial: "18 a 24 meses" },
    roiLabel: "ROI estimado do projeto",
    rois: { high: "ROI acima de 40% a.a.", relevant: "ROI de 25% a 40% a.a.", initial: "ROI de 15% a 25% a.a." },
    operationLabel: "Operação:",
    volumeLabel: "Volume:",
    scopeLabel: "Escopo:",
    stationsUnit: "posto(s)",
    shiftsUnit: "turno(s)",
    operatorsUnit: "operador(es)",
    conclusion: "Com essas informações, podemos avaliar o potencial de automação da sua operação.",
    cta: "Converse com um especialista",
    legend: [
      { t: "Entrada e saída de produtos", dot: "primary" },
      { t: "Áreas auxiliares", dot: "auxiliary" },
      { t: "Fluxo de retorno", dot: "return" },
    ],
    note: "As tecnologias apresentadas são ilustrativas e não limitam as opções disponíveis. A definição da solução mais adequada deve ser realizada em conjunto com a equipe de Soluções da Pollux.",
  },
  footer: {
    badge: "Pollux Automation · 30 anos",
    text: "Cada mês sem automação é um risco estratégico. Fale com a Pollux e descubra o caminho mais rápido para colocar sua operação em movimento.",
    rights: "Pollux Automation & Robotics",
  },
  mobileCta: "Converse com um especialista",
};

export type Dict = typeof pt;

const en: Dict = {
  htmlLang: "en",
  nav: {
    challenge: "Challenge",
    raas: "RaaS",
    benefits: "Benefits",
    applications: "Applications",
    support: "Support",
    simulation: "Where AMRs operate",
    how: "How it works",
    contact: "Talk to a specialist",
    nextSection: "Go to the next section",
    openMenu: "Open menu",
    tagline: "Pollux Automation",
    years: "30 years",
  },
  hero: {
    title1a: "What",
    title1h: "STOPS",
    title1b: "in your",
    titleMid: "operation when",
    title2: "someone is absent?",
    sub1: "With Pollux RaaS you automate your operation with robots and pay a fixed monthly fee.",
    cta1: "Talk to a specialist",
    gameCta: "Play RaaS Defender",
    cta2: "SEE HOW IT WORKS",
    markers: ["No CAPEX", "No delays", "No complexity"],
  },
  stats: [
    "RaaS projects",
    "global pioneer in Robot as a Service",
  ],
  problem: {
    eyebrow: "THE CHALLENGE",
    titleA: "80%",
    titleB: "of companies face",
    titleC: "severe difficulty hiring",
    titleD: "and retaining skilled people",
    titleE: "on the shop floor.",
    sub: "The need to automate is clear, but some barriers still keep many industries from turning that potential into reality inside their plants.",
    pains: [
      "Difficulty securing budget for investments",
      "Dependence on in-house specialists",
      "Long deployment time",
      "Unpredictable maintenance costs",
    ],
    statText:
      "of companies face severe difficulty hiring and retaining skilled people on the shop floor.",
    source: "Source: FGV IBRE, 2026",
  },
  shift: {
    question: "What if you didn't have to buy the automation?",
    pill: "Automation as a monthly fee",
    sub: "You don't need to tie up large amounts of capital to automate. Pollux deploys the solution, provides the robots and takes care of running the automation while your company pays a monthly fee.",
    oldTitle: "Traditional Robotics (CAPEX)",
    newTitleA: "Robotics",
    newTitleB: "(OPEX)",
    closingA: "You focus on operational results.",
    closingB: "Pollux takes care of the technology.",
    comparison: [
      {
        oldT: "High upfront investment",
        oldD: "Heavy capex: ties up capital and weighs on the balance sheet",
        newT: "Zero upfront investment",
        newD: "OPEX model: predictable monthly fee, no capex",
      },
      {
        oldT: "Variable, unpredictable costs",
        oldD: "Maintenance, spare parts, unplanned downtime",
        newT: "Fixed, predictable cost",
        newD: "Guaranteed TCO with SLA included in the contract",
      },
      {
        oldT: "Occasional support",
        oldD: "On-demand support and uncertain response times",
        newT: "Permanent support throughout the contract",
        newD: "Uptime guarantee and updates included",
      },
      {
        oldT: "Multiple suppliers",
        oldD: "Complex interfaces and diffuse accountability",
        newT: "A single partner, one simple interface",
        newD: "Clear, centralized technical accountability",
      },
      {
        oldT: "High operational risk",
        oldD: "Technological obsolescence and downtime risk",
        newT: "Sustained, guaranteed performance",
        newD: "Continuous technology updates, no obsolescence",
      },
    ],
  },
  timeline: {
    title1: "More speed",
    title2: "Faster return",
    tradTitle: "Traditional Model",
    tradCycle: "Fragmented Cycle",
    raasTitle: "Model",
    raasCycle: "Reduced Cycle",
    tradSteps: [
      "Internal specification via RFP.",
      "Multiple quotes and technical equalization.",
      "Final Capex approval and P.O.",
      "Long manufacturing lead time.",
      "Solution validation.",
      "Third-party integration.",
      "Hiring maintenance specialists.",
    ],
    raasSteps: [
      "Dedicated engineering and simulation.",
      "Accelerated production start.",
      "Direct monitoring and support.",
    ],
    sixMonths: "6 months",
    twelveMonths: "12 months",
    twoMonths: "2 months",
    months: "months",
    drag: "Drag to advance the timeline",
    complete: "Full cycle",
    sliderLabel: "Advance the timeline",
    reductionA: "Approximate reduction of",
    reductionB: "16 months",
    reductionC: "· Direct impact on ROI",
    note: "* Average reference lead times, varying according to the scope of the operation.",
  },
  how: {
    eyebrow: "HOW IT WORKS",
    title: "Five steps to an automated operation.",
    steps: [
      {
        t: "Understand",
        d: "Pollux assesses your operation and identifies automation opportunities.",
      },
      { t: "Design", d: "The solution is engineered around the needs of your operation." },
      { t: "Deploy", d: "Robots and systems are installed and brought into operation." },
      { t: "Operate", d: "Your company uses the automation while paying a monthly fee." },
      { t: "Evolve", d: "Pollux monitors, maintains and supports the solution." },
    ],
  },
  outcome: {
    title: "Have you ever thought about renting a robot?",
    titleA: "Have you ever ",
    titleH: "thought about",
    titleB: " renting a robot?",
    sub: "See success cases with monthly subscription rental.",
    videos: ["AMRs · Internal logistics", "Palletizing and end of line", "Material handling"],
    goTo: "Go to video",
    prev: "Previous video",
    next: "Next video",
  },
  clients: {
    eyebrow: "CLIENTS",
    title: "Who runs and validates Pollux engineering.",
    titleA: "Who ",
    titleH: "runs and validates",
    titleB: " Pollux engineering.",
    sub: "Leading industries trust Pollux to automate critical operations.",
    officialSite: "Official website",
  },
  coverage: {
    title1a: "",
    titleH: "High-level",
    title1b: " service",
    title2: "requires proximity",
    mapAlt: "Pollux coverage map across Brazil and Mexico",
    mapInstruction: "Click the points to see the locations of our Service Teams.",
    mapLegend: [
      { t: "Brazil headquarters", dot: "primary" },
      { t: "Mexico branch", dot: "primary" },
      { t: "Service support", dot: "service" },
    ],
    seeUnit: "See facility",
    items: [
      {
        t: "Headquarters and Engineering Hubs",
        d: "Consolidated operations in Joinville/SC (Brazil) and Querétaro (Mexico).",
      },
      {
        t: "*On-site Service",
        d: "Fast service for technical intervention and quick recovery of operations.",
      },
      {
        t: "Hybrid Support",
        d: "Remote analytical intelligence combined with local technical presence to ensure operational stability.",
      },
    ],
    footnote: "Consult our service areas.",
  },
  authority: {
    eyebrow: "Why Pollux",
    title: "Over 30 years transforming operations.",
    sub: "Pollux combines deep industrial automation expertise with a new contracting model: Robot as a Service.",
    cta: "Talk to a specialist",
    imgAlt: "Aerial view of the Pollux Automation industrial facility at dusk",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "What is Pollux's RaaS model?",
        a: "Robot as a Service (RaaS) means contracting robots as a service, such as industrial robots, cobots, autonomous mobile robots (AMRs) and others. Pollux takes care of the project, deployment, maintenance and support, while your operation focuses on what matters: manufacturing your core product.",
      },
      {
        q: "What is included in the service?",
        a: "Project management, project design, programming, assembly, testing, deployment, integration with operations, maintenance and continuous follow-up, all with a dedicated Pollux engineering team from start to finish.",
      },
      {
        q: "Does my operation need a layout change to receive AMRs?",
        a: "In most cases, no. AMRs navigate autonomously through the existing environment and operate alongside people and other equipment. The initial assessment identifies whether any adjustments are recommended.",
      },
      {
        q: "How do I know whether my operation has automation potential?",
        a: "Repetitive processes and frequent material movement or travel between areas usually have high potential. Operations running two or three shifts, a six-days-on/one-day-off schedule or 24/7 are also strong indicators that automation investment may be viable.",
      },
    ],
  },
  simulator: {
    eyebrow: "Simulation",
    title1: "Discover where",
    titleHl: "mobile robotics",
    title2: "can make your processes more efficient",
    operators: "Number of operators",
    shifts: "Number of shifts",
    stations: "Number of stations",
    volume: "Approximate volume",
    volumes: ["Low", "Medium", "High", "Very high"],
    operationType: "Type of operation",
    operations: [
      "Palletizing",
      "Material handling",
      "Pick & Place",
      "Machine tending",
      "Inspection",
      "Internal logistics",
    ],
    potential: "Automation potential",
    paybackLabel: "Estimated payback",
    levels: { high: "8 to 12 months", relevant: "12 to 18 months", initial: "18 to 24 months" },
    roiLabel: "Estimated project ROI",
    rois: { high: "ROI above 40%/year", relevant: "ROI of 25% to 40%/year", initial: "ROI of 15% to 25%/year" },
    operationLabel: "Operation:",
    volumeLabel: "Volume:",
    scopeLabel: "Scope:",
    stationsUnit: "station(s)",
    shiftsUnit: "shift(s)",
    operatorsUnit: "operator(s)",
    conclusion: "With this information, we can assess the automation potential of your operation.",
    cta: "Talk to a specialist",
    legend: [
      { t: "Product entry and exit", dot: "primary" },
      { t: "Auxiliary areas", dot: "auxiliary" },
      { t: "Return flow", dot: "return" },
    ],
    note: "The technologies shown are illustrative and do not limit the options available. The most suitable solution should be defined together with the Pollux Solutions team.",
  },
  footer: {
    badge: "Pollux Automation · 30 years",
    text: "Every month without automation is a strategic risk. Talk to Pollux and find the fastest path to put your operation in motion.",
    rights: "Pollux Automation & Robotics",
  },
  mobileCta: "Talk to a specialist",
};

const es: Dict = {
  htmlLang: "es",
  nav: {
    challenge: "Desafío",
    raas: "RaaS",
    benefits: "Beneficios",
    applications: "Aplicaciones",
    support: "Soporte",
    simulation: "Dónde actúa el AMR",
    how: "Cómo funciona",
    contact: "Hable con un especialista",
    nextSection: "Ir a la siguiente sección",
    openMenu: "Abrir menú",
    tagline: "Pollux Automation",
    years: "30 años",
  },
  hero: {
    title1a: "¿Qué se",
    title1h: "DETIENE",
    title1b: "en su",
    titleMid: "operación cuando",
    title2: "alguien falta?",
    sub1: "Con Pollux RaaS usted automatiza su operación con robots y paga una mensualidad fija.",
    cta1: "Hable con un especialista",
    gameCta: "Jugar RaaS Defender",
    cta2: "ENTIENDA CÓMO FUNCIONA",
    markers: ["Sin CAPEX", "Sin demoras", "Sin complejidad"],
  },
  stats: [
    "proyectos RaaS",
    "pionera global en Robot as a Service",
  ],
  problem: {
    eyebrow: "EL DESAFÍO",
    titleA: "80%",
    titleB: "de las empresas tienen",
    titleC: "severa dificultad para",
    titleD: "contratar y retener personal",
    titleE: "calificado en la planta.",
    sub: "La necesidad de automatizar es clara, pero algunas barreras aún impiden que muchas industrias conviertan ese potencial en realidad dentro de sus plantas.",
    pains: [
      "Dificultad para asignar presupuesto a inversiones",
      "Dependencia de especialistas internos",
      "Largo tiempo de implementación",
      "Costes de mantenimiento imprevisibles",
    ],
    statText:
      "de las empresas tienen severa dificultad para contratar y retener personal calificado en la planta.",
    source: "Fuente: FGV IBRE, 2026",
  },
  shift: {
    question: "¿Y si no tuviera que comprar la automatización?",
    pill: "Automatización por mensualidad",
    sub: "No necesita inmovilizar grandes volúmenes de capital para automatizar. Pollux implanta la solución, provee los robots y cuida la operación de la automatización mientras su empresa paga una mensualidad.",
    oldTitle: "Robótica Tradicional (CAPEX)",
    newTitleA: "Robótica",
    newTitleB: "(OPEX)",
    closingA: "Usted se enfoca en el resultado de la operación.",
    closingB: "Pollux cuida de la tecnología.",
    comparison: [
      {
        oldT: "Alta inversión inicial",
        oldD: "Capex elevado: inmoviliza capital y pesa en el balance",
        newT: "Cero inversión inicial",
        newD: "Modelo OPEX: mensualidad previsible, sin capex",
      },
      {
        oldT: "Costos variables e imprevisibles",
        oldD: "Mantenimiento, repuestos, paradas no planificadas",
        newT: "Costo fijo y previsible",
        newD: "TCO garantizado con SLA incluido en el contrato",
      },
      {
        oldT: "Soporte esporádico",
        oldD: "Soporte bajo demanda y tiempo de respuesta incierto",
        newT: "Soporte permanente durante la vigencia",
        newD: "Garantía de funcionamiento y actualizaciones incluidas",
      },
      {
        oldT: "Múltiples proveedores",
        oldD: "Interfaces complejas y responsabilidad difusa",
        newT: "Socio único con interfaz simple",
        newD: "Responsabilidad técnica clara y centralizada",
      },
      {
        oldT: "Alto riesgo operativo",
        oldD: "Obsolescencia tecnológica y riesgo de parada",
        newT: "Desempeño sostenido y garantizado",
        newD: "Actualización tecnológica continua, sin obsolescencia",
      },
    ],
  },
  timeline: {
    title1: "Más velocidad",
    title2: "Retorno más rápido",
    tradTitle: "Modelo Tradicional",
    tradCycle: "Ciclo Fragmentado",
    raasTitle: "Modelo",
    raasCycle: "Ciclo Reducido",
    tradSteps: [
      "Especificación interna vía RFP.",
      "Cotizaciones múltiples y equalización técnica.",
      "Aprobación final del Capex y O.C.",
      "Largo plazo de fabricación.",
      "Validación de la solución.",
      "Integración de terceros.",
      "Contratar especialistas en mantenimiento.",
    ],
    raasSteps: [
      "Ingeniería y simulación dedicada.",
      "Inicio de producción acelerado.",
      "Monitoreo y soporte directo.",
    ],
    sixMonths: "6 meses",
    twelveMonths: "12 meses",
    twoMonths: "2 meses",
    months: "meses",
    drag: "Arrastre para avanzar la línea de tiempo",
    complete: "Ciclo completo",
    sliderLabel: "Avance la línea de tiempo",
    reductionA: "Reducción aproximada de",
    reductionB: "16 meses",
    reductionC: "· Impacto directo en el ROI",
    note: "* Plazos medios de referencia, variables según el alcance de la operación.",
  },
  how: {
    eyebrow: "CÓMO FUNCIONA",
    title: "Cinco pasos hasta la operación automatizada.",
    steps: [
      {
        t: "Entienda",
        d: "Pollux evalúa su operación e identifica oportunidades de automatización.",
      },
      { t: "Diseñe", d: "La solución se desarrolla según las necesidades de la operación." },
      { t: "Implante", d: "Los robots y sistemas se instalan y se ponen en funcionamiento." },
      { t: "Opere", d: "Su empresa utiliza la automatización pagando una mensualidad." },
      { t: "Evolucione", d: "Pollux acompaña, mantiene y da soporte a la solución." },
    ],
  },
  outcome: {
    title: "¿Ya pensó en alquilar un robot?",
    titleA: "¿Ya ",
    titleH: "pensó en",
    titleB: " alquilar un robot?",
    sub: "Vea casos de éxito con alquiler por mensualidad.",
    videos: ["AMRs · Logística interna", "Paletizado y fin de línea", "Movimiento de materiales"],
    goTo: "Ir al video",
    prev: "Video anterior",
    next: "Siguiente video",
  },
  clients: {
    eyebrow: "CLIENTES",
    title: "Quiénes operan y validan la ingeniería de Pollux.",
    titleA: "Quiénes ",
    titleH: "operan y validan",
    titleB: " la ingeniería de Pollux.",
    sub: "Industrias líderes confían en Pollux para automatizar operaciones críticas.",
    officialSite: "Sitio oficial",
  },
  coverage: {
    title1a: "Servicio de ",
    titleH: "alto nivel",
    title1b: "",
    title2: "requiere proximidad",
    mapAlt: "Mapa de cobertura de Pollux en Brasil y México",
    mapInstruction: "Haga clic en los puntos para ver las unidades de nuestros Equipos de Service.",
    mapLegend: [
      { t: "Matriz Brasil", dot: "primary" },
      { t: "Filial México", dot: "primary" },
      { t: "Soporte de Servicio", dot: "service" },
    ],
    seeUnit: "Ver unidad",
    items: [
      {
        t: "Matriz y Hubs de Ingeniería",
        d: "Operaciones consolidadas en Joinville/SC (Brasil) y Querétaro (México).",
      },
      {
        t: "*Atención Presencial",
        d: "Atención ágil para intervención técnica y restablecimiento de las operaciones.",
      },
      {
        t: "Soporte Híbrido",
        d: "Inteligencia analítica remota combinada con presencia técnica local para asegurar estabilidad operativa.",
      },
    ],
    footnote: "Consulte nuestras áreas de actuación.",
  },
  authority: {
    eyebrow: "Por qué Pollux",
    title: "Más de 30 años transformando operaciones.",
    sub: "Pollux combina experiencia en automatización industrial con un nuevo modelo de contratación: Robot as a Service.",
    cta: "Hable con un especialista",
    imgAlt: "Unidad industrial de Pollux Automation vista desde arriba al atardecer",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes",
    items: [
      {
        q: "¿Qué es el modelo RaaS de Pollux?",
        a: "Robot as a Service (RaaS) es la contratación de robots como servicio, como robots industriales, cobots, robots móviles autónomos (AMR) y otros. Pollux se ocupa del proyecto, la implantación, el mantenimiento y el soporte, mientras su operación se concentra en lo que importa: la fabricación de su producto principal.",
      },
      {
        q: "¿Qué está incluido en el servicio?",
        a: "Gestión de proyecto, diseño del proyecto, programación, montaje, pruebas, implantación, integración con la operación, mantenimiento y seguimiento continuo, todo con un equipo de ingeniería de Pollux dedicado de principio a fin.",
      },
      {
        q: "¿Mi operación necesita cambiar su layout para recibir los AMR?",
        a: "En la mayoría de los casos, no. Los AMR navegan de forma autónoma por el entorno existente y conviven con personas y otros equipos. El diagnóstico inicial indica si se recomienda algún ajuste.",
      },
      {
        q: "¿Cómo saber si mi operación tiene potencial para la automatización?",
        a: "Los procesos repetitivos, el movimiento de materiales o los desplazamientos frecuentes entre sectores suelen tener un alto potencial. Las operaciones que funcionan en dos o tres turnos, con jornada 6x1 o las 24 horas también son buenos indicios para viabilizar inversiones en automatización.",
      },
    ],
  },
  simulator: {
    eyebrow: "Simulación",
    title1: "Descubra dónde la",
    titleHl: "robótica móvil",
    title2: "puede hacer sus procesos más eficientes",
    operators: "Número de operadores",
    shifts: "Cantidad de turnos",
    stations: "Número de puestos",
    volume: "Volumen aproximado",
    volumes: ["Bajo", "Medio", "Alto", "Muy alto"],
    operationType: "Tipo de operación",
    operations: [
      "Paletizado",
      "Movimiento de materiales",
      "Pick & Place",
      "Alimentación de máquinas",
      "Inspección",
      "Logística interna",
    ],
    potential: "Potencial de automatización",
    paybackLabel: "Payback estimado",
    levels: { high: "8 a 12 meses", relevant: "12 a 18 meses", initial: "18 a 24 meses" },
    roiLabel: "ROI estimado del proyecto",
    rois: { high: "ROI superior al 40% anual", relevant: "ROI del 25% al 40% anual", initial: "ROI del 15% al 25% anual" },
    operationLabel: "Operación:",
    volumeLabel: "Volumen:",
    scopeLabel: "Alcance:",
    stationsUnit: "puesto(s)",
    shiftsUnit: "turno(s)",
    operatorsUnit: "operador(es)",
    conclusion:
      "Con esta información, podemos evaluar el potencial de automatización de su operación.",
    cta: "Hable con un especialista",
    legend: [
      { t: "Entrada y salida de productos", dot: "primary" },
      { t: "Áreas auxiliares", dot: "auxiliary" },
      { t: "Flujo de retorno", dot: "return" },
    ],
    note: "Las tecnologías presentadas son ilustrativas y no limitan las opciones disponibles. La definición de la solución más adecuada debe realizarse en conjunto con el equipo de Soluciones de Pollux.",
  },
  footer: {
    badge: "Pollux Automation · 30 años",
    text: "Cada mes sin automatización es un riesgo estratégico. Hable con Pollux y descubra el camino más rápido para poner su operación en movimiento.",
    rights: "Pollux Automation & Robotics",
  },
  mobileCta: "Hable con un especialista",
};

const DICTS: Record<Lang, Dict> = { pt, en, es };

const STORAGE_KEY = "pollux-lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const LangContext = createContext<Ctx>({ lang: "pt", setLang: () => {}, t: pt });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored && stored in DICTS) setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = DICTS[lang].htmlLang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: DICTS[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  return useContext(LangContext).t;
}
