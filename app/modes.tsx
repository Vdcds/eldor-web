import { BookOpen, Headphones, PanelsTopLeft } from "lucide-react";
export const modes = ["Comic", "Book", "Audio"] as const;
export type Mode = (typeof modes)[number];
export function Modes({
  mode,
  select,
}: {
  mode: Mode;
  select: (m: Mode) => void;
}) {
  return (
    <div className="modes" role="group" aria-label="Reader mode">
      {modes.map((label, index) => {
        const Icon = [PanelsTopLeft, BookOpen, Headphones][index];
        return (
          <button
            key={label}
            aria-pressed={mode === label}
            onClick={() => select(label)}
          >
            <Icon />
            {label}
          </button>
        );
      })}
    </div>
  );
}
