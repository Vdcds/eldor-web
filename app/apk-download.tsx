import { useId, type ReactNode } from "react";
import { release } from "./release";

export function ApkDownload({ children }: { children: ReactNode }) {
  const hintId = useId();
  return (
    <>
      <a
        className="primary"
        href={release.apk}
        download={release.filename}
        aria-describedby={hintId}
      >
        {children}
        {release.label}
      </a>
      <small id={hintId} className="download-hint">
        Direct same-origin download. Tap “Download anyway” if Android asks, then
        open the APK to install.
      </small>
    </>
  );
}
