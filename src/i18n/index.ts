import de from "./de";
import en from "./en";
import type { Locale } from "@/lib/i18n";

export const dictionaries = { de, en } as const;
export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
export type { Dictionary } from "./de";
