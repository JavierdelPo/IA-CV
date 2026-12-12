export type NavSectionId =
  | 'inicio'
  | 'sobre-mi'
  | 'experiencia'
  | 'formacion'
  | 'competencias'
  | 'proyectos'
  | 'contacto';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface QualityItem {
  id: string;
  title: string;
  description: string;
  icon: 'BarChart3' | 'Sparkles' | 'RefreshCw' | 'ShieldCheck' | 'Layers' | 'TrendingUp';
}

export interface ExperienceSubItem {
  id: string;
  title: string;
  period: string;
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  statusLabel?: string;
  expectedEnd?: string;
  summary: string;
  businessModel?: string;
  responsibilities: string[];
  subExperiences?: ExperienceSubItem[];
  tags: string[];
  isCurrent?: boolean;
  isComplementary?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: 'in_progress' | 'completed';
  statusLabel: string;
  detail: string;
  scheduleOrStage: string;
}

export type SkillCategoryId =
  | 'data-analytics'
  | 'marketing-business'
  | 'artificial-intelligence'
  | 'personal-skills';

export interface SkillItem {
  name: string;
  context: string;
  tag: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accentLabel: string;
  items: SkillItem[];
}

export type ProjectCategory =
  | 'Todos'
  | 'Marketing'
  | 'Data Science'
  | 'Inteligencia artificial'
  | 'Business Intelligence';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  description: string;
  coverImage: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'formacion', label: 'Formación' },
  { id: 'competencias', label: 'Competencias' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

export const PERSONAL_INFO = {
  fullName: 'Javier del Pozo Zapirain',
  shortName: 'Javier del Pozo',
  initials: 'JP',
  heroTitle: 'Marketing & Data Science',
  profileSubtitle: 'Graduado en Marketing y estudiante de Data Science',
  location: 'Madrid, España',
  phone: '+34 669 487 437',
  phoneHref: 'tel:+34669487437',
  email: 'jdelpozozapirain@gmail.com',
  emailHref: 'mailto:jdelpozozapirain@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/javier-del-pozo-zapirain-5a3127295',
  heroTagline:
    'Conectando el marketing, los datos y la tecnología para transformar información en decisiones de valor',
  heroIntro:
    'Graduado en Marketing y cursando el último año del Título Superior en Data Science por ESIC University. Perfil híbrido enfocado en unir visión de negocio, análisis de datos y herramientas de inteligencia artificial.',
  rotatingAreas: [
    'Data Analytics',
    'Digital Marketing',
    'Artificial Intelligence',
    'Business Intelligence',
  ],
  videoTitle: 'Conóceme en 60 segundos',
  contactTagline:
    'Interesado en seguir creciendo profesionalmente y participar en proyectos donde los datos, el marketing y la tecnología generen un impacto real',
  assets: {
    photo: './assets/perfil.webp',
    video: './assets/presentacion.mp4',
    cvPdf: './assets/curriculum.pdf',
  },
};

export const ABOUT_DATA = {
  heading: 'Perfil híbrido entre estrategia comercial y ciencia de datos',
  paragraphs: [
    'Soy graduado en Marketing por ESIC University y actualmente estoy cursando el último año del Título Superior en Data Science en la misma universidad (turno de tarde, de 17:00 a 22:00).',
    'Mi trayectoria combina la comprensión del negocio, la comunicación y la relación con el cliente con el análisis cuantitativo y el uso aplicado de la tecnología. Me interesa especialmente conectar el marketing y la analítica para convertir datos de mercado y comportamiento del consumidor en decisiones de valor.',
    'Me considero una persona trabajadora, responsable y resolutiva, con facilidad para aprender, adaptarme a nuevos entornos y organizar equipos y proyectos con rigor.',
  ],
  interests: [
    'Deporte (fútbol en equipo)',
    'Fotografía',
    'Lectura',
    'Cine',
  ],
  qualities: [
    {
      id: 'analitica',
      title: 'Capacidad analítica',
      description:
        'Enfoque orientado a interpretar datos reales, detectar patrones y respaldar decisiones de negocio.',
      icon: 'BarChart3',
    },
    {
      id: 'creatividad',
      title: 'Creatividad',
      description:
        'Capacidad para plantear enfoques diferenciadores en marketing, comunicación y resolución de retos.',
      icon: 'Sparkles',
    },
    {
      id: 'adaptabilidad',
      title: 'Adaptabilidad',
      description:
        'Agilidad para integrarme en entornos multidisciplinares, sectores diversos y nuevas herramientas.',
      icon: 'RefreshCw',
    },
    {
      id: 'responsabilidad',
      title: 'Responsabilidad',
      description:
        'Compromiso constante con los plazos, el rigor operativo y la calidad de cada proyecto asumido.',
      icon: 'ShieldCheck',
    },
    {
      id: 'organizacion',
      title: 'Organización',
      description:
        'Experiencia planificando agendas de alta frecuencia (~16 eventos al mes) y coordinando equipos.',
      icon: 'Layers',
    },
    {
      id: 'aprendizaje',
      title: 'Aprendizaje continuo',
      description:
        'Evolución activa desde el Marketing hacia el Data Science y la aplicación práctica de la IA.',
      icon: 'TrendingUp',
    },
  ] satisfies QualityItem[],
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'pruebing',
    company: 'Pruebing — Data Seed Metrics',
    role: 'Analista de Datos · Marketing',
    period: 'Noviembre de 2026 – actualidad',
    statusLabel: 'En curso',
    expectedEnd: 'Fecha prevista de finalización: febrero de 2027',
    isCurrent: true,
    summary:
      'Análisis de datos de consumidor y apoyo al área de marketing en un entorno de sampling inteligente en tiempo real.',
    businessModel:
      'Plataforma de sampling inteligente que transforma la distribución de muestras en información de valor: las marcas activan campañas en espacios físicos y, mediante un código QR único, obtienen en tiempo real la opinión verificada de consumidores reales.',
    responsibilities: [
      'Analista de Datos: tratamiento e interpretación de información y opiniones verificadas de consumidores captadas en campañas.',
      'Marketing: vinculación del feedback en tiempo real obtenido mediante código QR único con los objetivos de marca.',
    ],
    tags: ['Análisis de datos', 'Marketing', 'Sampling inteligente', 'Datos en tiempo real'],
  },
  {
    id: 'executive-forum',
    company: 'Executive Forum España',
    role: 'Responsable de Eventos',
    period: 'Marzo de 2025 – junio de 2026',
    statusLabel: 'Finalizado',
    summary:
      'Responsable de organización de eventos empresariales y gestión de redes sociales (~16 eventos mensuales).',
    businessModel:
      'Entidad dedicada a la organización de eventos y formación para empresas y profesionales de sectores como el médico, farmacéutico, seguridad o medioambiental.',
    responsibilities: [
      'Planificación y organización integral de aproximadamente 16 eventos al mes (desayunos informativos y mesas redondas).',
      'Negociación y cierre de acuerdos con hoteles y otras ubicaciones para la celebración de los encuentros.',
      'Llamadas de captación y coordinación de conferenciantes y ponentes.',
      'Asistencia y apoyo presencial durante la ejecución de los eventos.',
      'Gestión de publicaciones en redes sociales antes de cada encuentro (avisos y recordatorios) y después (resumen de contenidos y fotografías).',
    ],
    tags: [
      'Organización de eventos',
      'Gestión de redes sociales',
      'Comunicación empresarial',
      '~16 eventos/mes',
    ],
  },
  {
    id: 'complementarias',
    company: 'Experiencias complementarias',
    role: 'Liderazgo, docencia y voluntariado',
    period: '2017 – 2025',
    statusLabel: 'Trayectoria transversal',
    isComplementary: true,
    summary:
      'Actividades formativas, deportivas, docentes y de acción social desarrolladas en paralelo a mi formación académica.',
    responsibilities: [
      'Dirección de grupos y formación en valores a través del ocio educativo y el deporte.',
      'Coordinación logística de iniciativas solidarias y apoyo académico personalizado.',
    ],
    subExperiences: [
      {
        id: 'monitor-entrenador',
        title: 'Monitor de campamentos y entrenador de fútbol',
        period: '2018, 2020–2023 y 2025',
        bullets: [
          'Monitor en campamentos con la Asociación Cultural Torcal (2018, 2020–2023 y 2025).',
          'Entrenador de fútbol en el campeonato internacional MIF Fátima (2023).',
        ],
      },
      {
        id: 'voluntariado',
        title: 'Voluntariado y coordinación social',
        period: '2017 – 2022',
        bullets: [
          'Banco de Alimentos con Cáritas (2020–2022), desempeñando labor de coordinador durante los dos últimos años.',
          'Campos de trabajo con la Asociación Cultural Torcal y la Parroquia Santa María de Caná en Asturias (2017), Vigo (2018) y Burgos (2021): reforma de iglesias y cuidado de personas con discapacidad.',
        ],
      },
      {
        id: 'profesor-particular',
        title: 'Profesor particular',
        period: 'Trayectoria continua',
        bullets: [
          'Clases particulares a estudiantes universitarios, de Bachillerato y de ESO.',
        ],
      },
    ],
    tags: [
      'Coordinación de equipos',
      'Voluntariado',
      'Docencia',
      'Responsabilidad social',
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'data-science-esic',
    degree: 'Título Superior en Data Science',
    institution: 'ESIC University',
    status: 'in_progress',
    statusLabel: 'Actualmente en curso',
    detail:
      'Formación superior especializada en ciencia de datos, analítica aplicada y tecnología orientada a la toma de decisiones.',
    scheduleOrStage: 'Último año · Turno de tarde (17:00 a 22:00)',
  },
  {
    id: 'marketing-esic',
    degree: 'Grado en Marketing',
    institution: 'ESIC University',
    status: 'completed',
    statusLabel: 'Finalizado · Graduado',
    detail:
      'Titulación universitaria completada en ESIC University centrada en marketing, estrategia empresarial y comunicación.',
    scheduleOrStage: 'Estudios universitarios finalizados',
  },
  {
    id: 'bachillerato-fomento',
    degree: 'Bachillerato',
    institution: 'Fomento Fundación',
    status: 'completed',
    statusLabel: 'Finalizado',
    detail: 'Completado 2º de Bachillerato en Fomento Fundación.',
    scheduleOrStage: '2º de Bachillerato',
  },
  {
    id: 'escolar-retamar',
    degree: 'Formación escolar',
    institution: 'Colegio Retamar',
    status: 'completed',
    statusLabel: 'Finalizado',
    detail: 'Etapa educativa completa desde Educación Primaria hasta 1º de Bachillerato.',
    scheduleOrStage: 'Primaria a 1º de Bachillerato',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    subtitle: 'Visualización, análisis cuantitativo y tratamiento de datos',
    accentLabel: 'DATA_STACK',
    items: [
      {
        name: 'Microsoft Power BI',
        context: 'Cuadros de mando y visualización de métricas de negocio',
        tag: 'BI & Reporting',
      },
      {
        name: 'Microsoft Excel',
        context: 'Análisis de datos, tablas y modelado operativo',
        tag: 'Analítica',
      },
      {
        name: 'Análisis de datos',
        context: 'Aplicado en Pruebing (Data Seed Metrics) y formación en ESIC',
        tag: 'Data Science',
      },
    ],
  },
  {
    id: 'marketing-business',
    title: 'Marketing & Business',
    subtitle: 'Estrategia comercial, comunicación corporativa y ejecución',
    accentLabel: 'GROWTH_OPS',
    items: [
      {
        name: 'Marketing',
        context: 'Graduado por ESIC University y práctica en Pruebing',
        tag: 'Estrategia',
      },
      {
        name: 'Gestión de redes sociales',
        context: 'Cobertura pre y post evento en Executive Forum España',
        tag: 'Comunicación',
      },
      {
        name: 'Organización de eventos',
        context: 'Planificación de ~16 encuentros mensuales y acuerdos con espacios',
        tag: 'Operaciones',
      },
      {
        name: 'Comunicación empresarial',
        context: 'Captación y coordinación directa de ponentes y hoteles',
        tag: 'Relación B2B',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    subtitle: 'Uso práctico y productivo de modelos de lenguaje en flujos reales',
    accentLabel: 'AI_WORKFLOWS',
    items: [
      {
        name: 'ChatGPT',
        context: 'Síntesis, apoyo analítico, ideación y optimización de tareas',
        tag: 'LLM',
      },
      {
        name: 'Claude',
        context: 'Análisis estructurado, redacción técnica y asistencia en código',
        tag: 'LLM',
      },
      {
        name: 'Aplicación de herramientas de IA',
        context: 'Integración práctica en productividad, datos y proyectos',
        tag: 'Productividad',
      },
    ],
  },
  {
    id: 'personal-skills',
    title: 'Competencias personales',
    subtitle: 'Habilidades transversales acreditadas en empresa y voluntariado',
    accentLabel: 'CORE_SOFT',
    items: [
      {
        name: 'Trabajo en equipo',
        context: 'Entrenador, monitor, coordinador en Cáritas y deporte en equipo',
        tag: 'Colaboración',
      },
      {
        name: 'Organización',
        context: 'Gestión simultánea de múltiples eventos y estudios de tarde',
        tag: 'Planificación',
      },
      {
        name: 'Creatividad',
        context: 'Generación de contenidos, enfoque en marketing y fotografía',
        tag: 'Ideación',
      },
      {
        name: 'Adaptabilidad',
        context: 'Transición natural entre eventos B2B, marketing y analítica',
        tag: 'Versatilidad',
      },
      {
        name: 'Responsabilidad',
        context: 'Compromiso constante en roles profesionales y docentes',
        tag: 'Fiabilidad',
      },
    ],
  },
];

export const CREDENTIALS_STRIP = {
  language: {
    name: 'Inglés',
    level: 'B2',
    detail: 'Nivel acreditado en currículum',
  },
  additionalTools: [
    'Microsoft Word',
    'Microsoft PowerPoint',
  ],
};

export const PROJECT_FILTERS: ProjectCategory[] = [
  'Todos',
  'Marketing',
  'Data Science',
  'Inteligencia artificial',
  'Business Intelligence',
];

/**
 * Añade aquí tus proyectos reales cuando estén listos para publicarse.
 * Ejemplo:
 * {
 *   id: 'proyecto-ejemplo',
 *   title: 'Nombre del proyecto',
 *   category: 'Data Science',
 *   description: 'Breve descripción del objetivo, metodología y resultados.',
 *   coverImage: './assets/proyecto-1.webp',
 *   technologies: ['Power BI', 'Excel', 'Análisis de datos'],
 *   projectUrl: 'https://...',
 *   githubUrl: 'https://github.com/...',
 * }
 */
export const PROJECTS_DATA: ProjectItem[] = [];
