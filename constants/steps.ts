import type { LucideIcon } from "lucide-react";
import { Bookmark, Cog, User, Users } from "lucide-react";

export type PlayStep = {
  num: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
};

export const playSteps: PlayStep[] = [
  {
    num: "STEP 2.",
    Icon: Bookmark,
    title: "Learn what happened",
    desc: "Establish the world and premise leading up to the murder",
  },
  {
    num: "STEP 3.",
    Icon: Cog,
    title: "Learn the system",
    desc: "Familiarize yourself with the game's rules and mechanics",
  },
  {
    num: "STEP 4.",
    Icon: User,
    title: "Learn who you are",
    desc: "Receive your character sheet and prepare for your role",
  },
  {
    num: "STEP 5.",
    Icon: Users,
    title: "Let the story write itself",
    desc: "Step into the game and let the night unfold -- the rest is up to you!",
  },
];
