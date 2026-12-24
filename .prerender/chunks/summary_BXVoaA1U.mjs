import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS, t as CONFIRMED_ON } from "./service-area_BkXFCYi9.mjs";
import { i as UPDATED, n as PUBLISHED, r as SITE, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
// src/pages/ai/summary.json.ts
var summary_json_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const body = {
		name: BUSINESS.name,
		url: `${SITE}/`,
		type: "Plumber",
		tagline: BUSINESS.tagline,
		description: BUSINESS.summary,
		owner: {
			name: BUSINESS.owner,
			title: BUSINESS.ownerTitle,
			license: BUSINESS.license
		},
		contact: {
			phone: BUSINESS.phone,
			email: BUSINESS.email,
			requestForm: `${SITE}/contact/`
		},
		location: {
			locality: BUSINESS.locality,
			region: BUSINESS.region,
			postalCode: BUSINESS.postalCode,
			country: "US",
			note: "Service-area business: no public storefront address."
		},
		hours: BUSINESS.hours,
		serviceArea: {
			baseTown: BUSINESS.locality,
			confirmedTowns: TOWNS.map((t) => t.name),
			confirmedOn: CONFIRMED_ON,
			note: "A town that is not listed is not refused; call to confirm availability."
		},
		services: services_default.map((s) => ({
			name: s.title,
			url: `${SITE}/services/${s.slug}/`
		})),
		profiles: BUSINESS.sameAs,
		resources: {
			llms: `${SITE}/llms.txt`,
			faq: `${SITE}/ai/faq.json`,
			services: `${SITE}/ai/service.json`,
			sitemap: `${SITE}/sitemap.xml`
		},
		datePublished: PUBLISHED,
		dateModified: UPDATED
	};
	return new Response(JSON.stringify(body, null, 2) + "\n", { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/ai/summary.json@_@ts
var page = () => summary_json_exports;
export { page };
