export const repo = "https://github.com/Vdcds/eldor";

const version = "0.5.0";
const size = "131 MB";
const asset = `${repo}/releases/download/v${version}/eldor-${version}`;

export const release = {
  apk: `${asset}.apk`,
  checksum: `${asset}.sha256`,
  notes: `${repo}/releases/tag/v${version}`,
  label: `Download APK · v${version} (${size})`,
  metadata: `v${version} · Android 7.0+ · ${size}`,
  sha256: "f5e4369ecac755485b24343b513195f0ce64938b3b38e08fd896bb5e4569a960",
};
