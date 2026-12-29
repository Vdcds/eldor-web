"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { release } from "./release";
import { Modes, type Mode } from "./modes";
import { Reader, Device } from "./reader";

export function Header({
  repo,
  children,
}: {
  repo: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        {children}
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          aria-label="Toggle navigation"
          ref={trigger}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""} id="links" aria-label="Main">
          {["Reader", "Formats", "Privacy", "Download"].map((item) => (
            <a
              key={item}
              href={"#" + item.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
        <a className="github" href={repo}>
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.06-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.04 1.77 2.71 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.31 1.19-3.12-.12-.3-.51-1.48.11-3.08 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.6.23 2.78.12 3.08a4.5 4.5 0 0 1 1.19 3.12c0 4.46-2.72 5.43-5.31 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
          </svg>
          GitHub <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}

function Android() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m17.77 8.34 1.9-3.3a.48.48 0 0 0-.83-.48l-1.93 3.35a12.33 12.33 0 0 0-9.82 0L5.16 4.56a.48.48 0 0 0-.83.48l1.9 3.3A11.4 11.4 0 0 0 .5 17.7h23a11.4 11.4 0 0 0-5.73-9.36ZM6.7 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm10.6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  );
}

export function Experience() {
  const [mode, setMode] = useState<Mode>("Comic");
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = hero.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const scroll = () =>
      element.style.setProperty(
        "--shift",
        media.matches
          ? "0px"
          : Math.min(window.scrollY, element.offsetHeight) * 0.09 + "px",
      );
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    media.addEventListener("change", scroll);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }, i) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (!media.matches)
          target.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 630,
              delay: (i % 3) * 75,
              easing: "cubic-bezier(.16,1,.3,1)",
              fill: "backwards",
            },
          );
      });
    });
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      media.removeEventListener("change", scroll);
    };
  }, []);
  return (
    <>
      <section
        className="hero"
        ref={hero}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = e.currentTarget;
          el.style.setProperty(
            "--x",
            (e.clientX / el.clientWidth - 0.5) * 10 + "deg",
          );
          el.style.setProperty(
            "--y",
            (0.5 - e.clientY / el.clientHeight) * 8 + "deg",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--x");
          e.currentTarget.style.removeProperty("--y");
        }}
      >
        <div className="lake" aria-hidden="true" />
        <div className="wrap spread">
          <div className="lead">
            <h1>
              <span>One place.</span> <span>Every story.</span>
            </h1>
            <p>
              Books, comics, manga and audiobooks.
              <br />
              One private reader for Android.
            </p>
            <div className="actions">
              <a className="primary" href={release.apk}>
                <Android />
                {release.label}
              </a>
              <a className="secondary" href="#reader">
                Try the reader <ArrowDownRight />
              </a>
            </div>
          </div>
          <div className="showcase" data-ui>
            <Device key={mode} mode={mode} />
            <Modes mode={mode} select={setMode} />
          </div>
          <a href="#reader" className="scroll">
            <ArrowDown size={17} />
            Scroll to explore
          </a>
        </div>
      </section>
      <Reader mode={mode} select={setMode} />
    </>
  );
}
