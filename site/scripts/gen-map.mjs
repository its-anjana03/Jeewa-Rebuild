// Generates the dotted world map used by the route hero, and the pin positions on it.
import DottedMap from "dotted-map";
import { writeFileSync } from "node:fs";

const region = { lat: { min: -50, max: 62 }, lng: { min: -95, max: 182 } };
const map = new DottedMap({ height: 92, grid: "diagonal", region });
const svg = map.getSVG({ radius: 0.3, color: "#ffffff", shape: "circle", backgroundColor: "transparent" });
writeFileSync("public/images/world-dots.svg", svg);

const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
const places = {
  origin: { lat: 6.9, lng: 79.92 },
  "australia:Brisbane": { lat: -27.47, lng: 153.03 },
  "australia:Melbourne": { lat: -37.81, lng: 144.96 },
  "australia:Perth": { lat: -31.95, lng: 115.86 },
  "new-zealand:Auckland": { lat: -36.85, lng: 174.76 },
  "united-kingdom:London": { lat: 51.5, lng: -0.12 },
  "canada:Toronto": { lat: 43.65, lng: -79.38 },
  "malaysia:Kuala Lumpur": { lat: 3.14, lng: 101.69 },
  "singapore:Singapore": { lat: 1.35, lng: 103.82 },
};
const pins = {};
for (const [k, p] of Object.entries(places)) {
  const pin = map.getPin(p);
  pins[k] = { x: pin.x, y: pin.y };
}
writeFileSync("src/content/map-pins.json", JSON.stringify({ width: +vb[1], height: +vb[2], pins }, null, 1));
console.log(vb[1], vb[2], Object.keys(pins).length, (svg.length / 1024).toFixed(0) + "KB");
