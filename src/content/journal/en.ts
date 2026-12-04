import type { ArticleId, ArticleText } from "../types";

export const en: Record<ArticleId, ArticleText> = {
  sahara: {
    title: "Finding stillness in the Moroccan Sahara",
    intro: "The desert is not silent. It is simply quiet enough that you start to hear what is left.",
    category: "Landscapes",
    body: [
      { paragraphs: [
        "People arrive at the edge of the dunes still talking at road speed. There has been a pass to cross, a long afternoon of palm valleys, a driver’s playlist. Then the engine stops, someone hands you the lead rope of a camel, and the conversation thins out without anyone deciding that it should.",
        "What replaces it is not nothing. Sand moves against sand with a dry hiss. A strap creaks. Far off, a pot lid settles. After an hour you can tell the direction of the wind by which ear is colder.",
      ] },
      { heading: "The hour after sunset", paragraphs: [
        "Photographs favour the moment the dunes turn copper. We would argue for the twenty minutes that follow, when the colour drains out and the shapes stay. Without shadow it is hard to judge distance; a ridge that looked a morning’s walk away turns out to be next to your tent.",
        "Camp bread is baked in the ash and sand under the fire, brushed off, and broken by hand. It tastes faintly of smoke. Nobody is in a hurry to finish.",
      ] },
      { heading: "Going well", paragraphs: [
        "Travel between October and April, when days are walkable and nights are properly cold. Pack a warm layer you did not think you would need, and leave one afternoon with nothing in it. That is usually the one people describe when they get home.",
      ] },
    ],
  },
  kyoto: {
    title: "A different perspective on Kyoto",
    intro: "Skip the checklist. The city shows more of itself to people who stay on one street for a while.",
    category: "Culture",
    body: [
      { paragraphs: [
        "Kyoto has a problem of reputation: everybody knows what it should look like. Visitors move between the same vermilion gates and the same bamboo, matching what they see to what they have already seen, and leave faintly puzzled that it felt crowded.",
        "The alternative is almost embarrassingly simple. Choose one neighbourhood and give it a whole morning. Arrive before the shops raise their shutters.",
      ] },
      { heading: "What a street tells you", paragraphs: [
        "A townhouse front is narrow because the plot behind it runs very deep. Wooden lattices differ with the trade that was once carried on behind them. A bucket of water thrown across the threshold in summer is both housekeeping and welcome.",
        "None of this is announced. A good host points once and then stops talking.",
      ] },
      { heading: "Manners are the ticket", paragraphs: [
        "Much of the city is somebody’s home or place of worship. Lower your voice in lanes, ask before photographing anyone, and accept that some doors are closed to passing visitors. The restraint is not a barrier to the experience. It is a large part of it.",
      ] },
    ],
  },
  riviera: {
    title: "The art of slowing down in the Italian Riviera",
    intro: "Five villages can be seen in a day. They are much better when you don’t try.",
    category: "Slow travel",
    body: [
      { paragraphs: [
        "There is a train that links the Cinque Terre in a few minutes per stop, and its very efficiency is the trap. You can step off, photograph the harbour, buy something fried in a paper cone and be gone before the next carriage empties.",
        "Stay past the last busy departure instead. The benches fill with people who live there. Boats are hauled up the slipway. Someone is shouting amiably about parking.",
      ] },
      { heading: "Walk up, not along", paragraphs: [
        "The coast paths are famous, and rightly. The steeper tracks into the terraces are quieter and explain more: dry-stone walls held together by weight alone, vines kept low out of the wind, a small rail cart that carries grapes down a slope no tractor could manage.",
      ] },
      { heading: "Lunch is the plan", paragraphs: [
        "Ligurian cooking rewards patience: anchovies, trofie with pesto pounded to order, focaccia still shining with oil. Book one long table, arrive without an afternoon to protect, and let the day decide what is left.",
      ] },
    ],
  },
  patagonia: {
    title: "Beyond the ordinary: discovering Patagonia",
    intro: "The wind is not an inconvenience here. It is the other member of your walking party.",
    category: "Adventure",
    body: [
      { paragraphs: [
        "In Torres del Paine the forecast is better read as a list of possibilities. You can start a walk in sun, button everything for horizontal rain and finish looking for sunglasses, all before lunch.",
        "This changes how you travel. Good guides keep two or three plans in their heads and choose at breakfast, looking at the cloud on the massif rather than at a timetable.",
      ] },
      { heading: "The long walk", paragraphs: [
        "The route to the base of the towers is honest work. The final stretch climbs over boulders, and the granite stays hidden until you crest the last of them. People tend to sit down without speaking.",
        "Or the cloud stays put and you see a grey lake and little else. It happens. The valley behind you, the condor you nearly missed and the soup waiting at the lodge still count.",
      ] },
      { heading: "What to bring", paragraphs: [
        "Layers rather than one heavy coat, boots already broken in, poles for the descent, and a willingness to change your mind. The last is the one that matters.",
      ] },
    ],
  },
  alps: {
    title: "The quiet beauty of the Swiss Alps",
    intro: "Between the famous summits are valleys where the loudest thing is a cowbell.",
    category: "Landscapes",
    body: [
      { paragraphs: [
        "The Alps are often sold by altitude: highest station, longest cableway. Yet the memory that lasts is frequently lower down, on a path that goes nowhere in particular past a barn with its hay doors open.",
        "Switzerland makes this easy. A yellow signpost gives walking times that are remarkably reliable, and a train or post bus is rarely far when your knees object.",
      ] },
      { heading: "Water, everywhere", paragraphs: [
        "In the Lauterbrunnen valley it falls in threads from the cliffs. On Lake Brienz it turns a milky turquoise from glacial silt. At a trough beside the path it is cold enough to hurt your teeth.",
      ] },
      { heading: "Doing less at altitude", paragraphs: [
        "Take the cogwheel train up and walk across rather than down. Sit on the terrace after the day visitors have left. The light moves along the opposite face for an hour, and watching it is a perfectly good use of an evening.",
      ] },
    ],
  },
  bali: {
    title: "Finding balance in the landscapes of Bali",
    intro: "Terraces, temples and water share one idea: things work when they are tended daily.",
    category: "Wellbeing",
    body: [
      { paragraphs: [
        "Early in the morning, before the heat, you will see small woven trays of flowers and rice set on doorsteps, dashboards and shop counters. They are made fresh and replaced the next day. Watch where you step.",
        "It is a useful lens for the island. Balance here is not a state you reach once on a yoga mat. It is something repeated.",
      ] },
      { heading: "Shared water", paragraphs: [
        "The rice terraces are fed by a cooperative irrigation system known as subak, in which farmers coordinate planting and share water through channels linked to temple life. A walk along them with someone local turns a view into a calendar.",
      ] },
      { heading: "A retreat that leaves room", paragraphs: [
        "A good week here does not fill every hour with improvement. One practice in the morning, one thing seen properly, a long swim, rain on the roof. Go inland, stay put, and let the rhythm do its work.",
      ] },
    ],
  },
};
