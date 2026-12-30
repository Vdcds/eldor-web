export const repo = "https://github.com/Vdcds/eldor";

const version = "0.6.0";
const size = "131 MB";
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  apk: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ · ${size}`,
  sha256: "ad74cf05f948cc312e35c8ae0b3655e31b472c74d18c69598408bbe89e13753e",
};
