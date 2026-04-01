export type MaterialsList = {
  description: string[];
  items: string[];
  note?: string;
};

export type Package = {
  title: string;
  body: string;
};

export type FaqItem = {
  q: string;
  a: string[];
};

export type GameDetail = {
  id: string;
  // Hero
  alertType: string;
  alertColor: "pink" | "blue";
  heroLore: string[];
  credit: string;
  // About the game (3 tiles)
  mysteryStyle: string;
  mysteryStyleDesc: string;
  mysteryNote?: string;
  mysteryTooltip?: string;
  theme: string;
  setUp: string;
  setUpDesc: string;
  // What you get
  playerMaterials: MaterialsList;
  proctorMaterials: MaterialsList;
  // Document images for the what-you-get stacks
  docs: {
    playerFront: string;  // e.g. Character Sheet
    playerBack: string;   // e.g. Premise
    proctorFront: string; // e.g. Game Runner 2
    proctorBack: string;  // e.g. Game Runner 1
  };
  // Packages
  packages: Package[];
  // FAQ
  faq: FaqItem[];
};

export const gameDetails: GameDetail[] = [
  {
    id: "meadows",
    alertType: "NATIONAL EMERGENCY ALERT",
    alertColor: "pink",
    heroLore: [
      "It's the Match Moon festival, a decades-old triennial celebration in Petalburg, a city very close to the southern border of the Central Kingdom. It's a time for friends, food, entertainment, and debauchery in general. Visitors from around the world come to stay for the week of festivities, culminating with an appearance from the Royal Family of the Central Kingdom themselves. Despite the heightened political tensions with the neighboring kingdoms, this celebration had been as big and boastful as ever, at least... until the Princess of the Central Kingdom was assassinated.",
      "This game takes place at The Meadows, a rough-around-the-edges tavern rather close to the site of the incident. It is unknown who, if any even, of those gathered here tonight has anything to contribute to the ongoing investigations. But each individual always brings their own side to a story.",
    ],
    credit: "Created by: Anthony Rockin-Tits Ragucci",
    mysteryStyle: "Solve the Puzzle",
    mysteryStyleDesc:
      "While all players hold their own motives, information, and goals, the focal mystery of the night is deducing what transpired and understanding what piece of the puzzle each player holds.",
    mysteryNote: "This mystery style is plot-oriented and involves less ambiguity.",
    mysteryTooltip: "This style is reminiscent of a classic murder mystery party and is more investigation-centric.",
    theme: "Taverncore",
    setUp: "2–3 Separate Rooms",
    setUpDesc: "Requires at least two rooms — one main tavern space and one or two private areas for secret dealings.",
    playerMaterials: {
      description: [
        "An all-player document with the premise and game rules.",
        "8 unique character sheets (each with backstories, visuals, goals, abilities, and relationships)",
      ],
      items: [
        "The Innkeeper",
        "The Acrobat",
        "The Rogue",
        "The Guru",
        "The Traveler",
        "The Gambler",
        "The Busybody",
        "The Agitator",
      ],
    },
    proctorMaterials: {
      description: [
        "A game runner manual (including scripts, game breakdown guide, and data-recording instructions)",
        "Community forum access (see games, stories, and memories of other parties!)",
      ],
      items: [],
      note: "If you book with our team, access will be unlocked after your game.\n\nNote: We recommend playing the game once before proctoring, and/or speaking with a consultant for help.",
    },
    docs: {
      playerBack: "/images/game-docs/meadows/Meadows - Character Sheet.png",
      playerFront:  "/images/game-docs/meadows/Meadows - Premise.png",
      proctorBack: "/images/game-docs/meadows/Meadows - Game Runner 2.png",
      proctorFront:  "/images/game-docs/meadows/Meadows - Game Runner 1.png",
    },
    packages: [
      {
        title: "Self-Run Experience",
        body:
          "Purchase and download the complete game kit. Everything you need to host a night your team will never forget — on your own schedule, at your own venue. No experience required.",
      },
      {
        title: "Book with Our Team",
        body:
          "Let us handle everything. We'll bring the game, facilitate the night, and make sure everyone has an unforgettable experience. Ideal for corporate offsites, team events, and private parties.",
      },
    ],
    faq: [
      {
        q: "Can player count be modified?",
        a: [
          "Unfortunately, these experiences have been carefully designed so each player character fills an explicit purpose. As a result, lacking the exact amount of players risks skewing the balance of the game.",
          "However - this doesn't mean they can't join in on the fun! If your party exceeds the player count, you can either create another party of players and become a proctor OR include them as NPCs if they're comfortable as spectators.",
        ],
      },
      {
        q: "What is an NPC?",
        a: [
          "NPC stands for Non-Player Characters. Normally, NPCs are in-game characters not controlled by humans. For our games, NPCs are characters whose autonomy and involvement are inconsequential on the game and its story. Every game will have at least one NPC (the Game Runner/Proctor) responsible for facilitating the night. However, you can request add-on services such as photography or beverages, which will then be handled by our team of prepared NPCs.",
        ],
      },
    ],
  },
  {
    id: "stratos",
    alertType: "EMERGENCY LOCKDOWN TRANSMISSION",
    alertColor: "blue",
    heroLore: [
      "Greetings, Crew.",
      "This is Mother, your onboard artificial intelligence and mission overseer.",
      "Two weeks into transit, we received a distress transmission from a nearby Company ship, originating beneath the atmosphere of Planet Kolasis — a planet officially listed as lifeless and uninhabited. Your captain, acting out of procedural duty, chose to respond. Estimated delay: 8 standard hours.",
      "Kolasis surface survey notes dense red forest growth and extensive megafauna skeletal remains. After an unscheduled landing, a team disembarked to locate the source of the distress signal. They returned with the captain deceased.",
      "Please remain calm. Mother is with you. Always.",
    ],
    credit: "Created by: Malini Ria The-Sexy-One-In-Charge Kar",
    mysteryStyle: "Find the Key",
    mysteryStyleDesc:
      "While all players are connected by an overarching scenario, the focal mystery of the night lies in discovering the key to achieving their own goals amidst the motives and information that exist among the cast.",
    mysteryNote: "This mystery style is character-oriented and involves more ambiguity.",
    mysteryTooltip: "This style is reminiscent of a Dungeons & Dragons campaign and is more roleplay-heavy.",
    theme: "Science Fiction",
    setUp: "2 Separate Rooms",
    setUpDesc: "Requires two rooms — the main ship bay and an isolated cabin for interrogation and private conversations.",
    playerMaterials: {
      description: [
        "An all-player document with the premise and game rules.",
        "8 unique character sheets (each with backstories, visuals, goals, abilities, and relationships)",
      ],
      items: [
        "The Pilot",
        "The Engineer",
        "The Scientist",
        "The Medic",
        "The Intern",
        "The Philosopher",
        "The Celebrity",
        "The Photographer",
      ],
    },
    proctorMaterials: {
      description: [
        "A game runner manual (including scripts, responsibilities, log instructions, character quiz, and an NPC character sheet)",
        "Community forum access (see games, stories, and memories of other parties!)",
      ],
      items: [],
      note: "If you book with our team, access will be unlocked after your game.\n\nNote: We recommend playing the game once before proctoring, and/or speaking with a consultant for help.",
    },
    docs: {
      playerBack: "/images/game-docs/stratos/Stratos - Character Sheet.png",
      playerFront:  "/images/game-docs/stratos/Stratos - Premise.png",
      proctorBack: "/images/game-docs/stratos/Strator - Game Runner 2.png",
      proctorFront:  "/images/game-docs/stratos/Stratos - Game Runner 1.png",
    },
    packages: [
      {
        title: "Self-Run Experience",
        body:
          "Purchase and download the complete game kit. Everything you need to host a night your team will never forget — on your own schedule, at your own venue. No experience required.",
      },
      {
        title: "Book with Our Team",
        body:
          "Let us handle everything. We'll bring the game, facilitate the night, and make sure everyone has an unforgettable experience. Ideal for corporate offsites, team events, and private parties.",
      },
    ],
    faq: [
      {
        q: "Can player count be modified?",
        a: [
          "Unfortunately, these experiences have been carefully designed so each player character fills an explicit purpose. As a result, lacking the exact amount of players risks skewing the balance of the game.",
          "However - this doesn't mean they can't join in on the fun! If your party exceeds the player count, you can either create another party of players and become a proctor OR include them as NPCs if they're comfortable as spectators.",
        ],
      },
      {
        q: "What is an NPC?",
        a: [
          "NPC stands for Non-Player Characters. Normally, NPCs are in-game characters not controlled by humans. For our games, NPCs are characters whose autonomy and involvement are inconsequential on the game and its story. Every game will have at least one NPC (the Game Runner/Proctor) responsible for facilitating the night. However, you can request add-on services such as photography or beverages, which will then be handled by our team of prepared NPCs.",
        ],
      },
    ],
  },
];
