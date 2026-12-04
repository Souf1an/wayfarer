import type { Locale } from "@/i18n/routing";
import type { ImageView, Localized } from "./types";

/**
 * Every photograph on the site. All are served from the Unsplash CDN under the
 * Unsplash License (free commercial use, attribution not required).
 */
function photo(id: string, en: string, fr: string, ar: string, position?: string) {
  return {
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=max&w=2400&q=80`,
    alt: { en, fr, ar } as Localized,
    position,
  };
}

export const images = {
  heroPeaks: photo("1506905925346-21bda4d32df4", "Mountain peaks rising above a sea of cloud at sunset", "Sommets émergeant d’une mer de nuages au coucher du soleil", "قمم جبلية فوق بحر من الغيوم عند الغروب"),
  saharaCaravan: photo("1489493585363-d69421e0edd3", "A camel caravan crossing orange Saharan dunes", "Une caravane de dromadaires traversant les dunes orangées du Sahara", "قافلة جمال تعبر الكثبان البرتقالية في الصحراء"),
  saharaDunes: photo("1542401886-65d6c61db217", "Soft red dunes under a hazy desert sky", "Dunes rousses sous un ciel de désert voilé", "كثبان حمراء ناعمة تحت سماء صحراوية ضبابية"),
  saharaSteps: photo("1473580044384-7ba9967e16a0", "Footprints across rippled sand in low sun", "Des empreintes sur le sable ridé, soleil bas", "آثار أقدام على رمال متموجة والشمس منخفضة"),
  kasbah: photo("1489749798305-4fea3ae63d43", "An earthen kasbah above a palm grove in southern Morocco", "Une kasbah en terre dominant une palmeraie du sud marocain", "قصبة طينية تطل على واحة نخيل في جنوب المغرب"),
  fountain: photo("1539020140153-e479b8c22e70", "Moroccan zellige tilework and carved plaster fountains", "Fontaines marocaines en zellige et plâtre sculpté", "نوافير مغربية بالزليج والجبس المنقوش"),
  paineLake: photo("1478827387698-1527781a4887", "The Paine massif above a turquoise lake in Chilean Patagonia", "Le massif du Paine au-dessus d’un lac turquoise en Patagonie chilienne", "كتلة باين الجبلية فوق بحيرة فيروزية في باتاغونيا التشيلية"),
  paineHorns: photo("1544198365-f5d60b6d8190", "Granite horns of Torres del Paine lit by evening sun", "Les cornes de granit de Torres del Paine au soleil du soir", "قرون الغرانيت في توريس ديل باين تحت شمس المساء"),
  paineHikers: photo("1551632811-561732d1e306", "Two hikers on a trail toward snow-covered Patagonian peaks", "Deux randonneurs sur un sentier vers les sommets enneigés de Patagonie", "متنزهان على درب نحو قمم باتاغونيا المكسوة بالثلج"),
  kyotoStreet: photo("1493976040374-85c8e12f0c0e", "A lane of wooden townhouses leading to a pagoda in Kyoto", "Une ruelle de maisons en bois menant à une pagode à Kyoto", "زقاق من البيوت الخشبية يقود إلى معبد في كيوتو"),
  kyotoDusk: photo("1545569341-9eb8b30979d9", "Kiyomizu pagoda above autumn trees at dusk", "La pagode de Kiyomizu au-dessus des arbres d’automne au crépuscule", "باغودا كيوميزو فوق أشجار الخريف عند الشفق"),
  japanShop: photo("1480796927426-f609979314bd", "An old wooden shopfront with bicycles in Japan", "Une devanture ancienne en bois et des vélos au Japon", "واجهة متجر خشبي قديم مع دراجات في اليابان"),
  tokyoAlley: photo("1528360983277-13d401cdc186", "A lantern-lit Tokyo alley at night", "Une ruelle de Tokyo éclairée de lanternes la nuit", "زقاق في طوكيو تضيئه الفوانيس ليلاً"),
  venice: photo("1498307833015-e7b400441eb8", "Venetian palazzi along the water in pink evening light", "Palais vénitiens au bord de l’eau dans la lumière rose du soir", "قصور البندقية على الماء في ضوء المساء الوردي"),
  italianStreet: photo("1515859005217-8a1f08870f59", "A narrow Italian street with painted walls and a scooter", "Une ruelle italienne aux façades colorées et un scooter", "شارع إيطالي ضيق بجدران ملونة ودراجة نارية"),
  pasta: photo("1551183053-bf91a1d81141", "A bowl of ribbon pasta with slow-cooked ragù", "Un plat de pâtes fraîches au ragù mijoté", "طبق معكرونة طازجة مع صلصة اللحم المطهوة ببطء"),
  vernazza: photo("1499678329028-101435549a4e", "The village of Vernazza on its headland at dusk", "Le village de Vernazza sur son promontoire au crépuscule", "قرية فيرناتزا على رأسها الصخري عند الغروب"),
  manarola: photo("1516483638261-f4dbaf036963", "Coloured houses of Manarola stacked above the sea", "Les maisons colorées de Manarola étagées au-dessus de la mer", "بيوت مانارولا الملونة فوق البحر"),
  atoll: photo("1540202404-a2f29016b523", "A Maldivian sandbank with villas reaching into a turquoise lagoon", "Un banc de sable des Maldives et ses villas sur le lagon turquoise", "شاطئ رملي في المالديف وفلل تمتد في بحيرة فيروزية"),
  overwater: photo("1590523277543-a94d2e4eb00b", "Thatched overwater villas in a clear lagoon", "Villas sur pilotis au toit de chaume dans un lagon limpide", "فلل فوق الماء بأسقف من القش في بحيرة صافية"),
  beach: photo("1507525428034-b723cf961d3e", "A gentle wave on a pale beach at sunrise", "Une vague douce sur une plage claire au lever du soleil", "موجة هادئة على شاطئ فاتح عند الشروق"),
  riceTerraces: photo("1555400038-63f5ba517a47", "Layered green rice terraces among palms in Bali", "Rizières en terrasses entre les palmiers à Bali", "مدرجات أرز خضراء بين أشجار النخيل في بالي"),
  baliTemple: photo("1537996194471-e657df975ab4", "A tiered Balinese temple reflected in a still lake", "Un temple balinais à étages reflété sur un lac immobile", "معبد بالي متعدد الطبقات ينعكس على بحيرة ساكنة"),
  woodRoom: photo("1611892440504-42a792e24d32", "A warm timber bedroom opening onto a tropical garden", "Une chambre en bois chaleureuse ouverte sur un jardin tropical", "غرفة نوم خشبية دافئة تطل على حديقة استوائية"),
  lauterbrunnen: photo("1530122037265-a5f1f91d3b99", "Chalets in the Lauterbrunnen valley beneath sheer cliffs", "Des chalets dans la vallée de Lauterbrunnen sous les falaises", "أكواخ في وادي لاوتربرونن تحت منحدرات شاهقة"),
  alpineMeadow: photo("1527668752968-14dc70a27c95", "A Swiss mountain meadow and lake below snowy peaks", "Alpage et lac suisses au pied de sommets enneigés", "مرج وبحيرة سويسرية تحت قمم ثلجية"),
  boat: photo("1476514525535-07fb3b4ae5f1", "The bow of a wooden boat on a mountain lake", "La proue d’une barque en bois sur un lac de montagne", "مقدمة قارب خشبي في بحيرة جبلية"),
  terraceRoom: photo("1445019980597-93fa8acb246c", "Two loungers on a terrace facing the hills in evening light", "Deux transats sur une terrasse face aux collines le soir", "كرسيان على شرفة تواجه التلال في ضوء المساء"),
  table: photo("1414235077428-338989a2e8c0", "A set restaurant table with a plated dish and glasses", "Une table dressée avec une assiette et des verres", "مائدة مطعم معدّة بطبق وكؤوس"),
  fieldNotes: photo("1488646953014-85cb44e25828", "A map, notebook and camera laid out for trip planning", "Carte, carnet et appareil photo pour préparer un voyage", "خريطة ودفتر وكاميرا لتخطيط رحلة"),
} as const;

export type ImageKey = keyof typeof images;

export function getImage(key: ImageKey, locale: Locale): ImageView {
  const image = images[key];
  return { src: image.src, alt: image.alt[locale], position: image.position };
}
