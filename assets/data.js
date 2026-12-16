/* =============================================================================
   Perímetro · Mapa vivo de red y seguridad · Fortinet
   Datos del proyecto. Generado por el skill atlas-mapa-vivo-2d a partir de
   datos/proyecto.json: no se edita a mano; se cambia la especificación y se
   vuelve a ejecutar scripts/iniciar.mjs.

   Escenario: Sede principal · doble ISP con SD-WAN · v3.1 · 2026-12-11
   Fuentes:
     · BOM vigente (v3) — tres hojas por vigencia: equipo FG-90G, bundles con UTP y Enterprise, y licencias ATP, UTP y Enterprise por línea. Sin precios en este mapa.
     · Análisis de servicios (v2) — alcance y dimensión en horas de la implementación: 63 h con soporte opcional y 53 h sin él.
     · Documento técnico (v3) — especificaciones del FortiGate 90G, comparación ATP/UTP/Enterprise, alcance de implementación y exclusiones.
     · Topología de la sede (v2) — 3 zonas, 10 nodos y 9 enlaces con su VLAN o puerto.
   ========================================================================== */

const META = {
  marca: "Perímetro",
  lema: "Mapa vivo de red y seguridad",
  escenario: "Sede principal · doble ISP con SD-WAN",
  fabricante: "Fortinet",
  version: "3.1",
  fecha: "2026-12-11",
  repo: "https://github.com/MrCastilloF/atlas-perimetro-doble-isp",
  autor: "MrCastilloF",
  descripcion: "Mapa interactivo del perímetro de la sede: doble ISP con SD-WAN sobre FortiGate 90G, BOM por vigencia (uno, tres y cinco años) con todas las alternativas de licenciamiento, alcance de implementación sin precios y dos riesgos declarados. Versión 3.0.",
  licencia: "MIT"
};

const ZONAS = [
  {
    id: "zn_int",
    nombre: "Internet y servicios FortiGuard",
    corto: "Internet",
    color: "#2563d8",
    x: 40,
    y: 36,
    w: 1200,
    h: 168
  },
  {
    id: "zn_per",
    nombre: "Perímetro de seguridad",
    corto: "Perímetro",
    color: "#b4501c",
    x: 40,
    y: 228,
    w: 1200,
    h: 168
  },
  {
    id: "zn_lan",
    nombre: "LAN interna y segmentos",
    corto: "LAN",
    color: "#0b7d70",
    x: 40,
    y: 420,
    w: 1200,
    h: 264
  }
];

const NODOS = [
  {
    id: "isp1",
    zona: "zn_int",
    icono: "router",
    x: 286,
    y: 140,
    nombre: "ISP 1",
    rol: "Enlace principal por WAN1",
    ficha: [
      ["Puerto", "WAN1"],
      ["Papel", "Enlace principal"],
      ["Gateway", "Por confirmar"],
      ["Ancho de banda", "No suministrado"]
    ]
  },
  {
    id: "isp2",
    zona: "zn_int",
    icono: "router",
    x: 522,
    y: 140,
    nombre: "ISP 2",
    rol: "Respaldo por WAN2",
    ficha: [
      ["Puerto", "WAN2"],
      ["Papel", "Enlace de respaldo"],
      ["Gateway", "Por confirmar"],
      ["Ancho de banda", "No suministrado"]
    ]
  },
  {
    id: "internet",
    zona: "zn_int",
    icono: "globo",
    x: 758,
    y: 140,
    nombre: "Internet",
    rol: "Salida a servicios públicos",
    ficha: [["Rol", "Red pública"], ["Servicios publicados", "No informados"], ["Salida", "NAT en el perímetro"]]
  },
  {
    id: "fortiguard",
    zona: "zn_int",
    icono: "nube",
    x: 994,
    y: 140,
    nombre: "FortiGuard Labs",
    rol: "Firmas y veredictos",
    ficha: [
      ["Bundles", "UTP y Enterprise Protection"],
      ["Agrega UTP", "URL/DNS/video · antispam · anti-botnet y C2"],
      ["Agrega Enterprise", "DLP · malware con IA · IoT · Security Rating · Shadow AI"],
      ["Consumo", "Suscripción por años"]
    ]
  },
  {
    id: "fw",
    zona: "zn_per",
    icono: "escudo",
    x: 640,
    y: 332,
    nombre: "FortiGate 90G",
    rol: "SD-WAN, política, IPS",
    ficha: [
      ["Plataforma", "FortiGate 90G (FG-90G)"],
      ["Interfaces LAN", "8 × GE RJ45"],
      ["Interfaces WAN", "2 × 10GE RJ45 / SFP+ compartidos"],
      ["IPS", "4,5 Gbps · tráfico empresarial"],
      ["NGFW", "2,5 Gbps · tráfico empresarial"],
      ["Licenciamiento", "ATP · UTP · Enterprise, 1/3/5 años"],
      ["Recomendado", "Enterprise Protection 3 años"],
      ["FortiGate 80F", "Fuera de la oferta: fin de ciclo comercial"],
      ["Alta disponibilidad", "No incluida — ver R1"]
    ],
    riesgo: "R1"
  },
  {
    id: "sw",
    zona: "zn_lan",
    icono: "switch",
    x: 286,
    y: 524,
    nombre: "Switch LAN L2/L3",
    rol: "Núcleo de acceso de 4 VLAN",
    ficha: [
      ["Capa", "L2 / L3"],
      ["VLAN", "10 · 20 · 30 · 40"],
      ["Marca y modelo", "Por confirmar"],
      ["Enlace al perímetro", "Troncal 1G"]
    ]
  },
  {
    id: "usuarios",
    zona: "zn_lan",
    icono: "usuarios",
    x: 522,
    y: 524,
    nombre: "Usuarios",
    rol: "Puestos de la VLAN 10",
    ficha: [["Segmento", "VLAN 10"], ["Cantidad", "No suministrada"]]
  },
  {
    id: "servidores",
    zona: "zn_lan",
    icono: "servidor",
    x: 758,
    y: 524,
    nombre: "Servidores",
    rol: "Aplicaciones internas",
    ficha: [["Segmento", "VLAN 20"], ["Inventario", "No suministrado"]]
  },
  {
    id: "wifi",
    zona: "zn_lan",
    icono: "ap",
    x: 994,
    y: 524,
    nombre: "Wi-Fi / APs",
    rol: "SSID corporativo",
    ficha: [["Segmento", "VLAN 30"], ["SSID", "Corporativo"], ["Modelo de AP", "Por confirmar"]]
  },
  {
    id: "iot",
    zona: "zn_lan",
    icono: "equipo",
    x: 640,
    y: 620,
    nombre: "Invitados / IoT",
    rol: "Invitados e IoT",
    ficha: [["Segmento", "VLAN 40 (propuesta)"], ["Riesgo", "Sin aislamiento — ver R2"], ["Cantidad", "No suministrada"]],
    riesgo: "R2"
  }
];

const ENLACES = [
  {
    de: "isp1",
    a: "fw",
    tipo: "wan",
    etiqueta: "WAN1"
  },
  {
    de: "isp2",
    a: "fw",
    tipo: "wan",
    etiqueta: "WAN2"
  },
  {
    de: "fw",
    a: "internet",
    tipo: "internet",
    etiqueta: "salida NAT"
  },
  {
    de: "fw",
    a: "fortiguard",
    tipo: "nube",
    etiqueta: "firmas y veredictos"
  },
  {
    de: "fw",
    a: "sw",
    tipo: "trunk",
    etiqueta: "troncal 1G"
  },
  {
    de: "sw",
    a: "usuarios",
    tipo: "lan",
    etiqueta: "VLAN 10"
  },
  {
    de: "sw",
    a: "servidores",
    tipo: "lan",
    etiqueta: "VLAN 20"
  },
  {
    de: "sw",
    a: "wifi",
    tipo: "lan",
    etiqueta: "VLAN 30"
  },
  {
    de: "sw",
    a: "iot",
    tipo: "lan",
    etiqueta: "VLAN 40"
  }
];

const TIPOS_ENLACE = {
  wan: {
    nombre: "WAN / ISP",
    color: "#b4501c"
  },
  internet: {
    nombre: "Salida a Internet",
    color: "#2563d8"
  },
  trunk: {
    nombre: "Troncal / agregación",
    color: "#7a55d6"
  },
  nube: {
    nombre: "Servicio en nube",
    color: "#0f8fc0"
  },
  lan: {
    nombre: "Acceso / VLAN",
    color: "#0b7d70"
  }
};

const RIESGOS = [
  {
    id: "R1",
    titulo: "Equipo único, sin alta disponibilidad",
    texto: "Un solo FortiGate es punto único de falla. El alcance no incluye HA; si se requiere continuidad ante falla del equipo, debe cotizarse un segundo FortiGate y su clúster. La exclusión consta en el documento técnico vigente.",
    nodos: ["fw"]
  },
  {
    id: "R2",
    titulo: "Invitados e IoT en la misma LAN",
    texto: "Invitados y dispositivos IoT comparten la red interna. Se propone segmentarlos en la VLAN 40 con políticas de aislamiento hacia servidores y usuarios.",
    nodos: ["iot"]
  }
];

const BOM = [
  {
    n: 1,
    equipo: "FortiGate 90G",
    sku: "FG-90G",
    desc: "NGFW de escritorio: 8 puertos GE RJ45 y 2 puertos WAN 10GE RJ45/SFP+ compartidos",
    cant: 1,
    tipo: "hardware"
  },
  {
    n: 2,
    equipo: "Bundle FortiGate 90G + FortiCare + UTP",
    sku: "FG-90G-BDL-950-12",
    desc: "Equipo, FortiCare Premium y FortiGuard UTP por 12 meses. Alternativa al equipo solo; no se suma al resto",
    cant: 1,
    tipo: "servicio",
    alternativa: true
  },
  {
    n: 3,
    equipo: "Bundle FortiGate 90G + FortiCare + Enterprise",
    sku: "FG-90G-BDL-809-12",
    desc: "Equipo, FortiCare Premium y Enterprise Protection por 12 meses. Alternativa al equipo solo; no se suma al resto",
    cant: 1,
    tipo: "servicio",
    alternativa: true
  },
  {
    n: 4,
    equipo: "Licencia ATP",
    sku: "FC-10-0090G-928-02-12",
    desc: "Advanced Threat Protection por 12 meses: IPS, antimalware, control de aplicaciones y FortiCare Premium. Licencia sin equipo",
    cant: 1,
    tipo: "servicio",
    alternativa: true
  },
  {
    n: 5,
    equipo: "Licencia UTP",
    sku: "FC-10-0090G-950-02-12",
    desc: "Unified Threat Protection por 12 meses: ATP más filtrado URL/DNS/video, antispam, anti-botnet y C2. Licencia sin equipo",
    cant: 1,
    tipo: "servicio",
    alternativa: true
  },
  {
    n: 6,
    equipo: "Licencia Enterprise Protection",
    sku: "FC-10-0090G-809-02-12",
    desc: "Enterprise Protection por 12 meses: UTP más DLP, malware con IA, IoT Security, Security Rating y Shadow AI. Licencia sin equipo",
    cant: 1,
    tipo: "servicio",
    alternativa: true
  },
  {
    n: 7,
    equipo: "Servicios de implementación",
    sku: "No aplica",
    desc: "Levantamiento y diseño, registro y activación, instalación física, SD-WAN de doble ISP, perfiles de seguridad, migración, pruebas, documentación y transferencia; 63 h con la bolsa de soporte opcional y 53 h sin ella",
    cant: 1,
    tipo: "servicio"
  }
];

const ESCENARIOS = [
  {
    id: "vigencia-12",
    nombre: "1 año",
    nota: "Vigencia corta del BOM vigente; el licenciamiento no cambia la topología.",
    bom: [
      {
        n: 1,
        equipo: "FortiGate 90G",
        sku: "FG-90G",
        desc: "NGFW de escritorio: 8 puertos GE RJ45 y 2 puertos WAN 10GE RJ45/SFP+ compartidos",
        cant: 1,
        tipo: "hardware"
      },
      {
        n: 2,
        equipo: "Bundle FortiGate 90G + FortiCare + UTP",
        sku: "FG-90G-BDL-950-12",
        desc: "Equipo, FortiCare Premium y FortiGuard UTP por 12 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 3,
        equipo: "Bundle FortiGate 90G + FortiCare + Enterprise",
        sku: "FG-90G-BDL-809-12",
        desc: "Equipo, FortiCare Premium y Enterprise Protection por 12 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 4,
        equipo: "Licencia ATP",
        sku: "FC-10-0090G-928-02-12",
        desc: "Advanced Threat Protection por 12 meses: IPS, antimalware, control de aplicaciones y FortiCare Premium. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 5,
        equipo: "Licencia UTP",
        sku: "FC-10-0090G-950-02-12",
        desc: "Unified Threat Protection por 12 meses: ATP más filtrado URL/DNS/video, antispam, anti-botnet y C2. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 6,
        equipo: "Licencia Enterprise Protection",
        sku: "FC-10-0090G-809-02-12",
        desc: "Enterprise Protection por 12 meses: UTP más DLP, malware con IA, IoT Security, Security Rating y Shadow AI. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 7,
        equipo: "Servicios de implementación",
        sku: "No aplica",
        desc: "Levantamiento y diseño, registro y activación, instalación física, SD-WAN de doble ISP, perfiles de seguridad, migración, pruebas, documentación y transferencia; 63 h con la bolsa de soporte opcional y 53 h sin ella",
        cant: 1,
        tipo: "servicio"
      }
    ]
  },
  {
    id: "vigencia-36",
    nombre: "3 años",
    nota: "Vigencia recomendada por el documento técnico con Enterprise Protection.",
    bom: [
      {
        n: 1,
        equipo: "FortiGate 90G",
        sku: "FG-90G",
        desc: "NGFW de escritorio: 8 puertos GE RJ45 y 2 puertos WAN 10GE RJ45/SFP+ compartidos",
        cant: 1,
        tipo: "hardware"
      },
      {
        n: 2,
        equipo: "Bundle FortiGate 90G + FortiCare + UTP",
        sku: "FG-90G-BDL-950-36",
        desc: "Equipo, FortiCare Premium y FortiGuard UTP por 36 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 3,
        equipo: "Bundle FortiGate 90G + FortiCare + Enterprise",
        sku: "FG-90G-BDL-809-36",
        desc: "Equipo, FortiCare Premium y Enterprise Protection por 36 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 4,
        equipo: "Licencia ATP",
        sku: "FC-10-0090G-928-02-36",
        desc: "Advanced Threat Protection por 36 meses: IPS, antimalware, control de aplicaciones y FortiCare Premium. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 5,
        equipo: "Licencia UTP",
        sku: "FC-10-0090G-950-02-36",
        desc: "Unified Threat Protection por 36 meses: ATP más filtrado URL/DNS/video, antispam, anti-botnet y C2. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 6,
        equipo: "Licencia Enterprise Protection",
        sku: "FC-10-0090G-809-02-36",
        desc: "Enterprise Protection por 36 meses: UTP más DLP, malware con IA, IoT Security, Security Rating y Shadow AI. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 7,
        equipo: "Servicios de implementación",
        sku: "No aplica",
        desc: "Levantamiento y diseño, registro y activación, instalación física, SD-WAN de doble ISP, perfiles de seguridad, migración, pruebas, documentación y transferencia; 63 h con la bolsa de soporte opcional y 53 h sin ella",
        cant: 1,
        tipo: "servicio"
      }
    ]
  },
  {
    id: "vigencia-60",
    nombre: "5 años",
    nota: "Vigencia larga del BOM vigente; el licenciamiento no cambia la topología.",
    bom: [
      {
        n: 1,
        equipo: "FortiGate 90G",
        sku: "FG-90G",
        desc: "NGFW de escritorio: 8 puertos GE RJ45 y 2 puertos WAN 10GE RJ45/SFP+ compartidos",
        cant: 1,
        tipo: "hardware"
      },
      {
        n: 2,
        equipo: "Bundle FortiGate 90G + FortiCare + UTP",
        sku: "FG-90G-BDL-950-60",
        desc: "Equipo, FortiCare Premium y FortiGuard UTP por 60 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 3,
        equipo: "Bundle FortiGate 90G + FortiCare + Enterprise",
        sku: "FG-90G-BDL-809-60",
        desc: "Equipo, FortiCare Premium y Enterprise Protection por 60 meses. Alternativa al equipo solo; no se suma al resto",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 4,
        equipo: "Licencia ATP",
        sku: "FC-10-0090G-928-02-60",
        desc: "Advanced Threat Protection por 60 meses: IPS, antimalware, control de aplicaciones y FortiCare Premium. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 5,
        equipo: "Licencia UTP",
        sku: "FC-10-0090G-950-02-60",
        desc: "Unified Threat Protection por 60 meses: ATP más filtrado URL/DNS/video, antispam, anti-botnet y C2. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 6,
        equipo: "Licencia Enterprise Protection",
        sku: "FC-10-0090G-809-02-60",
        desc: "Enterprise Protection por 60 meses: UTP más DLP, malware con IA, IoT Security, Security Rating y Shadow AI. Licencia sin equipo",
        cant: 1,
        tipo: "servicio",
        alternativa: true
      },
      {
        n: 7,
        equipo: "Servicios de implementación",
        sku: "No aplica",
        desc: "Levantamiento y diseño, registro y activación, instalación física, SD-WAN de doble ISP, perfiles de seguridad, migración, pruebas, documentación y transferencia; 63 h con la bolsa de soporte opcional y 53 h sin ella",
        cant: 1,
        tipo: "servicio"
      }
    ]
  }
];

const ALCANCE_ENTERPRISE = {
  titulo: "Alcance Enterprise (detalle)",
  lead: "Enterprise Protection incluye la base ATP y todo lo que agrega UTP; además suma los servicios exclusivos marcados en la tabla.",
  nota: "La descripción del SKU de Enterprise incluye además FortiConverter; no figura como fila de esta tabla comparativa.",
  filas: [
    {
      servicio: "FortiCare Premium (soporte 24×7)",
      atp: true,
      utp: true,
      enterprise: true
    },
    {
      servicio: "IPS",
      atp: true,
      utp: true,
      enterprise: true
    },
    {
      servicio: "Antivirus y sandbox en la nube",
      atp: true,
      utp: true,
      enterprise: true
    },
    {
      servicio: "Control de aplicaciones y CASB en línea",
      atp: true,
      utp: true,
      enterprise: true
    },
    {
      servicio: "Filtrado URL, DNS y video",
      atp: false,
      utp: true,
      enterprise: true
    },
    {
      servicio: "Anti-spam",
      atp: false,
      utp: true,
      enterprise: true
    },
    {
      servicio: "Anti-botnet y C2",
      atp: false,
      utp: true,
      enterprise: true
    },
    {
      servicio: "DLP",
      atp: false,
      utp: false,
      enterprise: true
    },
    {
      servicio: "Prevención de malware con IA en línea",
      atp: false,
      utp: false,
      enterprise: true
    },
    {
      servicio: "Detección de IoT y correlación de vulnerabilidades",
      atp: false,
      utp: false,
      enterprise: true
    },
    {
      servicio: "Security Rating (monitoreo de superficie de ataque)",
      atp: false,
      utp: false,
      enterprise: true
    },
    {
      servicio: "Gobierno de Shadow AI",
      atp: false,
      utp: false,
      enterprise: true
    }
  ]
};

const RESUMEN_CORPORATIVO = {
  titulo: "Resumen corporativo",
  lead: "La sede en una página: plataforma, conectividad, segmentación, licenciamiento e implementación. Sin precios ni datos del cliente.",
  filas: [
    {
      concepto: "Plataforma",
      detalle: "FortiGate 90G (FG-90G): 8 puertos GE RJ45 de LAN y 2 puertos WAN 10GE RJ45/SFP+ compartidos"
    },
    {
      concepto: "Conectividad",
      detalle: "Doble ISP en una sola zona SD-WAN: WAN1 principal y WAN2 de respaldo, con Performance SLA y reglas de selección de enlace"
    },
    {
      concepto: "Segmentación",
      detalle: "VLAN 10 usuarios · 20 servidores · 30 Wi-Fi · 40 invitados/IoT (propuesta sujeta a validación)"
    },
    {
      concepto: "Licenciamiento",
      detalle: "ATP, UTP o Enterprise Protection en 1, 3 o 5 años; recomendado Enterprise Protection a 3 años"
    },
    {
      concepto: "Implementación",
      detalle: "63 horas con la bolsa de soporte opcional y 53 sin ella: diseño, registro y activación, instalación, SD-WAN, perfiles de seguridad, migración, pruebas, documentación y transferencia"
    },
    {
      concepto: "Riesgos declarados",
      detalle: "R1 · Equipo único sin alta disponibilidad. R2 · Invitados e IoT en la misma LAN, por aislar en la VLAN 40"
    },
    {
      concepto: "Alcance de esta demo",
      detalle: "Sin precios, sin datos del cliente ni direcciones IP; lo no suministrado figura como «por confirmar»"
    }
  ]
};

const FILTROS = [
  {
    id: "todo",
    nombre: "Todo el mapa",
    nodos: null
  },
  {
    id: "zn_int",
    nombre: "Internet",
    nodos: ["isp1", "isp2", "internet", "fortiguard"]
  },
  {
    id: "zn_per",
    nombre: "Perímetro",
    nodos: ["fw"]
  },
  {
    id: "zn_lan",
    nombre: "LAN",
    nodos: ["sw", "usuarios", "servidores", "wifi", "iot"]
  },
  {
    id: "riesgos",
    nombre: "Riesgos",
    nodos: ["fw", "iot"]
  }
];

const REMEDIACION = [
  {
    id: "R1",
    titulo: "Equipo único, sin alta disponibilidad",
    causa: "El diseño contempla un FortiGate y ninguna unidad en espera: la falla del equipo deja la sede sin perímetro, sin SD-WAN y sin salida. La alta disponibilidad figura entre las exclusiones del documento vigente.",
    impacto: "Alto",
    prioridad: "Alta",
    accion: "Cotizar un segundo FortiGate 90G con su licenciamiento, configurarlo como par en alta disponibilidad (activo-pasivo) y conectarlo a los dos ISP y al switch LAN.",
    solucion: "Un clúster de dos equipos sincroniza sesiones y configuración: si el activo falla, el pasivo toma el tráfico con las mismas políticas y la misma zona SD-WAN.",
    elementos: [
      "Segundo FortiGate 90G (FG-90G)",
      "Licenciamiento del segundo equipo: por confirmar (ATP, UTP o Enterprise, 1/3/5 años)",
      "Cables de sincronización y puertos dedicados de HA",
      "Prueba de conmutación documentada"
    ],
    criterio: "Apagar el equipo activo en ventana controlada: el pasivo asume el tráfico y la navegación continúa sin reconfigurar políticas.",
    nodos: ["fw"],
    chip: "Par en HA"
  },
  {
    id: "R2",
    titulo: "Invitados e IoT en la misma LAN",
    causa: "Invitados y dispositivos IoT comparten la red interna con usuarios y servidores, sin una política que impida el salto entre segmentos.",
    impacto: "Alto",
    prioridad: "Alta",
    accion: "Ubicar invitados e IoT en la VLAN 40 y crear políticas de aislamiento en el FortiGate: la VLAN 40 solo sale a Internet, sin acceso a la VLAN 10 ni a la VLAN 20.",
    solucion: "Cada segmento queda con su política: un dispositivo de invitados o IoT no alcanza servidores ni puestos, aunque comparta el mismo switch.",
    elementos: [
      "VLAN 40 definida en el switch y en el FortiGate",
      "Políticas de denegación VLAN 40 → VLAN 10 y VLAN 20",
      "SSID de invitados separado del corporativo",
      "Inventario de dispositivos IoT, por confirmar"
    ],
    criterio: "Desde un equipo de la VLAN 40, un ping o una conexión a un servidor de la VLAN 20 no responde; la salida a Internet sí funciona.",
    nodos: ["iot"],
    chip: "VLAN 40 aislada"
  }
];

/* Exportación global: la demo funciona también abriendo index.html sin servidor. */
window.ATLAS = { META, ZONAS, NODOS, ENLACES, TIPOS_ENLACE, RIESGOS, BOM, ESCENARIOS, ALCANCE_ENTERPRISE, RESUMEN_CORPORATIVO, FILTROS, REMEDIACION };
