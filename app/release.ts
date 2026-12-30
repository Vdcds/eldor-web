export const repo = "https://github.com/Vdcds/eldor";

const version = "0.7.2";
const size = "35 MB";
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  apk: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ (arm64) · ${size}`,
  sha256: "4878ed52649897af1b400d0d9e9e5d2af4536ea53e909ac114e45e5acf750b14",
};
