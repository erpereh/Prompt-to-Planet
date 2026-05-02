import type { PlanetSpec } from "@/types/planet";

export const samplePlanets = [
  {
    name: "Virdis Thalassa",
    seed: "virdis-thalassa-ruins",
    type: "oceanic",
    mood: "Tormentas esmeralda inquietantes sobre aguas negras sin fin",
    palette: {
      primary: "#1aa381",
      secondary: "#0b2f56",
      accent: "#a7ff63",
      atmosphere: "#71ffd1",
      ocean: "#03253f",
      clouds: "#b6ffe6"
    },
    terrain: {
      landRatio: 0.18,
      mountainIntensity: 0.44,
      craterDensity: 0.12,
      noiseScale: 4.3
    },
    ocean: {
      enabled: true,
      type: "water",
      coverage: 0.82
    },
    clouds: {
      enabled: true,
      density: 0.76,
      speed: 0.7
    },
    rings: {
      enabled: false
    },
    moons: [
      {
        name: "Keth",
        size: 0.14,
        distance: 3.1
      }
    ],
    features: [
      "tormentas de rayos verdes",
      "ruinas alienigenas sumergidas",
      "megafauna de marea",
      "archipielagos de obsidiana"
    ],
    habitability: 64,
    dangerLevel: 48,
    lore: {
      shortDescription:
        "Un mundo oceanico cubierto de tormentas donde los rayos verdes revelan ruinas bajo las olas.",
      history:
        "El planeta fue cartografiado por una civilizacion maritima desconocida. Sus torres permanecen bajo kilometros de agua y despiertan cuando las tormentas ecuatoriales cargan el mar con luz esmeralda.",
      species: ["escribas de arrecife", "anguilas de cristal", "colonias de mantas de tormenta"],
      pointsOfInterest: [
        {
          name: "El Meridiano Ahogado",
          type: "campo de ruinas",
          description:
            "Una linea recta de pilonos negros visible durante los relampagos de orbita baja.",
          latitude: 4,
          longitude: 118
        },
        {
          name: "Fosa del Coro",
          type: "habitat abisal",
          description:
            "Una fosa oceanica profunda donde la vida nativa resuena como estatica de radio.",
          latitude: -31,
          longitude: -42
        }
      ]
    }
  },
  {
    name: "Orias Veil",
    seed: "orias-veil-aurora",
    type: "ice",
    mood: "Silencioso, ceremonial e iluminado desde abajo",
    palette: {
      primary: "#e4f7ff",
      secondary: "#5a77d6",
      accent: "#c986ff",
      atmosphere: "#8db7ff",
      ocean: "#87d8ff",
      clouds: "#f2fbff"
    },
    terrain: {
      landRatio: 0.48,
      mountainIntensity: 0.82,
      craterDensity: 0.28,
      noiseScale: 6.1
    },
    ocean: {
      enabled: true,
      type: "ice",
      coverage: 0.42
    },
    clouds: {
      enabled: true,
      density: 0.42,
      speed: 0.22
    },
    rings: {
      enabled: true,
      color: "#ba9dff",
      density: 0.44
    },
    moons: [
      {
        name: "Pale Votive",
        size: 0.09,
        distance: 2.7
      },
      {
        name: "Morrow",
        size: 0.18,
        distance: 4.8
      }
    ],
    features: [
      "auroras purpuras",
      "ciudades subterraneas",
      "cordilleras de catedrales de hielo",
      "jardines termales bajo cupulas"
    ],
    habitability: 37,
    dangerLevel: 31,
    lore: {
      shortDescription:
        "Un mundo congelado de cielos violetas con una civilizacion brillando bajo el hielo.",
      history:
        "La vida de superficie desaparecio tras un invierno milenario. Sus descendientes construyeron cavernas luminosas bajo el manto de hielo y usan las mareas de aurora como calendario y red energetica.",
      species: ["archivistas subglaciales", "esporas linterna", "pastadores de placa blanca"],
      pointsOfInterest: [
        {
          name: "Capital Bajoluz",
          type: "ciudad subterranea",
          description:
            "Una ciudad escalonada visible a traves del hielo translucido durante la noche polar.",
          latitude: 67,
          longitude: -12
        },
        {
          name: "Corona Violeta",
          type: "cinturon de aurora",
          description:
            "Un anillo de aurora permanente donde los instrumentos de navegacion se vuelven poco fiables.",
          latitude: 82,
          longitude: 74
        }
      ]
    }
  },
  {
    name: "Ferrum Pyra",
    seed: "ferrum-pyra-industry",
    type: "volcanic",
    mood: "Brutal, productivo y ardiendo durante su propia noche",
    palette: {
      primary: "#76170f",
      secondary: "#151113",
      accent: "#ffb13b",
      atmosphere: "#ff5b2a",
      ocean: "#ff2f12",
      clouds: "#5f5550"
    },
    terrain: {
      landRatio: 0.86,
      mountainIntensity: 0.92,
      craterDensity: 0.84,
      noiseScale: 7.4
    },
    ocean: {
      enabled: true,
      type: "lava",
      coverage: 0.24
    },
    clouds: {
      enabled: true,
      density: 0.86,
      speed: 0.3
    },
    rings: {
      enabled: false
    },
    moons: [
      {
        name: "Cinder Relay",
        size: 0.16,
        distance: 3.6,
        broken: true
      }
    ],
    features: [
      "lluvia de ceniza",
      "ciudades mecanicas",
      "canales de lava",
      "cicatrices de fundicion orbital"
    ],
    habitability: 9,
    dangerLevel: 93,
    lore: {
      shortDescription:
        "Un planeta volcanico industrial donde ciudades maquina beben calor de venas de magma abiertas.",
      history:
        "Ferrum Pyra fue convertido en mundo-forja tras descubrirse un manto rico en metales programables. Sus ciudades avanzan lentamente sobre continentes de railes, escapando de erupciones que ellas mismas provocan.",
      species: ["clero de hierro", "drones de escoria", "liquen termorresistente"],
      pointsOfInterest: [
        {
          name: "La Procesion del Horno",
          type: "ciudad movil",
          description:
            "Una metropolis reptante rodeada de lluvia de ceniza y torres de fundicion defensivas.",
          latitude: -8,
          longitude: 33
        },
        {
          name: "Zigzag Rojo",
          type: "canal de lava",
          description:
            "Un rio de lava disenado para alimentar fabricas a traves del hemisferio crepuscular.",
          latitude: 21,
          longitude: -101
        }
      ]
    }
  },
  {
    name: "Luma Verdant",
    seed: "luma-verdant-fractured-moon",
    type: "jungle",
    mood: "Frondoso, fluorescente y sospechosamente disenado",
    palette: {
      primary: "#24c86a",
      secondary: "#082f37",
      accent: "#eaff4c",
      atmosphere: "#5affc8",
      ocean: "#18ffd7",
      clouds: "#d3ffe8"
    },
    terrain: {
      landRatio: 0.62,
      mountainIntensity: 0.58,
      craterDensity: 0.1,
      noiseScale: 4.6
    },
    ocean: {
      enabled: true,
      type: "glowing_ocean",
      coverage: 0.42
    },
    clouds: {
      enabled: true,
      density: 0.56,
      speed: 0.66
    },
    rings: {
      enabled: true,
      color: "#d8ff65",
      density: 0.42
    },
    moons: [
      {
        name: "Aster Rupt",
        size: 0.3,
        distance: 4.35,
        broken: true
      }
    ],
    features: [
      "junglas bioluminiscentes",
      "mares fluorescentes",
      "luna artificial fracturada",
      "torres de senal vivientes"
    ],
    habitability: 72,
    dangerLevel: 57,
    lore: {
      shortDescription:
        "Un planeta selvatico que brilla con mares fluorescentes bajo los restos de una luna artificial.",
      history:
        "La luna sobre Luma Verdant fue construida, no nacida. Al fracturarse, sus fragmentos sembraron el planeta con esporas disenadas que ahora pulsan en patrones de escala continental.",
      species: ["navegantes orquidea", "escarabajos espejo", "leviatanes raiz-arrecife"],
      pointsOfInterest: [
        {
          name: "El Dosel Cantor",
          type: "transmisor biotico",
          description:
            "Un bosque que emite pulsos armonicos hacia los restos de la luna rota.",
          latitude: 12,
          longitude: 146
        },
        {
          name: "Mar Fluor",
          type: "oceano brillante",
          description:
            "Un oceano cian brillante cuyas mareas forman simbolos visibles desde la orbita.",
          latitude: -19,
          longitude: -68
        }
      ]
    }
  }
] satisfies PlanetSpec[];
