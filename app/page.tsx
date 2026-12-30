import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Check,
  BookOpen,
  Headphones,
  PanelsTopLeft,
  Globe,
  FileText,
  Images,
} from "lucide-react";
import { Experience, Header } from "./experience";
import { ApkDownload } from "./apk-download";
import { Checksum } from "./checksum";
import { release, repo } from "./release";

const formats = [
  {
    title: "Comics",
    type: "CBZ / CBR / CB7 / CBT",
    image: "ashen-road",
    icon: PanelsTopLeft,
    description:
      "Swipe through comic archives, including RAR and 7Z files. Tap Focus to read the smallest lettering.",
  },
  {
    title: "Books",
    type: "EPUB / TXT / MD",
    image: "green-between",
    icon: BookOpen,
    description:
      "Choose a typeface and paper tone for each book. Turn pages with the volume keys.",
  },
  {
    title: "Documents",
    type: "PDF",
    image: "ashen-volume-2",
    icon: FileText,
    description:
      "Reflow text, long-press a word to look it up, or switch to Original pages for the diagrams.",
  },
  {
    title: "Audiobooks",
    type: "MP3 / M4B + more",
    image: "orbital-horizons",
    icon: Headphones,
    description:
      "Keep listening in the background. A persistent mini-player keeps your place as you browse.",
  },
  {
    title: "Manga",
    type: "Images / ZIP",
    image: "blade-of-silence",
    icon: Images,
    description:
      "Eldor detects right-to-left reading for manga. Turn your phone sideways for a full-width Artwork view.",
  },
  {
    title: "Discovery",
    type: "MangaDex",
    image: "ashen-volume-3",
    icon: Globe,
    description:
      "Search MangaDex and save English chapters to read offline, with credit to the translation group.",
  },
];

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Eldor home">
      <span aria-hidden="true" />
      Eldor
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#reader">
        Skip to reader
      </a>
      <Header repo={repo}>
        <Brand />
      </Header>
      <main id="top">
        <Experience />
        <section id="formats" className="wrap section">
          <div className="intro">
            <h2 data-reveal>A shelf of your own.</h2>
            <p data-reveal>
              Choose “Open with Eldor” in Files, Chrome, Telegram or WhatsApp.
              For a one-tap phone scan, grant Eldor “All files access” in
              Android. Eldor indexes scanned ZIP and CBZ archives, PDFs and
              audiobooks in place.
            </p>
          </div>
          <div className="shelf">
            {formats.map(({ title, type, image, description, icon: Icon }) => (
              <article className="plate" data-reveal key={title}>
                <Image
                  src={`/art/${image}.png`}
                  fill
                  sizes="(max-width: 660px) 100vw, (max-width: 940px) 50vw, 40vw"
                  alt=""
                />
                <div>
                  <h3>{title}</h3>
                  <span>
                    <Icon size={17} />
                    {type}
                  </span>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="privacy">
          <div className="wrap section manifesto">
            <div>
              <h2 data-reveal>Yours to keep.</h2>
              <p data-reveal>
                Your reading history stays on your phone. Pick a folder for your
                Eldor Library and keep a copy of your files, bookmarks and
                reading progress. Restore them together after a reinstall.
              </p>
              <p data-reveal>
                Reading works offline. Eldor checks GitHub for updates
                automatically. MangaDex and word lookup connect only when you
                use them.
              </p>
            </div>
            <dl data-reveal>
              {[
                "Accounts required",
                "Trackers",
                "Cloud uploads required",
                "Clarity & Ink",
                "Eldor Library restore",
              ].map((term, i) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>
                    {i < 3 ? (
                      "0"
                    ) : (
                      <>
                        <Check size={16} />
                        {i === 3 ? "On-device" : "Lossless"}
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="download" className="wrap section release">
          <div className="vista" data-reveal>
            <Image
              src="/art/eldor-vista.png"
              fill
              sizes="(max-width:740px) 100vw, 45vw"
              alt="A reader and a cat overlooking a valley at sunrise"
            />
          </div>
          <div>
            <h2 data-reveal>Automatic update notifications</h2>
            <p data-reveal>
              Eldor checks GitHub Releases when you open the app and every 12
              hours in the background. No account or push server required.
            </p>
            <p data-reveal>
              When a new version arrives, tap the Android notification or the
              banner on Home to download the APK. You can dismiss the banner and
              check for updates later in Profile.
            </p>
            <div className="actions" data-reveal>
              <span className="release-meta">{release.metadata}</span>
              <ApkDownload>
                <Download />
              </ApkDownload>
            </div>
            <div className="release-links" data-reveal>
              <a className="text-link" href={release.mirror}>
                GitHub mirror <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href={release.notes}>
                Release notes <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href={repo}>
                Source code <ArrowUpRight size={17} />
              </a>
            </div>
            <Checksum />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <span>Your quiet corner.</span>
        <a href={repo}>
          GitHub <ArrowUpRight />
        </a>
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
