/**
 * Static metadata for the player names & numbers font library.
 * Kept free of next/font so server-only modules (email, API routes)
 * can import FONT_NAME_BY_ID without pulling the font loader into
 * their bundle.
 */

export type FontMeta = {
  id: string;
  name: string;
  cssVar: string;
  tags: string[];
  bestFor: "both" | "number";
};

export const FONT_META: FontMeta[] = [
  { id: "anton", name: "Anton", cssVar: "--font-anton", tags: ["Block", "Display"], bestFor: "both" },
  { id: "archivo-black", name: "Archivo Black", cssVar: "--font-archivo-black", tags: ["Block", "Display"], bestFor: "both" },
  { id: "bebas-neue", name: "Bebas Neue", cssVar: "--font-bebas-neue", tags: ["Varsity", "Display"], bestFor: "both" },
  { id: "oswald", name: "Oswald", cssVar: "--font-oswald", tags: ["Athletic", "Clean"], bestFor: "both" },
  { id: "barlow-condensed", name: "Barlow Condensed", cssVar: "--font-barlow-condensed", tags: ["Athletic", "Clean"], bestFor: "both" },
  { id: "saira-condensed", name: "Saira Condensed", cssVar: "--font-saira-condensed", tags: ["Athletic", "Clean"], bestFor: "both" },
  { id: "teko", name: "Teko", cssVar: "--font-teko", tags: ["Athletic", "Display"], bestFor: "both" },
  { id: "fjalla-one", name: "Fjalla One", cssVar: "--font-fjalla-one", tags: ["Athletic", "Display"], bestFor: "both" },
  { id: "rajdhani", name: "Rajdhani", cssVar: "--font-rajdhani", tags: ["Tech", "Athletic"], bestFor: "both" },
  { id: "chakra-petch", name: "Chakra Petch", cssVar: "--font-chakra-petch", tags: ["Tech", "Display"], bestFor: "both" },
  { id: "exo-2", name: "Exo 2", cssVar: "--font-exo-2", tags: ["Tech", "Clean"], bestFor: "both" },
  { id: "orbitron", name: "Orbitron", cssVar: "--font-orbitron", tags: ["Tech", "Display"], bestFor: "both" },
  { id: "russo-one", name: "Russo One", cssVar: "--font-russo-one", tags: ["Tech", "Display"], bestFor: "both" },
  { id: "michroma", name: "Michroma", cssVar: "--font-michroma", tags: ["Tech", "Display"], bestFor: "both" },
  { id: "titillium-web", name: "Titillium Web", cssVar: "--font-titillium-web", tags: ["Tech", "Clean"], bestFor: "both" },
  { id: "kanit", name: "Kanit", cssVar: "--font-kanit", tags: ["Athletic", "Clean"], bestFor: "both" },
  { id: "montserrat", name: "Montserrat", cssVar: "--font-montserrat", tags: ["Clean", "Display"], bestFor: "both" },
  { id: "poppins", name: "Poppins", cssVar: "--font-poppins", tags: ["Clean", "Display"], bestFor: "both" },
  { id: "inter", name: "Inter", cssVar: "--font-inter", tags: ["Clean", "Athletic"], bestFor: "both" },
  { id: "league-spartan", name: "League Spartan", cssVar: "--font-league-spartan", tags: ["Block", "Clean"], bestFor: "both" },
  { id: "graduate", name: "Graduate", cssVar: "--font-graduate", tags: ["Varsity", "Block"], bestFor: "number" },
  { id: "alumni-sans", name: "Alumni Sans", cssVar: "--font-alumni-sans", tags: ["Varsity", "Athletic"], bestFor: "both" },
  { id: "bungee", name: "Bungee", cssVar: "--font-bungee", tags: ["Block", "Display"], bestFor: "both" },
  { id: "black-ops-one", name: "Black Ops One", cssVar: "--font-black-ops-one", tags: ["Stencil", "Display"], bestFor: "number" },
  { id: "squada-one", name: "Squada One", cssVar: "--font-squada-one", tags: ["Block", "Athletic"], bestFor: "both" },
  { id: "stardos-stencil", name: "Stardos Stencil", cssVar: "--font-stardos-stencil", tags: ["Stencil", "Display"], bestFor: "number" },
  { id: "saira-stencil-one", name: "Saira Stencil One", cssVar: "--font-saira-stencil-one", tags: ["Stencil", "Display"], bestFor: "number" },
  { id: "roboto-condensed", name: "Roboto Condensed", cssVar: "--font-roboto-condensed", tags: ["Clean", "Athletic"], bestFor: "both" },
  { id: "barlow", name: "Barlow", cssVar: "--font-barlow", tags: ["Clean", "Athletic"], bestFor: "both" },
  { id: "karantina", name: "Karantina", cssVar: "--font-karantina", tags: ["Display", "Athletic"], bestFor: "both" },
];

/** id → display name, e.g. { anton: "Anton", "bebas-neue": "Bebas Neue" }. */
export const FONT_NAME_BY_ID: Record<string, string> = Object.fromEntries(
  FONT_META.map((font) => [font.id, font.name]),
);
