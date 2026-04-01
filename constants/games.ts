export type Game = {
  id: string;
  title: string;
  story: string;
  setting: string;
  difficulty: string;
  duration: string;
  partySize: string;
  image: string;
  href: string;
};

export const games: Game[] = [
  {
    id: "meadows",
    title: "Murder at the Meadows",
    story:
      "On the final day of the Match Moon Festival, the Princess of the Central Kingdom was assassinated! " +
      "While the Royal Guard scour the city for the culprit, you and a handful of others nearby have been " +
      "temporarily detained in a local tavern -- the Meadows.",
    setting: "Medieval Tavern",
    difficulty: "1/5 (Beginner Friendly)",
    duration: "4-8 Hours",
    partySize: "8 Players",
    image: "/images/home-games/murderatthemeadows-home.png",
    href: "/games/meadows",
  },
  {
    id: "stratos",
    title: "Sunrise on the Stratos",
    story:
      "Your crew is on an interplanetary expedition when you receive a distress call mid-travel from a " +
      "lifeless planet. A team is dispatched, only to return with the Captain dead and ship subsystems " +
      "failing. What do you do when your ship is stranded on an unexpected planet?",
    setting: "Sci-Fi Spacecraft",
    difficulty: "2/5 (Beginner Friendly)",
    duration: "6-8 Hours",
    partySize: "8 Players",
    image: "/images/home-games/sunriseonthestratos-home.png",
    href: "/games/stratos",
  },
];
