import { useId, type ReactNode } from "react";
import { release } from "./release";

export function ApkDownload({ children }: { children: ReactNode }) {
  const hintId = useId();
  return (
    <>
      <a
        className="primary"
        href={release.apk}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={hintId}
      >
        {children}
        {release.label}
      </a>
      <small id={hintId} className="download-hint">
        Using an in-app browser? Open in Chrome, and tap “Download anyway” if
        Android asks.
      </small>
    </>
  );
}
