import type { ReactNode } from "react";

type PageSectionProps = {
  children: ReactNode;
  as?: "section" | "header" | "div";
  id?: string;
  /** Replaces the default top padding (the home hero). */
  top?: string;
};

const DEFAULT_TOP = "pt-16 sm:pt-20 lg:pt-24";

/**
 * One vertical band of the page, centred in the shell. Padding is one-sided
 * (top only), so the gap between two bands, and between a PageHeader and the
 * first band, is a single step: 64, 80, 96 px as the viewport grows. The space
 * after the last band comes from `main` in the locale layout.
 */
export function PageSection({
  children,
  as: Tag = "section",
  id,
  top = DEFAULT_TOP,
}: PageSectionProps) {
  return (
    <Tag id={id} className={top}>
      <div className="page-shell">{children}</div>
    </Tag>
  );
}
