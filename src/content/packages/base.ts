import type { PackageBase } from "../types";

export const packageBases: PackageBase[] = [
  { id: "sahara-beyond", destination: "morocco", category: "expedition", days: 5, priceUsd: 3200, groupMin: 2, groupMax: 10, image: "saharaCaravan" },
  { id: "edge-of-patagonia", destination: "chile", category: "expedition", days: 7, priceUsd: 5900, groupMin: 2, groupMax: 8, image: "paineHorns" },
  { id: "whispers-of-japan", destination: "japan", category: "cultural", days: 8, priceUsd: 6400, groupMin: 2, groupMax: 10, image: "kyotoStreet" },
  { id: "essence-of-italy", destination: "italy", category: "cultural", days: 6, priceUsd: 4300, groupMin: 2, groupMax: 10, image: "italianStreet" },
  { id: "italian-riviera", destination: "italy", category: "escape", days: 6, priceUsd: 4900, groupMin: 2, groupMax: 6, image: "manarola" },
  { id: "island-of-serenity", destination: "maldives", category: "escape", days: 6, priceUsd: 7800, groupMin: 2, groupMax: 6, image: "overwater" },
  { id: "bali-unwind", destination: "indonesia", category: "retreat", days: 7, priceUsd: 3600, groupMin: 2, groupMax: 10, image: "riceTerraces" },
  { id: "alpine-stillness", destination: "switzerland", category: "retreat", days: 6, priceUsd: 5400, groupMin: 2, groupMax: 8, image: "lauterbrunnen" },
];
