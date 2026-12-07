/**
 * Google font library for the player names & numbers personalization
 * module. Each next/font call must be invoked at module top level and
 * assigned to its own const (a next/font SWC requirement); the
 * resulting `variable` class names mount the --font-* CSS variables
 * consumed by NamesNumbersPreview and AddToInquiry.
 */

import {
  Anton,
  Archivo_Black,
  Bebas_Neue,
  Oswald,
  Barlow_Condensed,
  Saira_Condensed,
  Teko,
  Fjalla_One,
  Rajdhani,
  Chakra_Petch,
  Exo_2,
  Orbitron,
  Russo_One,
  Michroma,
  Titillium_Web,
  Kanit,
  Montserrat,
  Poppins,
  Inter,
  League_Spartan,
  Graduate,
  Alumni_Sans,
  Bungee,
  Black_Ops_One,
  Squada_One,
  Stardos_Stencil,
  Saira_Stencil_One,
  Roboto_Condensed,
  Barlow,
  Karantina,
} from "next/font/google";
import { FONT_META, type FontMeta } from "./font-names";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo-black" });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas-neue" });
const oswald = Oswald({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-oswald" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-barlow-condensed" });
const sairaCondensed = Saira_Condensed({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-saira-condensed" });
const teko = Teko({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-teko" });
const fjallaOne = Fjalla_One({ subsets: ["latin"], weight: "400", variable: "--font-fjalla-one" });
const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-rajdhani" });
const chakraPetch = Chakra_Petch({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-chakra-petch" });
const exo2 = Exo_2({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-exo-2" });
const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-orbitron" });
const russoOne = Russo_One({ subsets: ["latin"], weight: "400", variable: "--font-russo-one" });
const michroma = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-michroma" });
const titilliumWeb = Titillium_Web({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-titillium-web" });
const kanit = Kanit({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kanit" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-poppins" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-inter" });
const leagueSpartan = League_Spartan({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-league-spartan" });
const graduate = Graduate({ subsets: ["latin"], weight: "400", variable: "--font-graduate" });
const alumniSans = Alumni_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-alumni-sans" });
const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--font-bungee" });
const blackOpsOne = Black_Ops_One({ subsets: ["latin"], weight: "400", variable: "--font-black-ops-one" });
const squadaOne = Squada_One({ subsets: ["latin"], weight: "400", variable: "--font-squada-one" });
const stardosStencil = Stardos_Stencil({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-stardos-stencil" });
const sairaStencilOne = Saira_Stencil_One({ subsets: ["latin"], weight: "400", variable: "--font-saira-stencil-one" });
const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-roboto-condensed" });
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-barlow" });
const karantina = Karantina({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-karantina" });

const fontLoaders: Record<string, { className: string; variable: string }> = {
  "anton": anton,
  "archivo-black": archivoBlack,
  "bebas-neue": bebasNeue,
  "oswald": oswald,
  "barlow-condensed": barlowCondensed,
  "saira-condensed": sairaCondensed,
  "teko": teko,
  "fjalla-one": fjallaOne,
  "rajdhani": rajdhani,
  "chakra-petch": chakraPetch,
  "exo-2": exo2,
  "orbitron": orbitron,
  "russo-one": russoOne,
  "michroma": michroma,
  "titillium-web": titilliumWeb,
  "kanit": kanit,
  "montserrat": montserrat,
  "poppins": poppins,
  "inter": inter,
  "league-spartan": leagueSpartan,
  "graduate": graduate,
  "alumni-sans": alumniSans,
  "bungee": bungee,
  "black-ops-one": blackOpsOne,
  "squada-one": squadaOne,
  "stardos-stencil": stardosStencil,
  "saira-stencil-one": sairaStencilOne,
  "roboto-condensed": robotoCondensed,
  "barlow": barlow,
  "karantina": karantina,
};

export type NameFont = FontMeta & {
  className: string;
  /** Mount class that only defines the --font-* CSS variable. */
  variable: string;
};

const byTagThenName = (a: FontMeta, b: FontMeta) =>
  (a.tags[0] ?? "").localeCompare(b.tags[0] ?? "") || a.name.localeCompare(b.name);

export const NAME_FONTS: NameFont[] = FONT_META.map((meta) => ({
  ...meta,
  className: fontLoaders[meta.id].className,
  variable: fontLoaders[meta.id].variable,
})).sort(byTagThenName);

/** Fonts suitable for printing numbers — the full library qualifies. */
export const NUMBER_FONTS: NameFont[] = NAME_FONTS.filter(
  (font) => font.bestFor === "both" || font.bestFor === "number",
);

/**
 * Space-joined next/font variable class names. Mount on an ancestor
 * element (e.g. the product page wrapper) so var(--font-*) resolves.
 * Must use `.variable` (defines --font-*) — `.className` would apply a
 * concrete font-family to the wrapper and leak it to all page content.
 */
export const allFontVariableClassNames = NAME_FONTS.map((f) => f.variable).join(
  " ",
);

export function fontById(id: string): NameFont | undefined {
  return NAME_FONTS.find((font) => font.id === id);
}
