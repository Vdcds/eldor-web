import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import {
  ArrowLeft,
  BatteryFull,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Signal,
  Wifi,
  ZoomIn,
  ZoomOut,
  Play,
} from "lucide-react";
import { AudioDemo } from "./audio";
import { type Mode, Modes } from "./modes";

const pages = ["ashen-road", "ashen-page", "ashen-volume-2", "ashen-volume-3"];
const descriptions = [
  "A traveler overlooking a city beneath the moon",
  "A hooded traveler crossing a bridge with a lantern",
  "A snowy mountain pass",
  "A citadel under a red sky",
];
const passage = [
  "In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.",
  "“Whenever you feel like criticizing any one,” he told me, “just remember that all the people in this world haven’t had the advantages that you’ve had.”",
  "He didn’t say any more, but we’ve always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that.",
  "In consequence, I’m inclined to reserve all judgments, a habit that has opened up many curious natures to me and also made me the victim of not a few veteran bores.",
];

export function Device({ mode }: { mode: Mode }) {
  const [page, setPage] = useState(mode === "Comic" ? 1 : 0);
  const [saved, setSaved] = useState<string[]>([]);
  const location = mode + page;
  const marked = saved.includes(location);
  const title =
    mode === "Comic"
      ? "The Ashen Road"
      : mode === "Book"
        ? "The Great Gatsby"
        : "Orbital Horizons";
  return (
    <div className="device-wrap">
      <div className="device">
        <div className="screen">
          <div className="status" aria-hidden="true">
            <span>9:41</span>
            <Signal />
            <Wifi />
            <BatteryFull />
          </div>
          <div className="device-title">
            <button
              aria-label="Previous preview page"
              onClick={() => setPage((page + 3) % 4)}
            >
              <ArrowLeft />
            </button>
            <strong>{title}</strong>
            <button
              aria-label="Bookmark preview page"
              aria-pressed={marked}
              onClick={() =>
                setSaved(
                  marked
                    ? saved.filter((item) => item !== location)
                    : [...saved, location],
                )
              }
            >
              <Bookmark fill={marked ? "currentColor" : "none"} />
            </button>
          </div>
          {mode === "Comic" ? (
            <button
              className="device-art"
              aria-label="Turn preview page"
              onClick={() => setPage((page + 1) % 4)}
            >
              <Image
                src={`/art/${pages[page]}.png`}
                alt={descriptions[page]}
                fill
                sizes="340px"
                quality={95}
                preload={page === 1}
              />
            </button>
          ) : mode === "Book" ? (
            <button
              className="device-text"
              onClick={() => setPage((page + 1) % 4)}
            >
              <strong>Chapter I</strong>
              <span>{passage[page]}</span>
            </button>
          ) : (
            <a href="#reader" className="device-listen">
              <Image
                src="/art/orbital-horizons.png"
                width={184}
                height={276}
                alt=""
              />
              <span>
                <Headphones />
                Chapter {page + 1}
              </span>
              <span>
                <Play />
                Try player
              </span>
            </a>
          )}
          <div className="device-bottom">
            <button
              aria-label="Back one preview page"
              onClick={() => setPage((page + 3) % 4)}
            >
              <ChevronLeft />
            </button>
            <div>
              <div className="progress">
                <span style={{ width: (page + 1) * 25 + "%" }} />
              </div>
              <span>
                {mode === "Audio" ? "Chapter" : "Page"} {page + 1} of 4
              </span>
            </div>
            <button
              aria-label="Next preview page"
              onClick={() => setPage((page + 1) % 4)}
            >
              <ChevronRight />
            </button>
          </div>
          <div className="gesture" />
        </div>
      </div>
    </div>
  );
}

function Options({
  name,
  values,
  value,
  change,
}: {
  name: string;
  values: string[];
  value: string;
  change: (s: string) => void;
}) {
  return (
    <fieldset>
      <legend>{name}</legend>
      <div className="options">
        {values.map((v) => (
          <button key={v} aria-pressed={v === value} onClick={() => change(v)}>
            {v}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Book() {
  const [theme, setTheme] = useState("Warm Paper");
  const [face, setFace] = useState("Serif");
  const [size, setSize] = useState(19);
  const [leading, setLeading] = useState(1.6);
  return (
    <div className="demo">
      <article
        className="paper"
        aria-label="Book excerpt"
        tabIndex={0}
        data-theme={theme}
        style={{
          fontSize: size,
          lineHeight: leading,
          fontFamily: `var(--${face.toLowerCase()})`,
        }}
      >
        <small>The Great Gatsby · F. Scott Fitzgerald</small>
        <strong>Chapter I</strong>
        {passage.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </article>
      <div className="settings">
        <h3>Set the page.</h3>
        <Options
          name="Reader theme"
          values={["Warm Paper", "Sepia", "Night", "OLED Black"]}
          value={theme}
          change={setTheme}
        />
        <Options
          name="Typeface"
          values={["Serif", "Sans", "Mono"]}
          value={face}
          change={setFace}
        />
        <label>
          Font size <output>{size}px</output>
          <input
            type="range"
            min={14}
            max={30}
            value={size}
            onChange={(e) => setSize(+e.target.value)}
          />
        </label>
        <label>
          Line spacing <output>{leading.toFixed(1)}×</output>
          <input
            type="range"
            min={1.2}
            max={2.2}
            step={0.1}
            value={leading}
            onChange={(e) => setLeading(+e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}

function Comic() {
  const [index, setIndex] = useState(1);
  const [old, setOld] = useState<number | null>(null);
  const [turn, setTurn] = useState("Page Curl");
  const [direction, setDirection] = useState("LTR");
  const [filter, setFilter] = useState("Original");
  const [focused, setFocused] = useState(false);
  const rtl = direction === "RTL";
  const start = useRef({ x: 0, y: 0 });
  const art = useRef<HTMLButtonElement>(null);
  function move(delta: number) {
    setOld(index);
    setIndex((index + delta + pages.length) % pages.length);
    setFocused(false);
  }
  function point(e: PointerEvent<HTMLButtonElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--point",
      `${(100 * (e.clientX - box.x)) / box.width}% ${(100 * (e.clientY - box.y)) / box.height}%`,
    );
  }
  function focus() {
    art.current?.style.removeProperty("--point");
    setFocused(!focused);
  }
  const forward =
    old !== null && (index - old + pages.length) % pages.length === 1;
  const reverse = rtl === forward;
  function picture(i: number) {
    return (
      <Image
        src={`/art/${pages[i]}.png`}
        fill
        draggable={false}
        quality={95}
        sizes="(max-width:660px) 90vw, 650px"
        alt={descriptions[i]}
      />
    );
  }
  return (
    <div className="demo">
      <div className="comic">
        <svg aria-hidden="true" width="0" height="0">
          <filter id="sharpen" colorInterpolationFilters="sRGB">
            <feConvolveMatrix
              order="3"
              kernelMatrix="0 -0.5 0 -0.5 3 -0.5 0 -0.5 0"
              preserveAlpha="true"
            />
          </filter>
        </svg>
        <button
          ref={art}
          aria-label="Magnify comic detail"
          aria-pressed={focused}
          className={`comic-page ${filter} ${focused ? "focused" : ""}`}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            start.current = { x: e.clientX, y: e.clientY };
            if (!focused) point(e);
          }}
          onPointerMove={(e) => {
            if (focused) point(e);
          }}
          onClick={(e) => {
            if (e.detail === 0) focus();
          }}
          onPointerUp={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            const dx = e.clientX - start.current.x;
            if (!focused && Math.abs(dx) > 36) {
              const swipedRight = dx > 0;
              move(swipedRight === rtl ? 1 : -1);
              return;
            }
            if (!focused || Math.hypot(dx, e.clientY - start.current.y) < 8)
              setFocused(!focused);
          }}
        >
          <span className="sheet" key={index}>
            {picture(index)}
          </span>
          {old !== null && (
            <span
              aria-hidden="true"
              key={"old" + index}
              onAnimationEnd={() => setOld(null)}
              className={`sheet turning ${turn === "Slide" ? "slide" : "curl"} ${reverse ? "reverse" : ""}`}
            >
              {picture(old)}
            </span>
          )}
        </button>
        <div className="pager">
          <button
            aria-label={rtl ? "Next page" : "Previous page"}
            onClick={() => move(rtl ? 1 : -1)}
          >
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            Page {index + 1} of {pages.length}
          </span>
          <button
            aria-label={rtl ? "Previous page" : "Next page"}
            onClick={() => move(rtl ? -1 : 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="settings">
        <h3>Look a little closer.</h3>
        <p>
          Swipe to turn the page. Tap a detail to magnify it, then drag to
          explore.
        </p>
        <Options
          name="Page turn"
          values={["Slide", "Page Curl"]}
          value={turn}
          change={setTurn}
        />
        <Options
          name="Reading direction"
          values={["LTR", "RTL"]}
          value={direction}
          change={setDirection}
        />
        <Options
          name="Page appearance"
          values={["Original", "Clarity", "Ink"]}
          value={filter}
          change={setFilter}
        />
        <button className="focus" aria-pressed={focused} onClick={focus}>
          {focused ? (
            <>
              <ZoomOut />
              Exit focus
            </>
          ) : (
            <>
              <ZoomIn />
              Focus
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function Reader({
  mode,
  select,
}: {
  mode: Mode;
  select: (m: Mode) => void;
}) {
  return (
    <section id="reader">
      <div className="wrap section">
        <div className="intro">
          <h2 data-reveal>Feel the reader.</h2>
          <div data-reveal>
            <Modes mode={mode} select={select} />
          </div>
        </div>
        <div className="playground" data-ui data-reveal>
          {mode === "Comic" ? (
            <Comic />
          ) : mode === "Book" ? (
            <Book />
          ) : (
            <AudioDemo />
          )}
        </div>
      </div>
    </section>
  );
}
