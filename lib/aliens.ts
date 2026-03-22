import { Alien, Expansion, Difficulty } from "./types";

export const ALL_ALIENS: Alien[] = [
  // ══════════════════════════════════════════════
  //  BASE GAME (50 aliens)
  // ══════════════════════════════════════════════
  {
    id: "amoeba",
    name: "Amoeba",
    expansion: "base",
    difficulty: "green",
    power:
      "After any encounter in which you are a main player or an ally, you may retrieve up to 3 of your ships from the warp.",
    flavorText: "It engulfs and absorbs, always hungry for more.",
  },
  {
    id: "anti-matter",
    name: "Anti-Matter",
    expansion: "base",
    difficulty: "red",
    power:
      "As a main player, attack cards function as negotiates and negotiate cards function as attacks. You win if your opponent plays an attack.",
    flavorText: "Everything it touches turns inside out.",
  },
  {
    id: "barbarian",
    name: "Barbarian",
    expansion: "base",
    difficulty: "yellow",
    power:
      "After winning an offensive encounter, you may take up to 3 cards from the defensive player's hand.",
    flavorText: "To the victors go the spoils.",
  },
  {
    id: "chosen",
    name: "Chosen",
    expansion: "base",
    difficulty: "yellow",
    power:
      "At the start of each encounter, look at the top card of the cosmic deck. You may choose to put it on the bottom of the deck.",
    flavorText: "Destiny favors those who see it coming.",
  },
  {
    id: "clone",
    name: "Clone",
    expansion: "base",
    difficulty: "green",
    power:
      "Instead of drawing from the cosmic deck, you may take the top card of the discard pile.",
    flavorText: "Why create when you can replicate?",
  },
  {
    id: "crystal",
    name: "Crystal",
    expansion: "base",
    difficulty: "yellow",
    power:
      "You may play attack cards face-down to bank them. Your banked cards add their values to your total in future encounters.",
    flavorText: "Patience crystallizes into power.",
  },
  {
    id: "dictator",
    name: "Dictator",
    expansion: "base",
    difficulty: "red",
    power:
      "Once per turn, before encounter cards are selected, you may force any other player to send up to 3 of their ships from any colonies to the warp.",
    flavorText: "One will. One law. One ruler.",
  },
  {
    id: "diplomat",
    name: "Diplomat",
    expansion: "base",
    difficulty: "green",
    power:
      "After encounter cards are selected but before they are revealed, you may call a ceasefire. Both main players take back their ships and the encounter ends with no winner.",
    flavorText: "The mightiest weapon is the handshake.",
  },
  {
    id: "empath",
    name: "Empath",
    expansion: "base",
    difficulty: "yellow",
    power:
      "Whenever you are a main player, both you and your opponent must play negotiate cards if you choose to do so. You may change your encounter card to a negotiate.",
    flavorText: "Feel what others feel — and use it.",
  },
  {
    id: "filch",
    name: "Filch",
    expansion: "base",
    difficulty: "red",
    power:
      "After winning an encounter as offense or defense, you may take 1 card at random from each opposing main player's hand.",
    flavorText: "Five-fingered diplomacy.",
  },
  {
    id: "fodder",
    name: "Fodder",
    expansion: "base",
    difficulty: "yellow",
    power:
      "As a main player, you may send any number of extra ships beyond 4 into the encounter. Each extra ship adds +3 to your total.",
    flavorText: "Numbers overwhelm even the mightiest.",
  },
  {
    id: "foresight",
    name: "Foresight",
    expansion: "base",
    difficulty: "green",
    power:
      "You may look at both encounter cards after they have been selected but before they are revealed. You may choose to keep your own card or switch it for another from your hand.",
    flavorText: "The future is an open book — if you know how to read it.",
  },
  {
    id: "gambler",
    name: "Gambler",
    expansion: "base",
    difficulty: "yellow",
    power:
      "After the encounter ends, you may draw the top card of the cosmic deck and play it immediately. If it is an encounter card, add it to your hand; if it is a flare, use it.",
    flavorText: "Fortune favors the bold.",
  },
  {
    id: "ghost",
    name: "Ghost",
    expansion: "base",
    difficulty: "red",
    power:
      "Your ships in the warp still count as colonies for winning purposes. Ships in the warp may still be used as allies.",
    flavorText: "Death is merely a change of address.",
  },
  {
    id: "grudge",
    name: "Grudge",
    expansion: "base",
    difficulty: "yellow",
    power:
      "Whenever a player fails to invite you as an ally (when you have ships available), place 1 grudge token on that player. Once per encounter, you may spend grudge tokens to add +2 each to your total.",
    flavorText: "It never forgets. It never forgives.",
  },
  {
    id: "hate",
    name: "Hate",
    expansion: "base",
    difficulty: "red",
    power:
      "You may add your ships from the warp to your attacking force. These ships count toward your total but return to the warp if you lose.",
    flavorText: "Even the dead rise to serve it.",
  },
  {
    id: "human",
    name: "Human",
    expansion: "base",
    difficulty: "green",
    power:
      "Once per encounter, after cards are revealed, you may change the value of your encounter card to any legal value from 0 to 40.",
    flavorText: "Adaptability is humanity's greatest weapon.",
  },
  {
    id: "kamikaze",
    name: "Kamikaze",
    expansion: "base",
    difficulty: "red",
    power:
      "As an offensive main player, you may sacrifice any number of your ships (send them to the warp). Each sacrificed ship adds +2 to your total.",
    flavorText: "Glory through destruction.",
  },
  {
    id: "leviathan",
    name: "Leviathan",
    expansion: "base",
    difficulty: "red",
    power:
      "After winning an encounter as offense, instead of sending defeated ships to the warp, you may capture them. Captured ships sit on your home planets and count as your ships for winning.",
    flavorText: "The deep swallows all.",
  },
  {
    id: "loser",
    name: "Loser",
    expansion: "base",
    difficulty: "green",
    power:
      "You win encounters when you lose: if your total is lower, you establish a colony. If you play a negotiate and your opponent plays an attack, you still win. You lose when you have the higher total.",
    flavorText: "Victory tastes sweetest to those who've known defeat.",
  },
  {
    id: "macron",
    name: "Macron",
    expansion: "base",
    difficulty: "yellow",
    power:
      "You have only 4 ships total, but each of your ships counts as 4 ships. Your ships count as 4 for all purposes (combat totals, ally limits, colony counts).",
    flavorText: "Quality over quantity — in the extreme.",
  },
  {
    id: "masochist",
    name: "Masochist",
    expansion: "base",
    difficulty: "green",
    power:
      "You win the game when all of your ships are in the warp simultaneously. You lose if you ever establish a foreign colony. Other players trying to help you lose will accidentally help you win.",
    flavorText: "Pain is the path to victory.",
  },
  {
    id: "miser",
    name: "Miser",
    expansion: "base",
    difficulty: "yellow",
    power:
      "If you have 9 or more cards in your hand at the start of your turn, you win the game. You may refuse to play encounter cards, losing the encounter instead of revealing your hand.",
    flavorText: "Wealth hoarded becomes power unlimited.",
  },
  {
    id: "mirror",
    name: "Mirror",
    expansion: "base",
    difficulty: "yellow",
    power:
      "As a main player, your encounter card is always equal to your opponent's encounter card, plus your ships. You always tie on the card value itself.",
    flavorText: "It shows you only what you are.",
  },
  {
    id: "mutant",
    name: "Mutant",
    expansion: "base",
    difficulty: "green",
    power:
      "At the end of each encounter, you draw 1 extra card from the cosmic deck, regardless of whether you won or lost.",
    flavorText: "Evolution is the universe's arms race.",
  },
  {
    id: "oracle",
    name: "Oracle",
    expansion: "base",
    difficulty: "red",
    power:
      "Before encounter cards are revealed, name a specific card value. If your opponent played that exact value, you automatically win the encounter regardless of totals.",
    flavorText: "The future speaks — if you dare to listen.",
  },
  {
    id: "outlaw",
    name: "Outlaw",
    expansion: "base",
    difficulty: "red",
    power:
      "Other players cannot invite you as an ally. If a player tries, you may join the opposite side instead. You may always offer yourself as an ally even if not asked.",
    flavorText: "Laws are for those who fear freedom.",
  },
  {
    id: "pacifist",
    name: "Pacifist",
    expansion: "base",
    difficulty: "green",
    power:
      "Whenever you play a negotiate card in an encounter, you automatically win if your opponent plays an attack card. Your negotiate counts as a win, not a mutual draw.",
    flavorText: "True strength needs no weapon.",
  },
  {
    id: "parasite",
    name: "Parasite",
    expansion: "base",
    difficulty: "yellow",
    power:
      "You may send ships to any encounter as an ally without being invited. You send ships after alliances are called, and cannot be refused.",
    flavorText: "Where there is life, there is the Parasite.",
  },
  {
    id: "philanthropist",
    name: "Philanthropist",
    expansion: "base",
    difficulty: "green",
    power:
      "After each encounter, you may give any number of cards to other players. Any player who receives cards from you must give you 1 card of their choice in return.",
    flavorText: "Generosity is the highest form of strategy.",
  },
  {
    id: "plague",
    name: "Plague",
    expansion: "base",
    difficulty: "red",
    power:
      "Whenever any player uses a special power against you, that player must send 1 ship from each of their colonies to the warp.",
    flavorText: "Touch it and wither.",
  },
  {
    id: "plant",
    name: "Plant",
    expansion: "base",
    difficulty: "green",
    power:
      "Whenever you are an ally, you may leave ships on the planet after the encounter. These ships count as your colonies.",
    flavorText: "It takes root wherever it goes.",
  },
  {
    id: "pusher",
    name: "Pusher",
    expansion: "base",
    difficulty: "yellow",
    power:
      "After winning a defensive encounter, you may move any number of the losing offensive ships (instead of to the warp) to any legal planets.",
    flavorText: "There's always room for a little nudge.",
  },
  {
    id: "remora",
    name: "Remora",
    expansion: "base",
    difficulty: "green",
    power:
      "Whenever another player wins an encounter as offense, you may place 1 of your ships on the winning planet as a free colony.",
    flavorText: "It rides others' victories to its own success.",
  },
  {
    id: "reserve",
    name: "Reserve",
    expansion: "base",
    difficulty: "green",
    power:
      "You may keep up to 3 cards face-down as your reserve. You may play reserve cards at any time they would be legal, including in response to other cards.",
    flavorText: "Always hold something back.",
  },
  {
    id: "sorcerer",
    name: "Sorcerer",
    expansion: "base",
    difficulty: "yellow",
    power:
      "After both encounter cards are revealed, you may swap your encounter card with your opponent's (taking their card, giving them yours). The swapped cards are then used for the resolution.",
    flavorText: "What is yours becomes mine.",
  },
  {
    id: "spawn",
    name: "Spawn",
    expansion: "base",
    difficulty: "yellow",
    power:
      "At the start of the game, you receive 4 extra ships (20 total). Whenever your ships would be lost to the warp, you may instead return them to any of your home colonies.",
    flavorText: "Its numbers are without end.",
  },
  {
    id: "spy",
    name: "Spy",
    expansion: "base",
    difficulty: "green",
    power:
      "Once per encounter, you may look at any one player's hand. You may also look at encounter cards after they are played but before they are revealed.",
    flavorText: "Information is the deadliest weapon.",
  },
  {
    id: "tick-tock",
    name: "Tick-Tock",
    expansion: "base",
    difficulty: "red",
    power:
      "You have a clock with tokens. Each time you lose an encounter as a main player, advance the clock 1 step. When the clock reaches 10, you win the game immediately.",
    flavorText: "Time is on its side.",
  },
  {
    id: "trader",
    name: "Trader",
    expansion: "base",
    difficulty: "green",
    power:
      "Instead of drawing from the cosmic deck, you may swap your entire hand with any other player's hand.",
    flavorText: "A deal is only fair when you make the terms.",
  },
  {
    id: "tripler",
    name: "Tripler",
    expansion: "base",
    difficulty: "red",
    power:
      "As a main player, you may play up to 3 encounter cards at once. Add all their values together (or subtract negatives). All cards take effect.",
    flavorText: "Why use one weapon when three will do?",
  },
  {
    id: "vacuum",
    name: "Vacuum",
    expansion: "base",
    difficulty: "red",
    power:
      "After losing an encounter as a main player, discard your opponent's entire hand to the discard pile.",
    flavorText: "Leave nothing behind.",
  },
  {
    id: "virus",
    name: "Virus",
    expansion: "base",
    difficulty: "red",
    power:
      "Instead of adding your ships to your encounter card, multiply your encounter card value by the number of your ships in the encounter.",
    flavorText: "It multiplies. It spreads. It cannot be stopped.",
  },
  {
    id: "void",
    name: "Void",
    expansion: "base",
    difficulty: "red",
    power:
      "After an encounter, all encounter cards played are removed from the game entirely rather than going to the discard pile.",
    flavorText: "What enters the Void is never seen again.",
  },
  {
    id: "vulch",
    name: "Vulch",
    expansion: "base",
    difficulty: "yellow",
    power:
      "Whenever any player discards a card (for any reason), you may take that card into your hand instead.",
    flavorText: "Another's trash is its treasure.",
  },
  {
    id: "warpish",
    name: "Warpish",
    expansion: "base",
    difficulty: "yellow",
    power:
      "Add the number of your ships currently in the warp to your encounter total. As a main player, your ships in the warp count toward your total.",
    flavorText: "The more it suffers, the stronger it becomes.",
  },
  {
    id: "will",
    name: "Will",
    expansion: "base",
    difficulty: "green",
    power:
      "Instead of drawing from the cosmic deck, flip over powers from a separate deck until you find one. Use that power for this turn only.",
    flavorText: "The universe bends to its desires.",
  },
  {
    id: "witch",
    name: "Witch",
    expansion: "base",
    difficulty: "yellow",
    power:
      "Once per encounter, you may curse another player's encounter card, reducing its value by half (round down). You may not curse the same player twice in a row.",
    flavorText: "Hexes fall like rain.",
  },
  {
    id: "zombie",
    name: "Zombie",
    expansion: "base",
    difficulty: "green",
    power:
      "Your ships never go to the warp. Whenever your ships would be sent to the warp, return them instead to any of your colonies (or your home system if you have no colonies).",
    flavorText: "It cannot be killed. Only slowed.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC INCURSION (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "calculator",
    name: "Calculator",
    expansion: "incursion",
    difficulty: "green",
    power:
      "When you play an encounter card, you may add or subtract 1 from its value for each planet you have a colony on (including home planets).",
    flavorText: "Every colony is a variable in its equation.",
  },
  {
    id: "changeling",
    name: "Changeling",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "After encounter cards are revealed, you may swap your alien power with any other player's alien power until the end of the encounter.",
    flavorText: "It wears any face it chooses.",
  },
  {
    id: "citadel",
    name: "Citadel",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "You may fortify any of your colonies. Fortified colonies require the attacker to win twice to dislodge your ships.",
    flavorText: "Walls make the strongest argument.",
  },
  {
    id: "companion",
    name: "Companion",
    expansion: "incursion",
    difficulty: "green",
    power:
      "You may attach yourself to another player at the start of your turn. While attached, you share in all their victories and losses, gaining colonies when they do.",
    flavorText: "Friendship is its most powerful weapon.",
  },
  {
    id: "deuce",
    name: "Deuce",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "You always play 2 encounter cards instead of 1. Use the higher value but discard the lower. If both are the same type, both effects apply.",
    flavorText: "Two chances are always better than one.",
  },
  {
    id: "ethic",
    name: "Ethic",
    expansion: "incursion",
    difficulty: "green",
    power:
      "You may not be targeted by any power that causes you to lose ships outside of normal encounters. Other players must deal with you fairly.",
    flavorText: "Even in the cosmos, there are rules.",
  },
  {
    id: "freak",
    name: "Freak",
    expansion: "incursion",
    difficulty: "red",
    power:
      "Once per encounter, you may force all players (including yourself) to discard their hands and draw new cards equal to their hand size.",
    flavorText: "Chaos is just order in disguise.",
  },
  {
    id: "hacker",
    name: "Hacker",
    expansion: "incursion",
    difficulty: "red",
    power:
      "Once per encounter, you may look at an opponent's encounter card after it is played but before revealed. You may swap it for a card from the discard pile.",
    flavorText: "Every system has a backdoor.",
  },
  {
    id: "horde",
    name: "Horde",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "You may send up to 8 ships into any encounter (instead of the usual 4). Each ship beyond 4 adds +1 to your total.",
    flavorText: "There is no defense against sheer numbers.",
  },
  {
    id: "insect",
    name: "Insect",
    expansion: "incursion",
    difficulty: "green",
    power:
      "Your ships cost only 1 point each in encounters (attacks of 06 and below). You may also use ships from the warp as temporary allies at no cost.",
    flavorText: "Small, fast, and everywhere at once.",
  },
  {
    id: "laser",
    name: "Laser",
    expansion: "incursion",
    difficulty: "red",
    power:
      "As a main player, your encounter card ignores all ally ships. Only your ships and the base card value count toward your total.",
    flavorText: "Precision is more powerful than brute force.",
  },
  {
    id: "leecher",
    name: "Leecher",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "Whenever another player uses a flare card, you may take 1 card from that player's hand.",
    flavorText: "It drains power from the powerful.",
  },
  {
    id: "loathing",
    name: "Loathing",
    expansion: "incursion",
    difficulty: "red",
    power:
      "You may not ally with any player. However, your encounter card values are doubled when you are a main player.",
    flavorText: "It needs no allies — only enemies.",
  },
  {
    id: "mind",
    name: "Mind",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "Once per encounter, you may force another player to play a specific type of encounter card (attack or negotiate) on their next turn.",
    flavorText: "It controls from within.",
  },
  {
    id: "observer",
    name: "Observer",
    expansion: "incursion",
    difficulty: "green",
    power:
      "You may watch any encounter even if not invited as an ally. You draw 1 card from the cosmic deck after every encounter you observe.",
    flavorText: "Knowledge is collected one encounter at a time.",
  },
  {
    id: "reincarnator",
    name: "Reincarnator",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "Whenever your ships are sent to the warp, place them on a new home planet token instead. You may have multiple home planets.",
    flavorText: "Death is merely transformation.",
  },
  {
    id: "schizoid",
    name: "Schizoid",
    expansion: "incursion",
    difficulty: "red",
    power:
      "At the start of each of your turns, randomly select one of your power's two modes: aggressive (all attacks +4) or passive (cannot be attacked this turn).",
    flavorText: "Two personalities, one unpredictable alien.",
  },
  {
    id: "seeker",
    name: "Seeker",
    expansion: "incursion",
    difficulty: "green",
    power:
      "Before your encounter begins, you may search the cosmic deck for any 1 card, take it, and shuffle the deck.",
    flavorText: "It always finds what it needs.",
  },
  {
    id: "shadow",
    name: "Shadow",
    expansion: "incursion",
    difficulty: "yellow",
    power:
      "Your ships are hidden — opponents cannot count them. You may send a secret number of ships into any encounter, revealed only when cards are revealed.",
    flavorText: "It lurks where light cannot follow.",
  },
  {
    id: "wraith",
    name: "Wraith",
    expansion: "incursion",
    difficulty: "red",
    power:
      "Your ships in the warp can still participate in encounters as if they were on colonies. Warp ships count for ally calls and combat totals.",
    flavorText: "Neither alive nor dead — yet ever present.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC CONFLICT (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "assassin",
    name: "Assassin",
    expansion: "conflict",
    difficulty: "red",
    power:
      "Once per game, you may eliminate one player's alien power permanently. That player plays the rest of the game without a special power.",
    flavorText: "One strike. One kill.",
  },
  {
    id: "beserker",
    name: "Berserker",
    expansion: "conflict",
    difficulty: "red",
    power:
      "Your encounter card value is equal to the number of cards you discard from your hand times 3. You must discard at least 1 card.",
    flavorText: "Rage is its resource.",
  },
  {
    id: "boomerang",
    name: "Boomerang",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "After losing an encounter as defense, you immediately become the offense for a new encounter against the player who just defeated you.",
    flavorText: "What goes around comes around.",
  },
  {
    id: "cavalry",
    name: "Cavalry",
    expansion: "conflict",
    difficulty: "green",
    power:
      "You may join any encounter as an ally after encounter cards have been revealed but before the winner is determined.",
    flavorText: "It always arrives just in time.",
  },
  {
    id: "chronos",
    name: "Chronos",
    expansion: "conflict",
    difficulty: "red",
    power:
      "Once per turn, you may rewind an encounter to any previous step. All players return to that state and the encounter continues from there.",
    flavorText: "Time bends to its will.",
  },
  {
    id: "citadel2",
    name: "Constructor",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "You may build structures on your planets. Each structure adds +2 to your defense total when defending that planet.",
    flavorText: "A fortress is worth a thousand soldiers.",
  },
  {
    id: "cudgel",
    name: "Cudgel",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "Your minimum encounter card value is always 8, regardless of what you actually play. Cards below 8 count as 8.",
    flavorText: "Brute force has its own elegance.",
  },
  {
    id: "disease",
    name: "Disease",
    expansion: "conflict",
    difficulty: "red",
    power:
      "Place disease tokens on planets you attack. Each disease token removes 1 ship from that planet at the start of that planet owner's turn.",
    flavorText: "Invisible, inevitable, unstoppable.",
  },
  {
    id: "doppelganger",
    name: "Doppelganger",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "You may copy the alien power of any player in the current encounter. You use their power for the duration of that encounter.",
    flavorText: "It becomes whatever it needs to be.",
  },
  {
    id: "greedling",
    name: "Greedling",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "Whenever you win an encounter, take 2 extra cards from the cosmic deck (in addition to the normal reward).",
    flavorText: "More. Always more.",
  },
  {
    id: "healer",
    name: "Healer",
    expansion: "conflict",
    difficulty: "green",
    power:
      "Once per encounter, you may retrieve 3 of any player's ships from the warp to their colonies. That player owes you a favor.",
    flavorText: "It mends what others break.",
  },
  {
    id: "juggler",
    name: "Juggler",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "You may rearrange the order of all cards in your hand without anyone seeing them. Once per turn, swap 2 cards between any two players' hands.",
    flavorText: "It keeps everything in motion.",
  },
  {
    id: "machine",
    name: "Machine",
    expansion: "conflict",
    difficulty: "green",
    power:
      "Your encounter card is always a 10. You cannot play any other value, but you always know exactly what you'll play.",
    flavorText: "Predictable. Unstoppable.",
  },
  {
    id: "mentor",
    name: "Mentor",
    expansion: "conflict",
    difficulty: "green",
    power:
      "You may look at any player's encounter card before it is revealed and advise them to change it. If they follow your advice and win, you gain a colony.",
    flavorText: "The greatest power is guiding others.",
  },
  {
    id: "mutineer",
    name: "Mutineer",
    expansion: "conflict",
    difficulty: "red",
    power:
      "Once per encounter, you may bribe other players' allies to switch sides by offering them cards from your hand.",
    flavorText: "Loyalty has a price.",
  },
  {
    id: "negotiator",
    name: "Negotiator",
    expansion: "conflict",
    difficulty: "green",
    power:
      "Whenever a negotiate is played and a deal is made, you gain 2 cards from the cosmic deck as a broker's fee.",
    flavorText: "Every deal is a commission.",
  },
  {
    id: "nomad",
    name: "Nomad",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "After each encounter, you may move all your ships from one planet to any other planet of your choice.",
    flavorText: "Roots are for those who fear the horizon.",
  },
  {
    id: "philanthropist2",
    name: "Pacifier",
    expansion: "conflict",
    difficulty: "green",
    power:
      "Once per encounter, you may stop an encounter entirely by giving each main player 2 cards from your hand. No winner, no loser.",
    flavorText: "Peace has a price — and it pays it gladly.",
  },
  {
    id: "rebel",
    name: "Rebel",
    expansion: "conflict",
    difficulty: "red",
    power:
      "You gain power tokens each time another player wins an encounter. Spend tokens to add +3 each to any of your encounter totals.",
    flavorText: "Every victory of the powerful feeds the revolution.",
  },
  {
    id: "strongarm",
    name: "Strongarm",
    expansion: "conflict",
    difficulty: "yellow",
    power:
      "As an offensive main player, you may discard cards to force your opponent to remove ships from the encounter before cards are revealed. 1 card discarded = 1 ship removed.",
    flavorText: "Intimidation is the first weapon.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC ALLIANCE (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "ambassador",
    name: "Ambassador",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You may negotiate a ceasefire with any player at any time. While the ceasefire holds, neither player may attack the other.",
    flavorText: "Words can disarm any weapon.",
  },
  {
    id: "broker",
    name: "Broker",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "You earn 1 card from the cosmic deck each time two other players make a deal involving negotiate cards.",
    flavorText: "Where others see conflict, it sees opportunity.",
  },
  {
    id: "bulwark",
    name: "Bulwark",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "You may add your total defensive ships (all colonies combined) to your encounter total when defending.",
    flavorText: "The line holds. Always.",
  },
  {
    id: "cavalier",
    name: "Cavalier",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You may always send 1 ship as a free ally to any encounter without being invited, even after the normal ally phase.",
    flavorText: "It charges in where others hesitate.",
  },
  {
    id: "conjurer",
    name: "Conjurer",
    expansion: "alliance",
    difficulty: "red",
    power:
      "Once per encounter, draw 3 cards from the cosmic deck and choose 1 to play immediately as if you had drawn it normally.",
    flavorText: "Reality is just a suggestion.",
  },
  {
    id: "dervish",
    name: "Dervish",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "After each encounter you are involved in, you may rotate all your ships on any one planet to a new planet of your choice.",
    flavorText: "Always spinning, never still.",
  },
  {
    id: "dune-folk",
    name: "Dune Folk",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You ignore the effects of sand tokens and planetary hazards. Your ships are immune to any card that would remove them from planets.",
    flavorText: "The desert remembers all who trespass.",
  },
  {
    id: "echo",
    name: "Echo",
    expansion: "alliance",
    difficulty: "green",
    power:
      "After any player uses a special power, you may use the same power immediately afterward (once per encounter).",
    flavorText: "Every action has a reflection.",
  },
  {
    id: "emissary",
    name: "Emissary",
    expansion: "alliance",
    difficulty: "green",
    power:
      "At the start of each of your turns, you may make a formal alliance with any one player. Both players share in offensive victories for that turn.",
    flavorText: "Alliances are the architecture of empires.",
  },
  {
    id: "ferryman",
    name: "Ferryman",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "You may move any number of any player's ships from the warp to their home systems (with their permission) in exchange for 1 card per ship.",
    flavorText: "The passage between worlds has a toll.",
  },
  {
    id: "forger",
    name: "Forger",
    expansion: "alliance",
    difficulty: "red",
    power:
      "Once per turn, you may replace any card in any player's hand with a fake card. The fake card appears to be a valid encounter card but fails when played.",
    flavorText: "The best counterfeits are indistinguishable.",
  },
  {
    id: "guardian",
    name: "Guardian",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You may protect any player's colony from attack by spending 2 cards. The attacker must choose a different target.",
    flavorText: "It stands between the weak and the storm.",
  },
  {
    id: "herald",
    name: "Herald",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You may announce the encounter card you intend to play before the selection phase. If you play what you announced, gain 2 extra cards. If not, lose 1.",
    flavorText: "The universe rewards honest declarations.",
  },
  {
    id: "hivemind",
    name: "Hivemind",
    expansion: "alliance",
    difficulty: "red",
    power:
      "All of your ships act as one. The total number of your ships on all planets counts as your encounter total (instead of just the ships sent).",
    flavorText: "One mind. A thousand bodies.",
  },
  {
    id: "jester",
    name: "Jester",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "Once per encounter, you may force all players to randomly swap one card from their hands with another player.",
    flavorText: "Chaos is the greatest comedy.",
  },
  {
    id: "keeper",
    name: "Keeper",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "You may hold up to 12 cards in your hand (instead of the normal limit). Excess cards are never discarded due to hand size.",
    flavorText: "It keeps everything, forgets nothing.",
  },
  {
    id: "liberator",
    name: "Liberator",
    expansion: "alliance",
    difficulty: "green",
    power:
      "You may free any player's ships from the warp at the start of your turn (return them to any of their colonies). You gain 1 card for each ship freed.",
    flavorText: "Freedom is its gift to the galaxy.",
  },
  {
    id: "oracle2",
    name: "Omen",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "At the start of each encounter, draw 1 card from the cosmic deck and show it to all players. That card may be played by any main player this encounter.",
    flavorText: "The cosmos whispers its secrets.",
  },
  {
    id: "pacifist2",
    name: "Peacekeeper",
    expansion: "alliance",
    difficulty: "green",
    power:
      "Once per round, you may call for peace and cancel any one encounter that does not involve you. No ships are lost.",
    flavorText: "War is a choice — and it refuses to make it.",
  },
  {
    id: "prophet",
    name: "Prophet",
    expansion: "alliance",
    difficulty: "yellow",
    power:
      "At the start of the game, secretly write down the order in which all players will win colonies. If your prediction matches exactly (at game end), you win automatically.",
    flavorText: "The future is written — by it.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC DOMINION (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "annihilator",
    name: "Annihilator",
    expansion: "dominion",
    difficulty: "red",
    power:
      "Once per game, you may remove one planet entirely from play. All ships on that planet are lost to the warp.",
    flavorText: "Destruction is the purest form of power.",
  },
  {
    id: "architect",
    name: "Architect",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "You may build planetary improvements. Each improvement grants +1 to your defense total when defending and can be stacked.",
    flavorText: "Structure is strength.",
  },
  {
    id: "artefact",
    name: "Artefact",
    expansion: "dominion",
    difficulty: "green",
    power:
      "You have a special artifact token. Once per game, play the artifact to immediately win any one encounter you are involved in.",
    flavorText: "Ancient power, unleashed once.",
  },
  {
    id: "berserker2",
    name: "Blitz",
    expansion: "dominion",
    difficulty: "red",
    power:
      "You may attack up to 3 times per turn (instead of the usual 1). Each attack must target a different player.",
    flavorText: "Strike before they can respond.",
  },
  {
    id: "botanist",
    name: "Botanist",
    expansion: "dominion",
    difficulty: "green",
    power:
      "Your ships that are in encounters as allies grow: you may leave them on the planet as a colony after the encounter ends.",
    flavorText: "Life takes root wherever it lands.",
  },
  {
    id: "chameleon",
    name: "Chameleon",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "At the start of your turn, you may assume the identity of any alien power currently in play. You use that power until your next turn.",
    flavorText: "It is whatever the moment demands.",
  },
  {
    id: "colossus",
    name: "Colossus",
    expansion: "dominion",
    difficulty: "red",
    power:
      "Your single ship counts as 5 ships in all encounters. You have only 4 ships total but they are massive. You win ties.",
    flavorText: "One is enough when one is everything.",
  },
  {
    id: "diplomat2",
    name: "Envoy",
    expansion: "dominion",
    difficulty: "green",
    power:
      "Once per encounter, you may propose a trade: give your encounter card to another player in exchange for their promise to ally with you next turn.",
    flavorText: "Every relationship is a transaction.",
  },
  {
    id: "equalizer",
    name: "Equalizer",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "In any encounter you are involved in, all encounter card values are reduced to their lowest common value (minimum of all cards played).",
    flavorText: "All are equal in its shadow.",
  },
  {
    id: "ghost2",
    name: "Ethereal",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "Your ships cannot be targeted by powers that specifically remove or relocate ships. They are immune to ship-targeting effects.",
    flavorText: "You cannot move what you cannot touch.",
  },
  {
    id: "factionmaster",
    name: "Faction Master",
    expansion: "dominion",
    difficulty: "red",
    power:
      "At the start of the game, choose 2 players as your faction. All faction members share victories: if any faction member wins, all gain a colony token.",
    flavorText: "Divide the galaxy into us and them.",
  },
  {
    id: "gatekeeper",
    name: "Gatekeeper",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "You control the warp gate. Once per turn, you may prevent any ships from entering or leaving the warp.",
    flavorText: "The door between worlds answers only to it.",
  },
  {
    id: "governor",
    name: "Governor",
    expansion: "dominion",
    difficulty: "green",
    power:
      "You may place a governance token on any planet. That planet's owner must follow your orders (attack or negotiate) on their next encounter from that planet.",
    flavorText: "Rule through presence, not force.",
  },
  {
    id: "illusionist",
    name: "Illusionist",
    expansion: "dominion",
    difficulty: "red",
    power:
      "You may reveal your encounter card before your opponent plays theirs. Your opponent must then play a different card (if able). Then you play a new card.",
    flavorText: "The decoy is the deadliest weapon.",
  },
  {
    id: "kinetic",
    name: "Kinetic",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "Each time you lose an encounter, gain a momentum token (+2 to your next encounter total). Tokens are lost when you win.",
    flavorText: "Defeat fuels the engine of victory.",
  },
  {
    id: "liberator2",
    name: "Marshal",
    expansion: "dominion",
    difficulty: "green",
    power:
      "Once per turn, you may call a marshal order. All players must send 1 ship from the warp to their home systems, and 1 ship from any planet to the warp.",
    flavorText: "Order must be maintained at all costs.",
  },
  {
    id: "overmind",
    name: "Overmind",
    expansion: "dominion",
    difficulty: "red",
    power:
      "At the start of any encounter, you may take control of any one player's alien power. That player loses their power for 1 full round.",
    flavorText: "All minds eventually submit.",
  },
  {
    id: "pharaoh",
    name: "Pharaoh",
    expansion: "dominion",
    difficulty: "yellow",
    power:
      "You may build pyramids on your planets. Each pyramid adds +2 to your offense total when attacking from that planet.",
    flavorText: "Monuments to power outlast the powerful.",
  },
  {
    id: "recycler",
    name: "Recycler",
    expansion: "dominion",
    difficulty: "green",
    power:
      "You may take any card from the discard pile at the start of your turn. Once per encounter, you may put an encounter card back in the deck instead of discarding it.",
    flavorText: "Nothing is truly wasted.",
  },
  {
    id: "time-lord",
    name: "Time Lord",
    expansion: "dominion",
    difficulty: "red",
    power:
      "Once per game, you may skip any other player's entire turn. That player loses their encounter for that turn and draws no cards.",
    flavorText: "It controls not just space — but when.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC STORM (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "anomaly",
    name: "Anomaly",
    expansion: "storm",
    difficulty: "red",
    power:
      "Your ships exist outside normal rules. Once per encounter, you may declare an anomaly: all rules for card-playing are reversed for one phase.",
    flavorText: "The rules exist to be broken.",
  },
  {
    id: "blight",
    name: "Blight",
    expansion: "storm",
    difficulty: "red",
    power:
      "Place blight tokens on planets you attack. Blighted planets lose 1 colony for each blight token at the start of each round.",
    flavorText: "Where it walks, nothing grows.",
  },
  {
    id: "chancer",
    name: "Chancer",
    expansion: "storm",
    difficulty: "yellow",
    power:
      "At the start of each encounter, flip a coin. Heads: +5 to your total. Tails: -5 to your total.",
    flavorText: "Fortune loves the reckless.",
  },
  {
    id: "cloudmaster",
    name: "Cloud Master",
    expansion: "storm",
    difficulty: "green",
    power:
      "You may create cloud cover on any planet. Ships on cloud-covered planets cannot be attacked until the cloud is removed (spend 1 card to remove).",
    flavorText: "Hide in plain sight.",
  },
  {
    id: "comet",
    name: "Comet",
    expansion: "storm",
    difficulty: "yellow",
    power:
      "Your ships move at double speed. On your turn, you may attack twice if your first attack is successful.",
    flavorText: "Blazing across the cosmos, unstoppable.",
  },
  {
    id: "conductor",
    name: "Conductor",
    expansion: "storm",
    difficulty: "yellow",
    power:
      "You may redirect any card played in an encounter to a different target (the new target must be valid).",
    flavorText: "Every current flows where it directs.",
  },
  {
    id: "cosmos",
    name: "Cosmos",
    expansion: "storm",
    difficulty: "green",
    power:
      "At the start of your turn, draw 1 extra card. At the end of your turn, give 1 card to each player.",
    flavorText: "It gives to all — and takes from none.",
  },
  {
    id: "drifter",
    name: "Drifter",
    expansion: "storm",
    difficulty: "green",
    power:
      "Your ships that are in the warp drift to any planet of your choice at the start of your turn (1 ship per turn).",
    flavorText: "Lost in space — or exactly where it wants to be.",
  },
  {
    id: "dynamo",
    name: "Dynamo",
    expansion: "storm",
    difficulty: "red",
    power:
      "Your encounter card value is equal to the number of encounter cards in your hand times 3.",
    flavorText: "Power compounds with every card held.",
  },
  {
    id: "eclipse",
    name: "Eclipse",
    expansion: "storm",
    difficulty: "red",
    power:
      "Once per game, you may cancel any player's special power for an entire round. That player plays without their power until your next turn.",
    flavorText: "Even the brightest power can be darkened.",
  },
  {
    id: "flux",
    name: "Flux",
    expansion: "storm",
    difficulty: "red",
    power:
      "Once per encounter, you may change the encounter phase currently in progress. Skip directly to resolution or go back to card selection.",
    flavorText: "Change is the only constant.",
  },
  {
    id: "herald2",
    name: "Harbinger",
    expansion: "storm",
    difficulty: "red",
    power:
      "At the start of the game, choose 1 trigger event (e.g., 'player reaches 5 colonies'). When that event occurs, you immediately win the game.",
    flavorText: "It knows how this ends.",
  },
  {
    id: "lightning",
    name: "Lightning",
    expansion: "storm",
    difficulty: "yellow",
    power:
      "Your encounter is instant — your opponent has only 10 seconds to decide their encounter card (in real life). If they don't decide, they play a 0.",
    flavorText: "Too fast to think. Too fast to stop.",
  },
  {
    id: "maelstrom",
    name: "Maelstrom",
    expansion: "storm",
    difficulty: "red",
    power:
      "Once per turn, you may create a maelstrom: send 2 ships from any 3 planets (your choice) to the warp. You choose which ships.",
    flavorText: "Everything gets pulled in eventually.",
  },
  {
    id: "navigator",
    name: "Navigator",
    expansion: "storm",
    difficulty: "green",
    power:
      "You may choose which planet to attack (the specific planet, not just the player). Normal rules allow attacking any of the defender's planets.",
    flavorText: "Precision navigation wins wars.",
  },
  {
    id: "nova",
    name: "Nova",
    expansion: "storm",
    difficulty: "red",
    power:
      "Once per game, you may go nova: remove all ships from any one planet (sent to the warp). You may then place 3 of your ships on that planet.",
    flavorText: "Total destruction — then rebirth.",
  },
  {
    id: "quantum",
    name: "Quantum",
    expansion: "storm",
    difficulty: "red",
    power:
      "Your ships exist in superposition. Until you reveal your encounter card, you are simultaneously winning and losing. The act of revealing collapses the state.",
    flavorText: "Observed and unobserved at the same time.",
  },
  {
    id: "sentinel",
    name: "Sentinel",
    expansion: "storm",
    difficulty: "green",
    power:
      "You may place a sentinel on any planet. The sentinel adds +3 to the defense total of any player defending that planet.",
    flavorText: "The watchtower never sleeps.",
  },
  {
    id: "starlord",
    name: "Star Lord",
    expansion: "storm",
    difficulty: "yellow",
    power:
      "You may control star tokens. Spending a star token lets you replay any encounter card that was just used (any player's card).",
    flavorText: "The stars answer to those who know their names.",
  },
  {
    id: "tempest",
    name: "Tempest",
    expansion: "storm",
    difficulty: "red",
    power:
      "At the start of your turn, all other players must send 1 ship to the warp (their choice). You do not send ships during tempests.",
    flavorText: "The storm takes what the storm wants.",
  },

  // ══════════════════════════════════════════════
  //  COSMIC ODYSSEY (20 aliens)
  // ══════════════════════════════════════════════
  {
    id: "artisan",
    name: "Artisan",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "You may craft items from cards in your hand. Discard 3 cards of the same type to create a power token worth +6 in any future encounter.",
    flavorText: "From raw materials, mastery.",
  },
  {
    id: "balancer",
    name: "Balancer",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "After each encounter, redistribute ships: take 1 ship from the player with the most colonies and give it to the player with the fewest.",
    flavorText: "Equality is enforced at gunpoint.",
  },
  {
    id: "chimera",
    name: "Chimera",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "At the start of each round, randomly combine two alien powers. You use both combined powers for that round.",
    flavorText: "Part everything — master of nothing — yet more powerful than all.",
  },
  {
    id: "dreamer",
    name: "Dreamer",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "Reveal your encounter card face-up before your opponent selects theirs. Your opponent must then play a higher value to win.",
    flavorText: "Transparency is its greatest deception.",
  },
  {
    id: "drifter2",
    name: "Drifter",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "At the end of each encounter (win or lose), you may move all your ships from one planet to an adjacent planet for free.",
    flavorText: "Never rooted. Always moving.",
  },
  {
    id: "emperor",
    name: "Emperor",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "You may declare edicts. Once per turn, issue 1 edict that all players must follow (e.g., 'no alliances this encounter' or 'all attacks are minimum 10').",
    flavorText: "Its word is law.",
  },
  {
    id: "explorer",
    name: "Explorer",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "Once per turn, you may send 1 ship to any unoccupied planet and place it there as a free colony (no encounter needed).",
    flavorText: "Claim it before anyone else can.",
  },
  {
    id: "fury",
    name: "Fury",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "Each time you lose an encounter, add a fury token (+3 each) to your total for your next encounter. Fury tokens reset after a win.",
    flavorText: "Anger accumulates. Anger consumes. Anger wins.",
  },
  {
    id: "glitch",
    name: "Glitch",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "Once per encounter, you may cause a glitch: any single card played this encounter has its value reduced to 0.",
    flavorText: "Error: unexpected null value in critical system.",
  },
  {
    id: "herald3",
    name: "Harbinger",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "Before each encounter, you may prophecy: name a player and a result. If it happens, gain 2 cards and 1 colony.",
    flavorText: "It prophesies. And then it makes it happen.",
  },
  {
    id: "hunter",
    name: "Hunter",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "At the start of the game, mark one player as your prey. You get +4 to all encounter totals against your prey. If you eliminate your prey, mark a new one.",
    flavorText: "Everything is prey. Some just don't know it yet.",
  },
  {
    id: "inventor",
    name: "Inventor",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "You may combine 2 cards from your hand into 1 super-card worth both their values combined. This super-card can be used once.",
    flavorText: "Two technologies fused become greater than their sum.",
  },
  {
    id: "judge",
    name: "Judge",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "Once per encounter, you may declare a judgment: both players reveal their encounter cards before allies are invited. Allies then choose knowing the outcome.",
    flavorText: "Justice begins with transparency.",
  },
  {
    id: "lurker",
    name: "Lurker",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "You may keep 2 ships hidden on any planet (even an opponent's). Hidden ships are not counted until you choose to reveal them.",
    flavorText: "It waits in the shadows until the moment is perfect.",
  },
  {
    id: "martyr",
    name: "Martyr",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "Whenever your ships are lost, gain 1 card per ship lost. Your sacrifice earns you resources.",
    flavorText: "Every death is an investment.",
  },
  {
    id: "mimic",
    name: "Mimic",
    expansion: "odyssey",
    difficulty: "yellow",
    power:
      "After any player uses their alien power, you may immediately use an identical copy of that power (once per round).",
    flavorText: "Imitation is the sincerest form of domination.",
  },
  {
    id: "oracle3",
    name: "Mystic",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "Once per encounter, draw 3 cards and keep 2. The third card is given to any player of your choice.",
    flavorText: "Visions come freely — wisdom costs more.",
  },
  {
    id: "phantom",
    name: "Phantom",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "Your ships are invisible to opponents. They cannot be targeted by any power that requires naming or selecting specific ships.",
    flavorText: "You cannot fight what you cannot see.",
  },
  {
    id: "sentinel2",
    name: "Warden",
    expansion: "odyssey",
    difficulty: "green",
    power:
      "You may protect any one player's colony per turn. Protected colonies cannot be attacked for 1 full round.",
    flavorText: "The guardian of the weak becomes powerful through service.",
  },
  {
    id: "zenith",
    name: "Zenith",
    expansion: "odyssey",
    difficulty: "red",
    power:
      "At the start of your final turn (when you need 1 more colony to win), all your encounter totals are doubled.",
    flavorText: "At its peak, nothing can stop it.",
  },
];

export function getAliensForGame(
  expansions: Expansion[],
  difficulties: Difficulty[]
): Alien[] {
  return ALL_ALIENS.filter(
    (a) =>
      expansions.includes(a.expansion) && difficulties.includes(a.difficulty)
  );
}

export function getAlienById(id: string): Alien | undefined {
  return ALL_ALIENS.find((a) => a.id === id);
}
