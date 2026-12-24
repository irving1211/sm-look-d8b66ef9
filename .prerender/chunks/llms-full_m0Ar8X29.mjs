import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS, t as CONFIRMED_ON } from "./service-area_BkXFCYi9.mjs";
import { i as UPDATED, r as SITE, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { t as areas_default } from "./areas_B0P7LeZ6.mjs";
import { t as homeFaqs } from "./faqs_peP6galo.mjs";
// src/pages/llms-full.txt.ts
var llms_full_txt_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const lines = [
		`# ${BUSINESS.name}`,
		"",
		`> ${BUSINESS.summary}`,
		"",
		"## About",
		"",
		`${BUSINESS.name} is owner-operated by ${BUSINESS.owner}, ${BUSINESS.ownerTitle}, holder of ${BUSINESS.license}. The company is based in ${BUSINESS.locality}, ${BUSINESS.region} ${BUSINESS.postalCode} and has no public storefront: it travels to customers.`,
		"",
		`- Phone: ${BUSINESS.phone}`,
		`- Email: ${BUSINESS.email}`,
		`- Hours: ${BUSINESS.hours}`,
		`- Request form: ${SITE}/contact/`,
		`- Content last updated: ${UPDATED}`,
		"",
		"## Services",
		"",
		...services_default.flatMap((s) => [
			`### ${s.title}`,
			"",
			`Page: ${SITE}/services/${s.slug}/`,
			"",
			s.tagline,
			"",
			s.intro,
			"",
			`Common situations: ${s.scenarios.map((x) => x.h).join("; ")}.`,
			""
		]),
		"## Service area",
		"",
		`Confirmed towns (owner-approved ${CONFIRMED_ON}): ${TOWNS.map((t) => t.name).join(", ")}. A town that is not listed is not refused: call ${BUSINESS.phone} to confirm availability.`,
		"",
		...areas_default.flatMap((a) => [
			`### ${a.town}, ${BUSINESS.region}`,
			"",
			`Page: ${SITE}/areas/${a.slug}/`,
			"",
			a.meta_desc,
			""
		]),
		"## Frequently asked questions",
		"",
		...homeFaqs().flatMap((f) => [
			`### ${f.q}`,
			"",
			f.a,
			""
		])
	];
	return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/llms-full.txt@_@ts
var page = () => llms_full_txt_exports;
export { page };
