/**
 * Display metadata for the internal design system page.
 * Update when tailwind.config.js or src/index.css changes.
 */

export type ColorToken = {
  name: string;
  hex: string;
  tailwind: string;
  group: "primary" | "secondary" | "tertiary" | "greys";
};

export type TypographyToken = {
  id: string;
  label: string;
  element: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
  sample: string;
  cssNote: string;
};

export type FontFamilyToken = {
  id: string;
  label: string;
  className: string;
  sample: string;
};

export type SpacingToken = {
  value: number;
  tailwind: string;
  pixels: string;
};

export type LayoutUtilityToken = {
  className: string;
  description: string;
};

export const DESIGN_SYSTEM_SECTIONS = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "components", label: "Components" },
] as const;

export type DesignSystemSectionId =
  (typeof DESIGN_SYSTEM_SECTIONS)[number]["id"];

export const BRAND_COLORS: ColorToken[] = [
  {
    name: "primary-20",
    hex: "#FBF3EE",
    tailwind: "brand-primary-20",
    group: "primary",
  },
  {
    name: "primary-30",
    hex: "#F7E2D2",
    tailwind: "brand-primary-30",
    group: "primary",
  },
  {
    name: "primary-50",
    hex: "#E5A373",
    tailwind: "brand-primary-50",
    group: "primary",
  },
  {
    name: "secondary-100-text",
    hex: "#0A0B11",
    tailwind: "brand-secondary-100-text",
    group: "secondary",
  },
  {
    name: "secondary-80-bg",
    hex: "#1A1D27",
    tailwind: "brand-secondary-80-bg",
    group: "secondary",
  },
  {
    name: "secondary-60",
    hex: "#2D373E",
    tailwind: "brand-secondary-60",
    group: "secondary",
  },
  {
    name: "secondary-40",
    hex: "#5D7180",
    tailwind: "brand-secondary-40",
    group: "secondary",
  },
  {
    name: "secondary-10",
    hex: "#CFDCE5",
    tailwind: "brand-secondary-10",
    group: "secondary",
  },
  {
    name: "tertiary-20",
    hex: "#EDEEF5",
    tailwind: "brand-tertiary-20",
    group: "tertiary",
  },
  {
    name: "tertiary-10",
    hex: "#F8F9FF",
    tailwind: "brand-tertiary-10",
    group: "tertiary",
  },
  {
    name: "greys-20",
    hex: "#F6F3F3",
    tailwind: "brand-greys-20",
    group: "greys",
  },
  {
    name: "greys-0",
    hex: "#FFFFFF",
    tailwind: "brand-greys-0",
    group: "greys",
  },
];

export const TYPOGRAPHY_SCALE: TypographyToken[] = [
  {
    id: "h1",
    label: "Heading 1",
    element: "h1",
    sample: "Lead with clarity",
    cssNote: "font-acumin, font-black, clamp(2.5rem … 6.5rem)",
  },
  {
    id: "h2",
    label: "Heading 2",
    element: "h2",
    sample: "Case study title",
    cssNote: "font-acumin, font-black, clamp(2rem … 4rem)",
  },
  {
    id: "h3",
    label: "Heading 3",
    element: "h3",
    sample: "Section headline",
    cssNote: "font-acumin, font-black, clamp(1.75rem … 3rem)",
  },
  {
    id: "h4",
    label: "Heading 4",
    element: "h4",
    sample: "Block title",
    cssNote: "font-lato, font-bold, clamp(1.5rem … 2.25rem)",
  },
  {
    id: "h5",
    label: "Heading 5",
    element: "h5",
    sample: "Supporting headline",
    cssNote: "font-lato, 24px, text-brand-secondary-60",
  },
  {
    id: "h6",
    label: "Heading 6",
    element: "h6",
    sample: "Eyebrow label",
    cssNote: "font-lato, uppercase, tracking-[0.5em], text-brand-secondary-40",
  },
  {
    id: "p",
    label: "Body",
    element: "p",
    sample:
      "Body copy for case studies and long-form content. 16px Lato at 145% line height.",
    cssNote: "font-lato, 16px, leading-[145%], #2D373E",
  },
];

export const FONT_FAMILIES: FontFamilyToken[] = [
  {
    id: "acumin",
    label: "Acumin Pro Wide",
    className: "font-acumin",
    sample: "Display & headlines — font-acumin",
  },
  {
    id: "lato",
    label: "Lato",
    className: "font-lato",
    sample: "Body & UI — font-lato",
  },
  {
    id: "roboto",
    label: "Roboto",
    className: "font-roboto",
    sample: "Roboto — font-roboto",
  },
  {
    id: "playfair",
    label: "Playfair Display",
    className: "font-playfair",
    sample: "Playfair Display — font-playfair",
  },
];

export const FLUID_HEADER_NOTE =
  "text-fluid-header — clamp(1.5rem, 10vw + 5rem, 6rem)";

export const SPACING_SCALE: SpacingToken[] = [
  { value: 4, tailwind: "1", pixels: "4px" },
  { value: 6, tailwind: "1.5", pixels: "6px" },
  { value: 8, tailwind: "2", pixels: "8px" },
  { value: 12, tailwind: "3", pixels: "12px" },
  { value: 16, tailwind: "4", pixels: "16px" },
  { value: 20, tailwind: "5", pixels: "20px" },
  { value: 24, tailwind: "6", pixels: "24px" },
  { value: 32, tailwind: "8", pixels: "32px" },
  { value: 48, tailwind: "12", pixels: "48px" },
  { value: 64, tailwind: "16", pixels: "64px" },
  { value: 96, tailwind: "24", pixels: "96px" },
];

export const LAYOUT_UTILITIES: LayoutUtilityToken[] = [
  {
    className: "responsive-width",
    description:
      "Site content width: 90% with max 1660px at 2xl. Used on homepage and marketing pages.",
  },
  {
    className: "responsive-width-case-study",
    description:
      "Narrow reading column for case studies: 90% mobile, up to 900px at 2xl.",
  },
  {
    className: "responsive-section-y-case-study",
    description: "Vertical section padding: py-8 mobile, py-24 from md.",
  },
  {
    className: "case-study-image-border",
    description:
      "Image frame: tertiary background, 16px radius, responsive width.",
  },
  {
    className: "case-study-image-rounded-border",
    description: "Inner image corner radius: 8px.",
  },
];
