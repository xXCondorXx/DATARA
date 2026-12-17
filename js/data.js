// =========================================================
// DATARA — Contenido Oficial de Marca & Portafolio (ES)
// =========================================================

export const HERO_SLIDES = [
  {
    id: 'datara-engineering',
    themeClass: 'hero-mode-engineering',
    mode: 'star',
    discipline: 'DATARA ENGINEERING · INGENIERÍA Y ARQUITECTURA',
    title: 'Donde los datos se convierten en inteligencia',
    description:
      'No solamente procesamos datos. Diseñamos la ingeniería, el modelamiento Lakehouse y el gobierno que convierten la información en ventajas competitivas.',
    telemetry: 'DATARA ENGINEERING · LAKEHOUSE & CALIDAD DE DATOS: 100%',
    caseId: 'case-lakehouse-andino'
  },
  {
    id: 'datara-analytics',
    themeClass: 'hero-mode-analytics',
    mode: 'manifold',
    discipline: 'DATARA ANALYTICS · CIENCIA DE DATOS',
    title: 'Analítica predictiva e inteligencia de decisión',
    description:
      'Modelamiento estadístico, machine learning, forecasting y visualización ejecutiva para anticipar escenarios y fortalecer cada decisión estratégica.',
    telemetry: 'DATARA ANALYTICS · PRECISIÓN PREDICTIVA: 96.4% · FORECASTING ACTIVO',
    caseId: 'case-forecast-retail'
  },
  {
    id: 'datara-intelligence',
    themeClass: 'hero-mode-intelligence',
    mode: 'neural',
    discipline: 'DATARA INTELLIGENCE · INTELIGENCIA ARTIFICIAL',
    title: 'IA generativa, RAG y agentes en producción',
    description:
      'Modelos de lenguaje (LLM), recuperación aumentada (RAG), visión computacional y automatización inteligente integrados con seguridad a tus datos privados.',
    telemetry: 'DATARA INTELLIGENCE · AGENTES RAG · TRAZABILIDAD VERIFICADA: 98.2%',
    caseId: 'case-agentes-rag'
  },
  {
    id: 'datara-cloud',
    themeClass: 'hero-mode-cloud',
    mode: 'dag',
    discipline: 'DATARA CLOUD · PLATAFORMAS CLOUD',
    title: 'Ecosistemas cloud escalables y desacoplados',
    description:
      'Estrategia agnóstica sobre Microsoft Fabric, Databricks y Amazon Web Services (AWS) para modernizar plataformas con optimización de costos.',
    telemetry: 'DATARA CLOUD · FABRIC · DATABRICKS · AWS · SLA 99.99%',
    caseId: 'case-migracion-fabric'
  }
];

export const CORPORATE_VALUES = [
  {
    title: 'Innovación',
    desc: 'Explorar nuevas tecnologías y enfoques para resolver problemas empresariales complejos.'
  },
  {
    title: 'Excelencia técnica',
    desc: 'Construir soluciones robustas, eficientes, gobernadas y altamente escalables.'
  },
  {
    title: 'Inteligencia',
    desc: 'Convertir los datos dispersos en conocimiento útil y decisiones accionables.'
  },
  {
    title: 'Evolución',
    desc: 'Promover la mejora continua y la adaptación tecnológica sostenible.'
  },
  {
    title: 'Confianza',
    desc: 'Desarrollar relaciones duraderas basadas en transparencia, seguridad y compromiso.'
  },
  {
    title: 'Colaboración',
    desc: 'Conectar conocimiento, tecnología y talento junto a los equipos de cada cliente.'
  }
];

export const SERVICE_PILLARS = [
  {
    number: '01',
    unit: 'DATARA Engineering',
    subtitle: 'Ingeniería y Arquitectura de Datos',
    description:
      'Construimos los cimientos de tu ecosistema de datos con arquitecturas escalables, gobierno estricto y flujos automatizados de extremo a extremo.',
    bullets: [
      'Ingeniería de Datos',
      'Data Warehousing y Lakehouse',
      'Integración de Datos y ETL/ELT',
      'Procesamiento Big Data',
      'Procesamiento batch y streaming',
      'Gobierno y Calidad de Datos',
      'Desarrollo y Optimización de BD'
    ],
    specTitle: 'ARQUITECTURA MEDALLION & GOBIERNO',
    specMetric: 'Trazabilidad y linaje 100%',
    specNodes: ['Fuentes ERP/CRM', 'Ingesta CDC/ELT', 'Lakehouse Bronze-Silver-Gold', 'Catálogo & Calidad']
  },
  {
    number: '02',
    unit: 'DATARA Analytics',
    subtitle: 'Analítica Avanzada y Ciencia de Datos',
    description:
      'Transformamos grandes volúmenes de información histórica y en tiempo real en modelos explicables, pronósticos y tableros orientados al negocio.',
    bullets: [
      'Inteligencia de Negocios (BI)',
      'Analítica Avanzada',
      'Modelamiento Estadístico',
      'Analítica Predictiva',
      'Machine Learning Supervisado y No Supervisado',
      'Visualización Ejecutiva de Datos',
      'Forecasting y Decision Intelligence'
    ],
    specTitle: 'CICLO DE CIENCIA DE DATOS',
    specMetric: 'Modelos calibrados en producción',
    specNodes: ['Feature Store', 'Modelamiento Estadístico', 'Forecasting / ML', 'Decision Intelligence']
  },
  {
    number: '03',
    unit: 'DATARA Intelligence',
    subtitle: 'Inteligencia Artificial y Machine Learning',
    description:
      'Diseñamos capacidades cognitivas conectadas de forma segura al conocimiento interno de tu empresa, con control humano y métricas de precisión.',
    bullets: [
      'Inteligencia Artificial Empresarial',
      'IA Generativa Aplicada',
      'Modelos de Lenguaje (LLM)',
      'Generación Aumentada por Recuperación (RAG)',
      'Agentes Autónomos de IA',
      'Deep Learning y Visión Computacional',
      'Procesamiento de Lenguaje Natural (NLP)',
      'Automatización Inteligente'
    ],
    specTitle: 'ARQUITECTURA AGÉNTICA & RAG',
    specMetric: 'Citas verificadas y control PII',
    specNodes: ['Router Semántico', 'Búsqueda Híbrida + Grafo', 'Agentes LLM + Herramientas', 'Guardrails & Evals']
  },
  {
    number: '04',
    unit: 'DATARA Cloud',
    subtitle: 'Plataformas Cloud e Infraestructura de Datos',
    description:
      'Modernizamos y migramos plataformas hacia arquitecturas cloud-native con estrategia agnóstica, eficiencia financiera y máxima disponibilidad.',
    bullets: [
      'Arquitectura de Datos en la Nube',
      'Migración Cloud Segura',
      'Implementación Microsoft Fabric',
      'Ecosistemas Databricks',
      'Amazon Web Services (AWS)',
      'Modernización de Plataformas Legacy',
      'Optimización de Infraestructura y Costos'
    ],
    specTitle: 'INFRAESTRUCTURA CLOUD-NATIVE',
    specMetric: 'Hasta -48% en costos de cómputo',
    specNodes: ['Microsoft Fabric', 'Databricks Lakehouse', 'AWS Data Stack', 'FinOps & Seguridad']
  }
];

export const TECH_PLATFORMS = [
  {
    tag: 'ECOSISTEMA MICROSOFT',
    name: 'Microsoft Fabric',
    desc: 'Integración unificada, OneLake, ingeniería de datos, analítica avanzada y Power BI en una sola plataforma gobernada.'
  },
  {
    tag: 'LAKEHOUSE E IA',
    name: 'Databricks',
    desc: 'Arquitectura Lakehouse abierta, procesamiento distribuido a escala, Unity Catalog, machine learning e IA generativa.'
  },
  {
    tag: 'INFRAESTRUCTURA CLOUD',
    name: 'Amazon Web Services (AWS)',
    desc: 'Infraestructura cloud elástica, almacenamiento S3, procesamiento serverless, streaming y despliegue seguro de modelos.'
  }
];

export const TECH_PRINCIPLES = [
  'Arquitecturas escalables y desacopladas',
  'Automatización de procesos de datos',
  'Integración de múltiples fuentes',
  'Optimización de costos y rendimiento',
  'Seguridad y gobierno de datos',
  'Interoperabilidad tecnológica',
  'Implementación de soluciones cloud-native'
];

export const CASE_STUDIES = [
  {
    id: 'case-lakehouse-andino',
    title: 'Lakehouse Financiero Unificado',
    client: 'Sector Financiero Regional',
    year: '2026',
    category: 'DATARA Engineering',
    color: '#101D32',
    textColor: '#F1F4F8',
    metricBadge: '-76% tiempo de cierre',
    architecture: 'Lakehouse + Modelamiento Dimensional + Calidad Automatizada',
    challenge:
      'Múltiples sistemas transaccionales aislados generaban discrepancias entre los reportes de cartera, riesgo y finanzas.',
    solution:
      'Diseñamos un modelo unificado bajo arquitectura Lakehouse con contratos de calidad, trazabilidad completa y pipelines ETL/ELT automatizados.',
    kpis: [
      { value: 76, suffix: '%', label: 'Reducción en tiempos de conciliación' },
      { value: 100, suffix: '%', label: 'Consistencia de KPIs entre áreas' },
      { value: 320, suffix: '', label: 'Tablas gobernadas con linaje activo' }
    ]
  },
  {
    id: 'case-forecast-retail',
    title: 'Motor de Demanda y Pricing',
    client: 'Comercio Omnicanal',
    year: '2026',
    category: 'DATARA Analytics',
    color: '#162A45',
    textColor: '#F1F4F8',
    metricBadge: '+21% precisión inventario',
    architecture: 'Forecasting Jerárquico + Machine Learning + Decision Intelligence',
    challenge:
      'Quiebres de stock en categorías de alta rotación y exceso de inventario en referencias estacionales.',
    solution:
      'Implementamos modelos predictivos de demanda y elasticidad conectados a tableros ejecutivos para reposición automática diaria.',
    kpis: [
      { value: 21, suffix: '%', label: 'Mejora en precisión de pronóstico' },
      { value: 18, suffix: '%', label: 'Reducción de capital inmovilizado' },
      { value: 380, suffix: '', label: 'Puntos de venta optimizados' }
    ]
  },
  {
    id: 'case-agentes-rag',
    title: 'Asistente Corporativo con RAG',
    client: 'Servicios Corporativos y Seguros',
    year: '2026',
    category: 'DATARA Intelligence',
    color: '#1B1638',
    textColor: '#F1F4F8',
    metricBadge: '4.3x velocidad operativa',
    architecture: 'LLM + RAG Híbrido + Agentes de IA + Guardrails',
    challenge:
      'Los equipos técnicos dedicaban horas buscando cláusulas, manuales operativos y normativas en miles de documentos internos.',
    solution:
      'Desplegamos una arquitectura RAG con búsqueda semántica híbrida, citación obligatoria de fuentes y validación automática de respuestas.',
    kpis: [
      { value: 98, suffix: '.2%', label: 'Precisión verificada en citas documentales' },
      { value: 4, suffix: '.3x', label: 'Aceleración en análisis documental' },
      { value: 0, suffix: '', label: 'Exposición de datos sensibles a externos' }
    ]
  },
  {
    id: 'case-migracion-fabric',
    title: 'Modernización a Microsoft Fabric',
    client: 'Grupo Industrial y Logístico',
    year: '2025',
    category: 'DATARA Cloud',
    color: '#0B1627',
    textColor: '#F1F4F8',
    metricBadge: '-44% costo cloud',
    architecture: 'Microsoft Fabric + OneLake + Migración Cloud-Native',
    challenge:
      'Servidores on-premise saturados impedían escalar cargas analíticas y duplicaban los costos de mantenimiento.',
    solution:
      'Migramos la plataforma completa hacia Microsoft Fabric y OneLake, desacoplando almacenamiento y cómputo con gobierno centralizado.',
    kpis: [
      { value: 44, suffix: '%', label: 'Ahorro en costos de infraestructura' },
      { value: 6, suffix: 'x', label: 'Mayor velocidad en consultas analíticas' },
      { value: 99, suffix: '.98%', label: 'Disponibilidad operativa anual' }
    ]
  },
  {
    id: 'case-streaming-iot',
    title: 'Telemetría Streaming en AWS',
    client: 'Energía y Distribución',
    year: '2025',
    category: 'DATARA Engineering',
    color: '#101D32',
    textColor: '#F1F4F8',
    metricBadge: '65k eventos/seg',
    architecture: 'AWS + Procesamiento Streaming + Data Quality',
    challenge:
      'Lecturas de campo llegaban con horas de retraso, impidiendo detectar fallas operativas de manera temprana.',
    solution:
      'Construimos pipelines streaming desacoplados en AWS con validación de esquemas en tiempo real y alertas automáticas.',
    kpis: [
      { value: 65, suffix: 'k/s', label: 'Eventos ingeridos en tiempo real' },
      { value: 15, suffix: 'ms', label: 'Latencia mediana de procesamiento' },
      { value: 99, suffix: '.99%', label: 'Integridad de registros validados' }
    ]
  },
  {
    id: 'case-vision-calidad',
    title: 'Visión Computacional en Planta',
    client: 'Manufactura Avanzada',
    year: '2026',
    category: 'DATARA Intelligence',
    color: '#1D183D',
    textColor: '#F1F4F8',
    metricBadge: '99.5% detección',
    architecture: 'Deep Learning + Computer Vision + Databricks',
    challenge:
      'La inspección visual manual no lograba escalar al ritmo de las nuevas líneas de producción continua.',
    solution:
      'Entrenamos modelos de visión computacional sobre Databricks y los integramos con alertas tempranas para reducir desperdicios.',
    kpis: [
      { value: 99, suffix: '.5%', label: 'Tasa de detección de anomalías' },
      { value: 38, suffix: '%', label: 'Reducción de merma en línea' },
      { value: 24, suffix: '/7', label: 'Monitoreo continuo automatizado' }
    ]
  }
];

export const JOURNAL_ARTICLES = [
  {
    id: 'art-lakehouse',
    date: '14 Diciembre 2026',
    tag: 'DATARA Engineering',
    title: 'Arquitecturas Lakehouse desacopladas: cómo evitar silos entre BI e IA',
    readTime: '6 min lectura',
    summary:
      'Buenas prácticas para estructurar capas de ingesta, refinamiento y consumo bajo un mismo gobierno de datos.',
    sections: [
      'Separar la capa analítica de los modelos de Inteligencia Artificial genera duplicidad de datos, costos innecesarios y métricas inconsistentes.',
      'En DATARA diseñamos plataformas Lakehouse donde la ingeniería de calidad alimenta tanto a los tableros directivos como a los pipelines de Machine Learning y RAG.'
    ],
    codeSnippet: `-- Principio DATARA: Capa Gold gobernada para BI e IA
CREATE OR REPLACE VIEW gold.cliente_360 AS
SELECT
  cliente_id,
  segmento_riesgo,
  valor_vida_estimado,
  ultima_interaccion_ts
FROM silver.clientes_unificados
WHERE calidad_verificada = TRUE;`
  },
  {
    id: 'art-rag',
    date: '28 Noviembre 2026',
    tag: 'DATARA Intelligence',
    title: 'Del prototipo al negocio: cómo llevar Agentes de IA y RAG a producción segura',
    readTime: '7 min lectura',
    summary:
      'Evaluación continua, control de accesos por rol y trazabilidad documental como pilares de la IA empresarial.',
    sections: [
      'Un asistente de IA empresarial no puede depender únicamente de prompts genéricos; requiere recuperación precisa sobre datos gobernados.',
      'Integramos búsqueda híbrida, filtros de permisos heredados de la organización y métricas automáticas de fidelidad antes de cada respuesta.'
    ],
    codeSnippet: `// Flujo controlado DATARA Intelligence
const contexto = await recuperarHibrido(consulta, { filtrosRol: usuario.permisos });
const respuesta = await agente.generar(consulta, contexto, { exigirCitas: true });
await evaluarFidelidad(respuesta, contexto, { umbralMinimo: 0.94 });`
  },
  {
    id: 'art-cloud',
    date: '10 Noviembre 2026',
    tag: 'DATARA Cloud',
    title: 'Estrategia multi-plataforma: elegir entre Microsoft Fabric, Databricks y AWS',
    readTime: '5 min lectura',
    summary:
      'Criterios objetivos de arquitectura, gobierno y FinOps para decidir la plataforma cloud ideal sin ataduras.',
    sections: [
      'No existe una única herramienta universal para todas las empresas; la elección correcta depende del ecosistema actual, talento disponible y volumen de cómputo.',
      'Nuestra postura agnóstica prioriza interoperabilidad en formatos abiertos para proteger la inversión tecnológica a largo plazo.'
    ],
    codeSnippet: `# Checklist de arquitectura DATARA Cloud
interoperabilidad: formatos_abiertos (Parquet / Delta / Iceberg)
gobierno: catalogo_unificado_y_linaje
finops: autoescalado_y_politicas_de_costo`
  }
];
