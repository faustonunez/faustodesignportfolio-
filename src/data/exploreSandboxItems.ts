import TheLabEventParserVideo from "@/assets/images/the-lab/event-parser-video.mp4";
import TheLabFaustoPhotography from "@/assets/images/the-lab/the-lab-fausto-photography.png";
import TheLabDonutModeling from "@/assets/images/the-lab/the-lab-donut-modeling.png";
import TheLabDesignersHub from "@/assets/images/the-lab/the-lab-designers-hub.png";
import type { ExploreGridItem, ExploreGridRow } from "@/types/exploreGridItem";

export const EXPLORE_SANDBOX_ITEMS: ExploreGridItem[] = [
  {
    id: "sandbox-event-parser",
    company: "The Lab",
    title: "AI Event Image Parser",
    video: TheLabEventParserVideo,
    link: "https://perm-slaw-92786319.figma.site/",
    badges: ["AI", "Prototyping", "0→1"],
    filterTags: ["featured", "ai", "zero-to-one"],
  },
  {
    id: "sandbox-photography",
    company: "The Lab",
    title: "Fausto’s Photography Redesign",
    image: TheLabFaustoPhotography,
    link: "https://faustophotography.com/",
    badges: ["UX", "UI", "Branding"],
    filterTags: ["featured", "design-systems", "zero-to-one"],
  },
  {
    id: "sandbox-donut",
    company: "The Lab",
    title: "3D Donut Modeling",
    image: TheLabDonutModeling,
    link: "https://dribbble.com/shots/25404595-Donuts",
    badges: ["3D", "Personal"],
    filterTags: ["featured", "zero-to-one"],
  },
  {
    id: "sandbox-designers-hub",
    company: "The Lab",
    title: "Designing a Hub of Learning Resources for Creatives",
    image: TheLabDesignersHub,
    link: "https://dribbble.com/shots/20564886-Designers-Hub",
    badges: ["UX", "UI", "Research"],
    filterTags: ["featured", "research", "zero-to-one"],
  },
];

/** 2×2 grid for sandbox experiments */
export const SANDBOX_GRID_ROWS: ExploreGridRow[] = [
  { type: "pair", itemIds: ["sandbox-event-parser", "sandbox-photography"] },
  { type: "pair", itemIds: ["sandbox-donut", "sandbox-designers-hub"] },
];
