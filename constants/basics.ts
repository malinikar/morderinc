export type TitlePart = {
  text: string;
  underline?: boolean;
};

export type BasicsCard = {
  id: string;
  titleParts: TitlePart[];
  image: string;
  imageRight?: boolean;
  body?: string;
  bullets?: string[];
};

export const basicsCards: BasicsCard[] = [
  {
    id: "what",
    titleParts: [
      { text: "What is a " },
      { text: "MURDER MYSTERY", underline: true },
      { text: " party?" },
    ],
    image: "/images/home-carousel/home-carousel1.png",
    body: "A murder mystery party is a social deduction game played in person. Guests become characters in an unfolding story, gathering clues, interrogating suspects, and working to identify the culprit before the night ends.",
  },
  {
    id: "our",
    titleParts: [
      { text: "Our " },
      { text: "MORDER MYSTERY", underline: true },
      { text: " parties" },
    ],
    image: "/images/home-carousel/home-carousel2.png",
    bullets: [
      "Immersive roleplay",
      "Unique game mechanics",
      "Every character is required",
      "NPC spectators allowed but non-interactive / limited interactivity",
    ],
  },
  {
    id: "expect",
    titleParts: [
      { text: "What to " },
      { text: "EXPECT", underline: true },
    ],
    image: "/images/home-carousel/home-carousel3.png",
    bullets: [
      "6-8 hours",
      "Social dynamics and pressures",
      "Player interaction",
      "Confusion and chaos",
      "Unforgettable shared memories with your group",
    ],
  },
  {
    id: "ways",
    titleParts: [
      { text: "WAYS", underline: true },
      { text: " to play" },
    ],
    image: "/images/home-carousel/home-carousel4.png",
    imageRight: true,
    bullets: [
      "Book with our team: Our East Coast (Boston) and West Coast (Bay Area) are ready to deploy with a given radius",
      "Request add-ons: photography, decoration, food service",
      "Download the manual & run yourself",
      "Call a consultant if you've never played before",
    ],
  },
];