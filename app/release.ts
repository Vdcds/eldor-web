export const repo = "https://github.com/Vdcds/eldor";

const version = "0.7.0";
const size = "131 MB";
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  apk: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ · ${size}`,
  sha256: "bb7666216bb609d0280eb1c29d7aec52a3502229ebcb6fd7a707d6978a4d42a4",
};
