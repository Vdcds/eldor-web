import Image from "next/image";
import { useEffect, useState } from "react";
import { Moon, Pause, Play, RotateCcw, RotateCw } from "lucide-react";

const duration = 3 * 3600 + 17 * 60 + 48;
export function clock(seconds: number) {
  const whole = Math.floor(seconds);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    Math.floor(whole / 3600) +
    ":" +
    pad(Math.floor(whole / 60) % 60) +
    ":" +
    pad(whole % 60)
  );
}

export function AudioDemo() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(3845);
  const [speed, setSpeed] = useState(1);
  const [timer, setTimer] = useState("Off");
  const [end, setEnd] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!playing && !end) return;
    let last = Date.now();
    const tick = () => {
      const current = Date.now();
      const diff = (Math.min(current, end ?? current) - last) / 1000;
      last = current;
      if (playing)
        setTime((previous) =>
          Math.min(duration, previous + Math.max(0, diff) * speed),
        );
      if (end) {
        setNow(current);
        if (current >= end) {
          setPlaying(false);
          setTimer("Off");
          setEnd(null);
        }
      }
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [playing, speed, end]);
  const done = time >= duration;
  const running = playing && !done;
  function seek(value: number) {
    setTime(Math.min(duration, Math.max(0, value)));
    if (value >= duration) setPlaying(false);
  }
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => {
      setPlaying(false);
      setTimer("Off");
      setEnd(null);
    }, 0);
    return () => clearTimeout(id);
  }, [done]);
  return (
    <div className="audio-demo demo">
      <div className="player">
        <Image
          src="/art/orbital-horizons.png"
          alt=""
          width={160}
          height={240}
        />
        <strong>Orbital Horizons</strong>
        <span>Silent playback simulation</span>
        <input
          type="range"
          aria-label="Playback position"
          aria-valuetext={clock(time)}
          min={0}
          max={duration}
          value={Math.floor(time)}
          onChange={(e) => seek(+e.target.value)}
        />
        <div className="time">
          <span>{clock(time)}</span>
          <span>{clock(duration)}</span>
        </div>
        <div className="transport">
          <button onClick={() => seek(time - 15)} aria-label="Back 15 seconds">
            <RotateCcw />
            15
          </button>
          <button
            className="play"
            aria-label={running ? "Pause" : "Play"}
            onClick={() => {
              if (done) setTime(0);
              setPlaying(!running);
            }}
          >
            {running ? <Pause /> : <Play />}
          </button>
          <button
            onClick={() => seek(time + 15)}
            aria-label="Forward 15 seconds"
          >
            15
            <RotateCw />
          </button>
        </div>
      </div>
      <div className="settings">
        <h3>Listen at your pace.</h3>
        <p>
          Try a faster chapter, skip back a sentence or set a timer for bedtime.
        </p>
        <fieldset>
          <legend>Playback speed</legend>
          <div className="options">
            {[0.8, 1, 1.25, 1.5, 1.75, 2, 2.5].map((n) => (
              <button
                key={n}
                aria-pressed={speed === n}
                onClick={() => setSpeed(n)}
              >
                {n}×
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Sleep timer</legend>
          <div className="options">
            {[
              "Off",
              "15 min",
              "30 min",
              "45 min",
              "60 min",
              "End of track",
            ].map((n) => (
              <button
                key={n}
                aria-pressed={timer === n}
                onClick={() => {
                  const start = Date.now();
                  setNow(start);
                  setTimer(n);
                  setEnd(parseInt(n) ? start + parseInt(n) * 60000 : null);
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        {timer !== "Off" && (
          <span className="timer">
            <Moon size={17} />
            Stops{" "}
            {end
              ? "in " + clock(Math.ceil((end - now) / 1000))
              : "at the end of the track"}
          </span>
        )}
      </div>
    </div>
  );
}
