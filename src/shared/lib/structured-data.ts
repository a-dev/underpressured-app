import type { Lang } from "../config/locale";
import { siteConfig } from "../config/site";
import { localizePath } from "./i18n";

const absolute = (path: string) => new URL(path, siteConfig.origin).href;

/** `@id`s that tie the JSON-LD on every page to the same entities. */
export const entityIds = {
  website: absolute("/#website"),
  app: absolute("/#app"),
  author: absolute("/#author"),
} as const;

export const author = {
  "@type": "Person",
  "@id": entityIds.author,
  name: "a-dev",
  url: siteConfig.urls.author,
  sameAs: [siteConfig.urls.author],
} as const;

/** Home → this page, with the home crumb named after the app. */
export function breadcrumbList(lang: Lang, name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: absolute(localizePath("/", lang)),
      },
      { "@type": "ListItem", position: 2, name, item: absolute(localizePath(path, lang)) },
    ],
  } as const;
}
