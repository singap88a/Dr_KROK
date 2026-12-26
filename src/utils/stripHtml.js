import he from "he";

/** Plain text from backend HTML: tags removed and entities such as &#39; decoded. */
export const stripHtml = (html) => he.decode(String(html || "").replace(/<[^>]*>/g, ""));
