import type { AppLocale } from "@/i18n/routing";

/**
 * Folder of the app screenshots per locale. The English pages show captures
 * whose sample vault content is English too (decision 2026-12-07).
 * shortcut: en still points at the Turkish-content captures; set it to
 * "/screens/en" once the English captures land there under the same names.
 */
export const SCREENS_DIR: Record<AppLocale, string> = {
  tr: "/screens",
  en: "/screens",
};

/**
 * App Preview video (886x1920, voice and music) per locale. A locale without
 * one shows no video; the English cut is re-shot with English content.
 */
export const PREVIEW_VIDEO: Partial<
  Record<AppLocale, { src: string; poster: string }>
> = {
  tr: {
    src: "/video/app-preview-tr.mp4",
    poster: "/video/app-preview-tr-poster.webp",
  },
};
