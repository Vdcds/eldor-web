"use client";

import { useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { release } from "./release";

export function Checksum() {
  const code = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(release.sha256);
      setStatus("Copied");
    } catch {
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
      setStatus("Copy manually");
    }
  }

  return (
    <div className="checksum" data-reveal>
      <div>
        <a href={release.checksum} aria-label="Download SHA-256 file">
          SHA-256 <Download size={16} />
        </a>
        <button type="button" onClick={copy} onBlur={() => setStatus("Copy")}>
          {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
          <span aria-live="polite">{status}</span>
        </button>
      </div>
      <code ref={code}>{release.sha256}</code>
    </div>
  );
}
