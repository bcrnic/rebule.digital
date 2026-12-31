const env = import.meta.env;

export const SITE_URL = (env.VITE_SITE_URL ?? "https://rebule.rs").replace(/\/$/, "");
export const SITE_NAME = "rebule. digital";
export const SITE_TITLE = "rebule. digital | Izrada sajtova i zakazivanje, Novi Sad";
export const SITE_DESCRIPTION =
  "Izrada sajtova u Novom Sadu za male i mikro firme: brzi, moderni sajtovi i zakazivanje termina, fiksna cena unapred. Web studio Bojana Crnića.";
export const SITE_TITLE_EN = "Website design for small businesses | rebule. digital";
export const SITE_DESCRIPTION_EN =
  "Fast, modern websites and online booking for small businesses in Serbia and abroad. Fixed price agreed upfront. Web studio of Bojan Crnić from Novi Sad.";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg?v=9`;

export const FOUNDER = {
  name: "Bojan Crnić",
  linkedin: "https://www.linkedin.com/in/bojan-crni%C4%87-9b3305142/",
};

export const CONTACT = {
  email: env.VITE_CONTACT_EMAIL ?? "bojan@rebule.rs",
  instagram:
    (env.VITE_INSTAGRAM_URL as string | undefined) ?? "https://www.instagram.com/rebule.digital/",
  city: "Novi Sad",
};

/**
 * Adrese stranica se završavaju kosom crtom: Netlify servira folder/index.html i svaku adresu bez
 * kose crte preusmerava na onu sa njom. Fajlovi (slike) ostaju kakvi jesu, a # i ? se čuvaju.
 */
export function withTrailingSlash(path: string) {
  const [, page = "", rest = ""] = path.match(/^([^?#]*)(.*)$/) ?? [];
  return page.endsWith("/") || /\.[a-z0-9]+$/i.test(page) ? path : `${page}/${rest}`;
}

export const absoluteUrl = (path = "/") => `${SITE_URL}${withTrailingSlash(path)}`;
