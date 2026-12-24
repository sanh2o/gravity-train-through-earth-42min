const R_M = 6371000, G = 9.81;
export function chordKm(surfaceKm) {
  const theta = Math.min(Math.PI, Math.max(0, Number(surfaceKm) || 0) / 6371);
  return 2 * 6371 * Math.sin(theta / 2);
}
export function uniformTimeMin() {
  return (Math.PI * Math.sqrt(R_M / G)) / 60;
}
export function premTimeMin(surfaceKm) {
  const frac = Math.min(1, Math.max(0, Number(surfaceKm) || 0) / (Math.PI * 6371));
  return 42.20 - 4.0 * Math.pow(frac, 0.8);
}
export function maxDepthKm(surfaceKm) {
  const c = chordKm(surfaceKm) / 2;
  return 6371 - Math.sqrt(Math.max(0, 6371 * 6371 - c * c));
}
export function maxSpeedKms(surfaceKm) {
  const cM = (chordKm(surfaceKm) * 1000) / 2;
  return (cM * Math.sqrt(G / R_M)) / 1000;
}
