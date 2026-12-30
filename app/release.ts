export const repo = "https://github.com/Vdcds/eldor";

const version = "0.7.1";
const size = "131 MB";
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  apk: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ · ${size}`,
  sha256: "4de58eaff2832d369f86e98bc152f96b713a8ce7d5ddd0f60e377aa3d0450bb5",
};
