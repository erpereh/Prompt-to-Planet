import type { PlanetSpec } from "@/types/planet";

export const samplePlanets = [
  {
    name: "Virdis Thalassa",
    seed: "virdis-thalassa-ruins",
    type: "oceanic",
    mood: "Haunted emerald storms over endless black water",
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
      "green lightning storms",
      "submerged alien ruins",
      "tidal megafauna",
      "obsidian archipelagos"
    ],
    habitability: 64,
    dangerLevel: 48,
    lore: {
      shortDescription:
        "A storm-wrapped ocean world where green lightning reveals ruins below the waves.",
      history:
        "The planet was once mapped by an unknown maritime civilization. Their towers now stand under kilometers of water, waking only when the equatorial storms charge the sea with emerald light.",
      species: ["reef-scribes", "glass eels", "storm manta colonies"],
      pointsOfInterest: [
        {
          name: "The Drowned Meridian",
          type: "ruin field",
          description:
            "A straight line of black pylons visible during low-orbit lightning strikes.",
          latitude: 4,
          longitude: 118
        },
        {
          name: "Choir Trench",
          type: "abyssal habitat",
          description:
            "A deep ocean trench where native life resonates like radio static.",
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
    mood: "Silent, ceremonial, and lit from below",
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
      "purple auroras",
      "underground cities",
      "ice cathedral ranges",
      "thermal vault gardens"
    ],
    habitability: 37,
    dangerLevel: 31,
    lore: {
      shortDescription:
        "A frozen world with violet skies and a civilization glowing beneath the ice.",
      history:
        "Surface life disappeared after a thousand-year winter. Its descendants built luminous caverns below the mantle ice, using aurora tides as both calendar and power grid.",
      species: ["subglacial archivists", "lantern spores", "white-plate grazers"],
      pointsOfInterest: [
        {
          name: "The Belowlight Capital",
          type: "underground city",
          description:
            "A tiered city visible through translucent ice during polar night.",
          latitude: 67,
          longitude: -12
        },
        {
          name: "Violet Crown",
          type: "aurora belt",
          description:
            "A permanent aurora ring where navigation instruments become unreliable.",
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
    mood: "Brutal, productive, and burning through its own night",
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
      "ash rain",
      "mechanical cities",
      "lava canals",
      "orbital foundry scars"
    ],
    habitability: 9,
    dangerLevel: 93,
    lore: {
      shortDescription:
        "A volcanic industrial planet where machine cities drink heat from open magma veins.",
      history:
        "Ferrum Pyra was converted into a forge-world after surveyors found a mantle rich in programmable metals. Its cities move slowly on rail continents, outrunning eruptions they deliberately trigger.",
      species: ["iron clergy", "slag drones", "heat-tolerant lichen"],
      pointsOfInterest: [
        {
          name: "The Furnace Procession",
          type: "mobile city",
          description:
            "A crawling metropolis surrounded by ash rain and defensive smelter towers.",
          latitude: -8,
          longitude: 33
        },
        {
          name: "Red Switchback",
          type: "lava canal",
          description:
            "An engineered river of lava feeding factories across the dusk hemisphere.",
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
    mood: "Lush, fluorescent, and suspiciously engineered",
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
      "bioluminescent jungles",
      "fluorescent seas",
      "fractured artificial moon",
      "living signal towers"
    ],
    habitability: 72,
    dangerLevel: 57,
    lore: {
      shortDescription:
        "A jungle planet glowing with fluorescent seas under the debris of an artificial moon.",
      history:
        "The moon above Luma Verdant was built, not born. When it fractured, its fragments seeded the planet with engineered spores that now pulse in continent-scale patterns.",
      species: ["orchid navigators", "mirror beetles", "reef-root leviathans"],
      pointsOfInterest: [
        {
          name: "The Singing Canopy",
          type: "biotic transmitter",
          description:
            "A forest that broadcasts harmonic pulses into the broken moon's debris.",
          latitude: 12,
          longitude: 146
        },
        {
          name: "Fluor Sea",
          type: "glowing ocean",
          description:
            "A bright cyan ocean whose tides form symbols visible from orbit.",
          latitude: -19,
          longitude: -68
        }
      ]
    }
  }
] satisfies PlanetSpec[];
