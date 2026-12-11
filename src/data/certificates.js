const STORAGE_KEY = 'lp_portfolio_custom_certificates_v1';

export const initialCertificates = [
  {
    id: 'cert-cambridge',
    titulo: 'Certificação Internacional de Inglês (B2 / C1)',
    instituicao: 'Cambridge Assessment English • CNA',
    categoria: 'Idiomas',
    status: 'Concluído',
    ano: 'Ensino Médio',
    cargaHoraria: 'Nível Avançado',
    descricao:
      'Certificação internacional obtida após a conclusão do curso completo de inglês no CNA, comprovando proficiência avançada (entre B2 e C1) para leitura técnica, comunicação e estudo de documentações em inglês.',
    habilidades: ['Inglês Avançado (B2–C1)', 'Leitura Técnica', 'Comunicação Global'],
    linkCredencial: '',
    destaque: true,
  },
  {
    id: 'cert-samsung-ocean',
    titulo: 'Desenvolvimento Front-end e Back-end',
    instituicao: 'Samsung Ocean',
    categoria: 'Desenvolvimento',
    status: 'Concluído',
    ano: 'Formação Complementar',
    cargaHoraria: 'Cursos Intensivos',
    descricao:
      'Trilha de cursos práticos oferecidos pelo programa Samsung Ocean com foco em arquitetura web, construção de interfaces modernas no front-end e fundamentos de desenvolvimento back-end.',
    habilidades: ['Front-end', 'Back-end', 'Desenvolvimento Web'],
    linkCredencial: '',
    destaque: true,
  },
  {
    id: 'cert-dio-aws-cyber',
    titulo: 'Bootcamp Cibersegurança AWS',
    instituicao: 'DIO (Digital Innovation One)',
    categoria: 'Cibersegurança & IA',
    status: 'Em andamento',
    ano: '2026',
    cargaHoraria: 'Bootcamp',
    descricao:
      'Bootcamp da DIO em Cibersegurança na AWS, explorando segurança em nuvem e conteúdos de Inteligência Artificial, incluindo Machine Learning e Deep Learning.',
    habilidades: ['AWS', 'Cibersegurança', 'Machine Learning', 'Deep Learning'],
    linkCredencial: '',
    destaque: true,
  },
  {
    id: 'cert-curso-html-css',
    titulo: 'HTML5 e CSS3 Moderno',
    instituicao: 'Curso em Vídeo',
    categoria: 'Desenvolvimento',
    status: 'Concluído',
    ano: '2025–2026',
    cargaHoraria: 'Módulos Completos',
    descricao:
      'Formação prática em estruturação semântica com HTML5, layouts responsivos com Flexbox e CSS Grid, tipografia, acessibilidade e boas práticas de estilização para a web.',
    habilidades: ['HTML5', 'CSS3', 'Responsividade', 'Semântica Web'],
    linkCredencial: '',
    destaque: false,
  },
  {
    id: 'cert-curso-python',
    titulo: 'Programação em Python 3',
    instituicao: 'Curso em Vídeo',
    categoria: 'Desenvolvimento',
    status: 'Em andamento',
    ano: '2026',
    cargaHoraria: 'Formação Prática',
    descricao:
      'Estudos em andamento na linguagem Python com foco em lógica, estruturas de dados, automação, resolução de problemas e criação de projetos práticos.',
    habilidades: ['Python', 'Lógica de Programação', 'Estruturas de Dados'],
    linkCredencial: '',
    destaque: false,
  },
  {
    id: 'cert-tecnico-informatica',
    titulo: 'Ensino Médio Técnico em Informática',
    instituicao: 'Formação Técnica',
    categoria: 'Formação',
    status: 'Concluído',
    ano: 'Ensino Médio',
    cargaHoraria: 'Curso Técnico Integrado',
    descricao:
      'Formação técnica abrangente envolvendo lógica de programação, linguagem C, Java orientado a objetos, HTML, CSS, Bootstrap, além de redes e manutenção de computadores.',
    habilidades: ['Linguagem C', 'Java OO', 'Bootstrap', 'Redes', 'Hardware'],
    linkCredencial: '',
    destaque: true,
  },
  {
    id: 'cert-ufvjm-feira',
    titulo: 'Projetos de Engenharia & Liderança em Feira Técnica',
    instituicao: 'UFVJM & Feira de Ciências Técnica',
    categoria: 'Extensão',
    status: 'Concluído',
    ano: 'Extensão Acadêmica',
    cargaHoraria: 'Participação e Liderança',
    descricao:
      'Participação em projetos de engenharia na UFVJM voltados a soluções tecnológicas para problemas reais e liderança na organização de uma Feira de Ciências Técnica.',
    habilidades: ['Liderança', 'Trabalho em Equipe', 'Resolução de Problemas', 'Engenharia'],
    linkCredencial: '',
    destaque: false,
  },
  {
    id: 'cert-unibh',
    titulo: 'Bacharelado em Engenharia de Software',
    instituicao: 'UniBH',
    categoria: 'Formação',
    status: 'Em andamento',
    ano: 'Conclusão: Dez/2029',
    cargaHoraria: 'Graduação',
    descricao:
      'Graduação em Engenharia de Software pela UniBH, com conclusão prevista para dezembro de 2029, focada em arquitetura de sistemas, desenvolvimento full-stack, qualidade de software, bancos de dados e metodologias ágeis.',
    habilidades: ['Engenharia de Software', 'Arquitetura', 'Desenvolvimento Web'],
    linkCredencial: '',
    destaque: true,
  },
];

export function getCustomCertificates() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getAllCertificates() {
  return [...getCustomCertificates(), ...initialCertificates];
}

export function saveCustomCertificate(cert) {
  const existing = getCustomCertificates();
  const next = [cert, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function removeCustomCertificate(id) {
  const existing = getCustomCertificates();
  const next = existing.filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
