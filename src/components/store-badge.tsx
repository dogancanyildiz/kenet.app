/**
 * App Store entry point. Until the listing exists (url is null) it is a quiet
 * line of secondary text: no frame, no fill, nothing that reads as a control.
 * The words carry the state ("coming soon"), not a disabled look. With a URL
 * it is a real link styled as the accent button. The page picks the url for
 * its language from site.appStoreUrls.
 */
export function StoreBadge({
  url,
  label,
  soonLabel,
}: {
  url: string | null;
  label: string;
  soonLabel: string;
}) {
  if (!url) {
    return (
      <span className="inline-flex min-h-11 items-center font-medium text-text-secondary">
        {soonLabel}
      </span>
    );
  }

  return (
    <a
      href={url}
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 rounded-control bg-accent px-5 py-2.5 font-medium text-on-accent hover:opacity-90"
    >
      {label}
    </a>
  );
}
