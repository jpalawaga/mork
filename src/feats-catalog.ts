export interface FeatEntry {
  roll: string;
  name: string;
  flavor: string;
  effects: string[];
}

export const FEATS: FeatEntry[] = [
  {
    roll: "11",
    name: "Assassin's Deathblow",
    flavor:
      "A firm grip. A sharp knife. That's all it takes for someone to disappear into the alleys of Galgenbeck. You've become adept at it over the years.",
    effects: [
      "Succeeding a DR12 Strength test allows you to grapple an unaware foe and automatically crit with a one handed bladed weapon.",
    ],
  },
  {
    roll: "12",
    name: "Battle-hardened Deathspeaker",
    flavor:
      "You were called to battle, not for your prowess with blade and shield. Not for your speed and might. But because the words you spoke brought death to your enemies.",
    effects: [
      "You may cast Powers while wearing medium armor. You may take this feat a second time to also include heavy armor.",
    ],
  },
  {
    roll: "13",
    name: "Beastly Scholar",
    flavor:
      "You study the beasts of the land. Gutting them and spilling viscera to uncover secrets of the world.",
    effects: [
      "You may scry and see the future with an animal's innards. Gain an omen for every 10 HP the beast had, but never more than your maximum omens. Usable once per animal kind.",
      "The beasts' innards may also provide enlightening information.",
    ],
  },
  {
    roll: "14",
    name: "Bloodied Knuckles",
    flavor:
      "Years of bare knuckle fighting have turned your hands into deadly bludgeons. They are heavy with scars from the guilty and innocent.",
    effects: [
      "Your unarmed attacks deal d6 damage and ignore light armour. Take this feat a second time for d8 damage and ignoring medium armour, a third time for d10 damage and ignoring all armour.",
      "Fumbling an unarmed attack means you break a hand dealing the damage to yourself. You must seek out a specialist to set your bones.",
    ],
  },
  {
    roll: "15",
    name: "Blood Pact",
    flavor:
      "It's a cruel world to be all alone in. But you've found a way to avoid this fate.",
    effects: [
      "Form a blood pact with a willing participant. You can communicate by thought no matter the distance, this never goes away. Whatever one experiences, so does the other. This includes injury and death.",
    ],
  },
  {
    roll: "16",
    name: "Bloodthirsty Rage",
    flavor:
      "The rush of combat is addictive. You're always chasing that high. It's kill or be killed. You can't stop to ask questions.",
    effects: [
      "When landing an attack that kills a creature you must move and attack another (this may include allies), adding d6 damage for every creature slain. Your onslaught stops when you fail to kill and you fall to the ground exhausted, losing your next turn.",
    ],
  },
  {
    roll: "21",
    name: "Bone Crafter",
    flavor:
      "You don't believe in letting things go to waste. Including the corpses of the fallen.",
    effects: [
      "You can craft equipment of strangely high quality using a number of humanoid corpses: a d6 weapon = 1 corpse worth of bones, a shield = 5 corpses, light armor = 10 corpses.",
    ],
  },
  {
    roll: "22",
    name: "Butcher",
    flavor:
      "You've hacked livestock and poultry into small pieces before. You know what makes them work and how they are made. Humans aren't that different.",
    effects: [
      "On a DR12 Agility test, any ally that dies near you instead becomes broken as you attempt rapid life saving surgery. Should the person still die you may make d4 rations out of the corpse.",
    ],
  },
  {
    roll: "23",
    name: "Calm Killer",
    flavor:
      "The knife or arrow that is most careful is the deadliest. You have a sharp eye for gaps and kinks in armour.",
    effects: [
      "Once per turn when making a ranged or melee attack, you may reroll the damage dealt and keep the higher result.",
    ],
  },
  {
    roll: "24",
    name: "Cats Eyes",
    flavor:
      "You looked up at the birds for a sign. Scattered bones, spilled entrails. For naught. But one day you saw your fate in the eyes of a cat lurking in the shadows.",
    effects: [
      "Perfect vision in darkness, but the light of the sun burns your eyes. −2DR Presence when in darkness, +2DR when in daylight.",
      "Staring into the eyes of a wild beast lets you feel whatever it is feeling.",
    ],
  },
  {
    roll: "25",
    name: "Dual Wielder",
    flavor:
      "You're no trained soldier. But you think two weapons should help you kill twice as fast. It hasn't failed you yet.",
    effects: [
      "You suffer no penalty when attacking with two weapons; roll both damage dice and combine the results.",
    ],
  },
  {
    roll: "26",
    name: "Fateful Visions",
    flavor:
      "The fates steer your journey across the dying world. One can only hope they guide you to redemption and not destruction.",
    effects: [
      "Consume an omen and spend a few moments in quiet meditation. Ask the Game Master a question pertaining to the current situation.",
      "You will be granted a bizarre vision that provides enlightening information. GM rolls a d4 in secret; on a 1 the vision is deceptive.",
    ],
  },
  {
    roll: "31",
    name: "Iron Stomach",
    flavor:
      "When crops fail, and livestock births inedible abominations. One learns to not be picky when it comes to food.",
    effects: [
      "You may consume rotting, putrid flesh with a DR6 Toughness test. Others witnessing this may find it disgusting. Outcasts roll morale.",
    ],
  },
  {
    roll: "32",
    name: "First Strike",
    flavor:
      "You believe that the Shimmering Fields are for those who leap into battle, those who are first to reap glory.",
    effects: [
      "Whether your side passes or fails the initiative roll, you may always act first if your action involves inflicting harm.",
    ],
  },
  {
    roll: "33",
    name: "Gutsy Strike",
    flavor:
      "You once saw a man decapitate a horse with a giant sword. It was less a sword and more a large slab of iron. You can't help but think of the beast's vacant eyes whenever you swing your own sword.",
    effects: [
      "When wielding zweihand weapons, you may swing with +2 to your DR. If the attack lands you add d6 to your damage. Missing allows your opponent to strike with an attack that you can defend against at +2DR.",
    ],
  },
  {
    roll: "34",
    name: "Harbinger of Misery",
    flavor:
      "You feel a dark blessing course though your veins. You have dedicated yourself to the black disk which will block out the sun.",
    effects: [
      "Gain 4 maximum omens instead of 2. As long as you live the GM rolls two misery dice every day.",
    ],
  },
  {
    roll: "35",
    name: "Herbalist Healer",
    flavor:
      "You've spent what seemed like an eternity under the haze filled apprenticeship of a herbalist master. You left with a new outlook on life, and a few extra skills.",
    effects: [
      "Once per day you may scrounge to find the necessary herbs and flora to create an infection curing elixir that also heals d4 HP.",
      "DR12 Presence to attempt this treatment; failing instead creates a toxin dealing d4 damage.",
    ],
  },
  {
    roll: "36",
    name: "Horrific Growth",
    flavor:
      "Maybe it was something you ate, or a Power had grown malevolent. Whatever it is you can't get rid of it.",
    effects: [
      "You violently grow an extra arm and hand. It functions just like your other arms and can grip things just fine. Other people see it as a sign of evil.",
    ],
  },
  {
    roll: "41",
    name: "Hyper Awareness",
    flavor:
      "You are paranoid. Seeing danger in every shadow. Everything wants to kill you. You are jittery with bird-like movements.",
    effects: [
      "You can never be the victim of a surprise attack. Additionally your side takes the initiative on a 3+.",
    ],
  },
  {
    roll: "42",
    name: "Immortal Memory",
    flavor:
      "You are haunted by the memories of those that have fallen. Even if their spirits have moved on, and the bodies are dust, their memories linger for eternity.",
    effects: [
      "Whenever encountering a place of great suffering, you may relive the tragedy through a memory that lingers.",
      "There is a 1/20 chance that things become all too real. You suffer the same fate in reality. This might cause creatures and Powers to reappear.",
    ],
  },
  {
    roll: "43",
    name: "Inspired Storyteller",
    flavor:
      "Your tales bring joy and smiles to everyone around you, even in the bleakest of times. All of it lies of course, but who cares?",
    effects: [
      "DR9 Presence test whenever resting to weave a compelling tale. Increase the DR +1 for every additional audience member. Success allows everyone to gain an omen. You cannot exceed your maximum number of omens.",
    ],
  },
  {
    roll: "44",
    name: "Leech",
    flavor: "An acquired taste. Or perhaps a disease. Maybe a curse. An eternal thirst.",
    effects: [
      "Blood heals and sustains you. A pint of blood heals you for d4 HP. You may still eat regular food, but you suffer the effects of starvation after one day.",
    ],
  },
  {
    roll: "45",
    name: "Likeable",
    flavor:
      "There's something about your smile. The way you compose yourself. The way you speak. You're best described as approachable. It's weird.",
    effects: [
      "Whenever a reaction roll is made, roll 3d6 and keep the highest two dice.",
    ],
  },
  {
    roll: "46",
    name: "Living Armor",
    flavor:
      "You've survived war. You've survived because of cold steel that has been scarred so that you may live. It's become a part of you and you've learned to carry its burden.",
    effects: [
      "Remove the Agility penalty for the armor you are currently wearing. This does not affect your defence rolls.",
      "You may not remove your armor without painfully dying. This also happens if it breaks. Repairing it is possible, but very painful.",
    ],
  },
  {
    roll: "51",
    name: "Lucky",
    flavor:
      "Fate? Sounds ominous. You prefer luck. Good things always seem to happen to you. This has lulled you into a false sense of security. How long will this last?",
    effects: [
      "You do not have any omens. No omens can be spent to influence your roll. Instead you always roll 2d20 for your tests and pick the highest result.",
      "However, you still fumble if either of them come up as 1. Your luck has to run out eventually.",
    ],
  },
  {
    roll: "52",
    name: "Mortal Draw",
    flavor:
      "Your blade hungers. Blood is the only thing that can sate it. Once drawn it demands it, and will punish you for failing.",
    effects: [
      "Your first attack in combat always deals max damage assuming the attack hits. If you miss, your opponent may attack you. This can be defended against at +2DR.",
    ],
  },
  {
    roll: "53",
    name: "Negotiator",
    flavor:
      "You abhor conflict. A pacifist by nature, sometimes it's best to try de-escalate the situation. Some call you a coward.",
    effects: [
      "Roll a Presence test, DR6 + opponent's highest morale. Success means the fighting stops. For now.",
    ],
  },
  {
    roll: "54",
    name: "Outback Survivalist",
    flavor:
      "Time spent in the harsh wilderness has taught you how to thrive. Small comforts can be made even in this bleak world.",
    effects: [
      "DR9 Presence test to create a comfortable campsite. DR +1 for every additional person it shelters. When resting at this camp everyone recovers 2d6 HP instead of d6.",
    ],
  },
  {
    roll: "55",
    name: "Party Chef",
    flavor:
      "You've mastered the art of cooking slop. Able to turn the most horrid of food somewhat palatable.",
    effects: [
      "DR9 Presence to cook a meal when resting. DR +1 for any additional servings. On success you may stretch a single ration to feed the entire party; failing means the ration is spoiled.",
    ],
  },
  {
    roll: "56",
    name: "Piper",
    flavor: "",
    effects: [
      "You may speak with rats; whistling allows you to attract d4 of them. They might not have reliable information but are always happy to converse with you.",
    ],
  },
  {
    roll: "61",
    name: "Power Word",
    flavor:
      "The powers that be whisper dark secrets in your ears wherever you walk. Their incessant chittering never gives you peace.",
    effects: [
      "You innately know one random sacred or unclean Power. Once you have read a scroll you may carve its esoteric glyphs into your flesh and no longer need the scroll itself to cast it.",
      "Every night there is a 1/20 chance you accidentally cast a Power in your sleep. This Power also has a 1 in 6 chance of fumbling.",
    ],
  },
  {
    roll: "62",
    name: "Predatory Sense",
    flavor:
      "Somewhere along your bloodline wickedness was introduced. Its influence is thin within your blood but ever present.",
    effects: [
      "You have a keen sense of smell when it comes to humans. You can sniff individuals out from a room away, identify someone, and even track them easily with a DR12 Presence test.",
    ],
  },
  {
    roll: "63",
    name: "Reckless Attacker",
    flavor:
      "Overzealous, constantly making bad calls, an extremely poor sense of judgement. But you've lived this long so you must be doing something right.",
    effects: [
      "You may attack the same target twice on your turn. Missing the second attack allows your opponent to land an attack that you can defend against at +2DR.",
    ],
  },
  {
    roll: "64",
    name: "Shield Breaker",
    flavor:
      "You know that the moment an opponent is at their most vulnerable is right after they've attacked.",
    effects: [
      "Whenever you use your shield to block all incoming damage, you may attempt a counter attack with +3 damage.",
    ],
  },
  {
    roll: "65",
    name: "Skinner",
    flavor:
      "Your skin crawls and itches constantly. Constantly scabbing and foul. The skin of others brings you momentary solace.",
    effects: [
      "You may wear the skin of a creature you recently killed to disguise yourself. You look, sound and even smell like them.",
      "The skin decays after d4 hours and you revert back to your normal, wretched form.",
    ],
  },
  {
    roll: "66",
    name: "Vile Blood",
    flavor:
      "Something about your blood is wrong. It's more akin to the putrid ichor of a corpse.",
    effects: [
      "Whenever a creature attacks you with a biting attack and hurts you, it is poisoned. It suffers d4 damage for d6 rounds.",
      "Additionally should you suffer an infection roll a d2. On a 2 you do not have infection.",
    ],
  },
];

export function searchFeats(query: string): FeatEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return FEATS;
  const starts: FeatEntry[] = [];
  const contains: FeatEntry[] = [];
  for (const f of FEATS) {
    const n = f.name.toLowerCase();
    if (n.startsWith(q)) starts.push(f);
    else if (n.includes(q)) contains.push(f);
  }
  return [...starts, ...contains];
}

export function formatFeatDesc(entry: FeatEntry): string {
  const parts: string[] = [];
  if (entry.flavor) parts.push(entry.flavor);
  for (const e of entry.effects) parts.push(`† ${e}`);
  return parts.join("\n\n");
}
