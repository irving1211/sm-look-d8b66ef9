import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as service_area_default } from "./service-area_BIBpK3Ym.mjs";
import { t as service_area_geo_default } from "./service-area-geo_DND7Ydgf.mjs";
// src/pages/data/area-map.svg.ts
var area_map_svg_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
var GET = () => {
	const [x, y, w, h] = service_area_geo_default.viewBox;
	const towns = service_area_geo_default.towns;
	const labels = service_area_default.towns.map((t) => `<text x="${esc(towns[t.slug].cx)}" y="${esc(towns[t.slug].cy)}">${esc(t.name)}</text>`).join("");
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#FFFFFF"/><path d="${service_area_geo_default.context}" fill="#E4E1DA" stroke="#FFFFFF" stroke-width="0.8"/>` + service_area_default.towns.map((t) => `<path d="${towns[t.slug].d}" fill="#F6E4E2" stroke="#B11F20" stroke-width="1.2" stroke-linejoin="round"/>`).join("") + `<g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#313131" text-anchor="middle" paint-order="stroke" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${labels}</g></svg>`;
	return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
};
// \0virtual:astro:page:src/pages/data/area-map.svg@_@ts
var page = () => area_map_svg_exports;
export { page };
