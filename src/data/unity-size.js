// Unity install sizes shown in the "How big is Unity 6?" block and in the hero summary.
// Values are decimal gigabytes (1 GB = 1,000,000,000 bytes) from Unity's public release data
// (the same data Unity Hub uses). Android includes the SDK, NDK and OpenJDK.
// When you update them, also update the version, the date and the RU title/description.
export const UNITY_SIZE = {
  version: '6000.7.1f1',
  checked: '2026-12-22',
  // Windows x64
  rows: [
    { id: 'editor', download: 3.9, disk: 9.2 },
    { id: 'android', download: 3.2, disk: 11.4 },
    { id: 'webgl', download: 1.2, disk: 6.3 },
    { id: 'ios', download: 0.6, disk: 3.0 },
    { id: 'il2cpp', download: 0.3, disk: 1.1 }
  ],
  // Rounded from exact bytes, so it can differ from the sum of the rounded rows by 0.1
  total: { download: 9.1, disk: 31.0 },
  // macOS, Apple silicon, editor only
  mac: { download: 5.1, disk: 10.6 },
  // Editor alone on Windows x64: 6000.6.12f1, 6000.3.31f1, 6000.0.85f2
  older: { v66: 8.9, v63: 8.1, v60: 7.8 },
  // Measured on disk: 6000.6.12f1 on an Apple silicon Mac, editor + Android + WebGL
  measured: { disk: 27.1, listed: 26.1 },
  // Library folder in six existing Unity 6 projects
  library: { min: 1.3, max: 10.7 }
};
