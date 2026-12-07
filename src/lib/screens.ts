import type { AppLocale } from "@/i18n/routing";

/**
 * Folder of the app screenshots per locale. The English pages show captures
 * whose sample vault content is English too (decision 2026-12-07); both
 * folders hold the same file names (scripts/optimize-screens.mjs).
 */
export const SCREENS_DIR: Record<AppLocale, string> = {
  tr: "/screens",
  en: "/screens/en",
};

/**
 * App Preview video (886x1920, voice and music) per locale. A locale without
 * one shows no video.
 */
export const PREVIEW_VIDEO: Partial<
  Record<AppLocale, { src: string; poster: string }>
> = {
  tr: {
    src: "/video/app-preview-tr.mp4",
    poster: "/video/app-preview-tr-poster.webp",
  },
  en: {
    src: "/video/app-preview-en.mp4",
    poster: "/video/app-preview-en-poster.webp",
  },
};
