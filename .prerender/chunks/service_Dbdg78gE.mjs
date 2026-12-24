import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { i as UPDATED, r as SITE, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
// src/pages/ai/service.json.ts
var service_json_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const body = {
		name: BUSINESS.name,
		url: `${SITE}/`,
		description: BUSINESS.summary,
		phone: BUSINESS.phone,
		areaServed: TOWNS.map((t) => `${t.name}, ${BUSINESS.region}`),
		emergencyService: BUSINESS.hours,
		dateModified: UPDATED,
		capabilities: services_default.map((s) => ({
			name: s.title,
			url: `${SITE}/services/${s.slug}/`,
			summary: s.meta_desc,
			tagline: s.tagline,
			commonSituations: s.scenarios.map((x) => x.h)
		}))
	};
	return new Response(JSON.stringify(body, null, 2) + "\n", { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/ai/service.json@_@ts
var page = () => service_json_exports;
export { page };
