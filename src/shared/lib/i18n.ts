import { defaultLang, langs, type Lang } from "../config/locale";
import type { Table } from "../types/table";

export function isLang(value: string | undefined): value is Lang {
  return langs.includes(value as Lang);
}

export function toLang(value: string | undefined): Lang {
  return isLang(value) ? value : defaultLang;
}

export function langStaticPaths() {
  return langs.map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
  }));
}

/** The page path without `.html`, `index`, duplicate or trailing slashes. */
export function pagePath(pathname: string): string {
  return (
    pathname
      .replace(/\/{2,}/g, "/")
      .replace(/(index)?\.html$/, "")
      .replace(/(.)\/$/, "$1") || "/"
  );
}

export function stripLang(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first === defaultLang || !isLang(first)) return pathname;
  return `/${rest.join("/")}`;
}

export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = stripLang(path);
  if (lang === defaultLang) return base;
  if (base === "/") return `/${lang}`;
  if (base.startsWith("/#")) return `/${lang}${base.slice(1)}`;
  return `/${lang}${base}`;
}

type SharedLiteral = NonNullable<Table["cellWrap"]>;

/** Widens literal copy types so each language can supply its own strings. Literals in `Keep`, such as screenshot names and block kinds, and shared option values must match English exactly. */
export type Localized<T, Keep extends string = never> = T extends Keep | SharedLiteral
  ? T
  : T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : T extends object
          ? { readonly [K in keyof T]: Localized<T[K], Keep> }
          : T;
