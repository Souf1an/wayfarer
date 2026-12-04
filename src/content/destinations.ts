import type { ImageKey } from "./images";
import type { DestinationId, Localized } from "./types";

interface Destination {
  id: DestinationId;
  image: ImageKey;
  detail: ImageKey;
  name: Localized;
  country: Localized;
  description: Localized;
}

export const destinations: Destination[] = [
  {
    id: "morocco", image: "saharaDunes", detail: "kasbah",
    name: { fr: "Le Sahara", en: "The Sahara", ar: "الصحراء الكبرى" },
    country: { fr: "Maroc", en: "Morocco", ar: "المغرب" },
    description: {
      fr: "Au sud de l’Atlas, la route descend des cols vers les palmeraies, puis s’arrête là où le sable commence. On y mesure le temps à la longueur des ombres.",
      en: "South of the Atlas, the road drops from high passes into palm valleys and ends where the sand begins. Time here is measured by the length of shadows.",
      ar: "جنوب الأطلس تنحدر الطريق من الممرات العالية إلى واحات النخيل، وتنتهي حيث تبدأ الرمال. هنا يُقاس الوقت بطول الظلال.",
    },
  },
  {
    id: "chile", image: "paineLake", detail: "paineHikers",
    name: { fr: "La Patagonie", en: "Patagonia", ar: "باتاغونيا" },
    country: { fr: "Chili", en: "Chile", ar: "تشيلي" },
    description: {
      fr: "Granit, glaciers et un vent qui change tout en une heure. Une terre immense qui demande de bonnes chaussures et rend la fatigue au centuple.",
      en: "Granite, glaciers and a wind that rewrites the day within an hour. A vast country that asks for good boots and repays every tired step.",
      ar: "غرانيت وأنهار جليدية ورياح تغيّر ملامح اليوم في ساعة. أرض شاسعة تتطلب حذاءً متيناً وتكافئ كل خطوة متعبة.",
    },
  },
  {
    id: "japan", image: "kyotoDusk", detail: "tokyoAlley",
    name: { fr: "Kyoto et Tokyo", en: "Kyoto and Tokyo", ar: "كيوتو وطوكيو" },
    country: { fr: "Japon", en: "Japan", ar: "اليابان" },
    description: {
      fr: "Une ville garde le silence des jardins de mousse, l’autre ne s’éteint jamais. C’est en passant de l’une à l’autre que le Japon se comprend.",
      en: "One city keeps the hush of moss gardens, the other never switches off. Japan makes sense somewhere on the line between them.",
      ar: "مدينة تحفظ سكون حدائق الطحالب، وأخرى لا تنطفئ أبداً. وبين الاثنتين تُفهم اليابان.",
    },
  },
  {
    id: "italy", image: "venice", detail: "vernazza",
    name: { fr: "Collines et rivages", en: "Hill towns and coast", ar: "البلدات والساحل" },
    country: { fr: "Italie", en: "Italy", ar: "إيطاليا" },
    description: {
      fr: "Des places de pierre au parfum de basilic, des villages accrochés à la falaise. L’Italie se découvre à table autant que dans ses rues.",
      en: "Stone squares smelling of basil, villages pinned to the cliffs. Italy is learned at the table as much as in its streets.",
      ar: "ساحات حجرية يفوح منها الريحان، وقرى معلقة على المنحدرات. إيطاليا تُكتشف على المائدة بقدر ما تُكتشف في شوارعها.",
    },
  },
  {
    id: "maldives", image: "atoll", detail: "beach",
    name: { fr: "Les atolls", en: "The atolls", ar: "الجزر المرجانية" },
    country: { fr: "Maldives", en: "Maldives", ar: "المالديف" },
    description: {
      fr: "Un anneau de sable, un lagon peu profond et très peu d’obligations. L’endroit où l’on cesse enfin de regarder l’heure.",
      en: "A ring of sand, a shallow lagoon and very little that must be done. The place where you finally stop checking the time.",
      ar: "حلقة من الرمل وبحيرة ضحلة وقليل جداً من الالتزامات. المكان الذي تتوقف فيه أخيراً عن النظر إلى الساعة.",
    },
  },
  {
    id: "indonesia", image: "baliTemple", detail: "riceTerraces",
    name: { fr: "Bali", en: "Bali", ar: "بالي" },
    country: { fr: "Indonésie", en: "Indonesia", ar: "إندونيسيا" },
    description: {
      fr: "Rizières irriguées, offrandes au seuil des maisons, forêt chaude après la pluie. Une île qui donne naturellement un autre rythme.",
      en: "Irrigated terraces, offerings on doorsteps, warm forest after rain. An island that sets a different pace without being asked.",
      ar: "مدرجات مروية وقرابين على العتبات وغابة دافئة بعد المطر. جزيرة تفرض إيقاعاً مختلفاً دون أن تطلب.",
    },
  },
  {
    id: "switzerland", image: "alpineMeadow", detail: "lauterbrunnen",
    name: { fr: "Les Alpes", en: "The Alps", ar: "جبال الألب" },
    country: { fr: "Suisse", en: "Switzerland", ar: "سويسرا" },
    description: {
      fr: "Alpages, lacs froids et trains qui montent sans se presser. L’air y est assez clair pour remettre les idées en ordre.",
      en: "High pastures, cold lakes and trains that climb without hurry. The air is clear enough to put your thoughts back in order.",
      ar: "مراعٍ عالية وبحيرات باردة وقطارات تصعد على مهل. هواء من الصفاء ما يعيد ترتيب الأفكار.",
    },
  },
];
