import { defineRouting } from "next-intl/routing";

const locales = ["en", "ar"] as const;
export type LOCALES = (typeof locales)[number];

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: locales,

  // Used when no locale matches
  defaultLocale: "en",
});
