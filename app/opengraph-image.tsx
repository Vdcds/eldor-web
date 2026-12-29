import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";

export const alt = "Eldor — One place. Every story.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Card() {
  const lake = await readFile("public/art/default-cover.jpg");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#13141C",
        color: "#e8e6df",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingLeft: 70,
          width: 670,
          fontSize: 90,
          letterSpacing: -5,
        }}
      >
        <span
          style={{
            fontSize: 42,
            color: "#C0CAF5",
            marginBottom: 72,
            letterSpacing: -1,
          }}
        >
          Eldor
        </span>
        <span>One place.</span>
        <span>Every story.</span>
      </div>
      {/* next/og renders embedded image data directly. */}
      <img
        alt=""
        src={`data:image/jpeg;base64,${lake.toString("base64")}`}
        width={530}
        height={795}
      />
    </div>,
    size,
  );
}
