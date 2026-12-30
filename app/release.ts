export const repo = "https://github.com/Vdcds/eldor";

const version = "0.7.3";
const size = "36 MB";
const filename = `eldor-${version}.apk`;
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  filename,
  apk: `/downloads/${filename}`,
  mirror: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ (arm64) · ${size}`,
  sha256: "5a8f5cabd34b2692f56e51525935b8bf47c7163b0862e636f866725de078fe10",
};
