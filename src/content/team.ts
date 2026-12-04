import type { ImageKey } from "./images";
import type { Localized } from "./types";

/** Fictional people. They are shown with places, not with stock portraits of strangers. */
export const team: { id: string; image: ImageKey; name: Localized; role: Localized; bio: Localized }[] = [
  {
    id: "camille", image: "venice",
    name: { fr: "Camille Aubert", en: "Camille Aubert", ar: "كامي أوبير" },
    role: { fr: "Fondation et direction des voyages", en: "Founder and journey director", ar: "التأسيس وإدارة الرحلات" },
    bio: {
      fr: "Dessine le rythme de chaque itinéraire et retire plus d’étapes qu’elle n’en ajoute.",
      en: "Shapes the rhythm of every itinerary and removes more stops than she adds.",
      ar: "ترسم إيقاع كل برنامج، وتحذف من المحطات أكثر مما تضيف.",
    },
  },
  {
    id: "yassine", image: "kasbah",
    name: { fr: "Yassine El Amrani", en: "Yassine El Amrani", ar: "ياسين العمراني" },
    role: { fr: "Expéditions et partenaires de terrain", en: "Expeditions and field partners", ar: "البعثات والشركاء الميدانيون" },
    bio: {
      fr: "Prépare les routes de désert et de montagne, avec toujours un plan pour le mauvais temps.",
      en: "Plans the desert and mountain routes, always with an answer for bad weather.",
      ar: "يخطط مسارات الصحراء والجبل، ولديه دائماً بديل للطقس السيئ.",
    },
  },
  {
    id: "mika", image: "kyotoStreet",
    name: { fr: "Mika Tanaka", en: "Mika Tanaka", ar: "ميكا تاناكا" },
    role: { fr: "Programmes culturels", en: "Cultural programmes", ar: "البرامج الثقافية" },
    bio: {
      fr: "Cherche les ateliers, les tables et les hôtes qui donnent du sens à une visite.",
      en: "Finds the workshops, tables and hosts that give a visit its meaning.",
      ar: "تبحث عن الورشات والموائد والمضيفين الذين يمنحون الزيارة معناها.",
    },
  },
  {
    id: "lea", image: "terraceRoom",
    name: { fr: "Léa Morel", en: "Léa Morel", ar: "ليا موريل" },
    role: { fr: "Relation voyageurs et hébergements", en: "Guest care and stays", ar: "خدمة المسافرين والإقامة" },
    bio: {
      fr: "Choisit les chambres, répond aux questions et reste joignable pendant le séjour.",
      en: "Chooses the rooms, answers the questions and stays reachable while you travel.",
      ar: "تختار الغرف وتجيب عن الأسئلة وتبقى على تواصل أثناء رحلتك.",
    },
  },
];
