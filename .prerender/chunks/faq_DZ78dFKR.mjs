import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { i as UPDATED, r as SITE, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { t as homeFaqs } from "./faqs_peP6galo.mjs";
// src/pages/ai/faq.json.ts
var faq_json_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const body = {
		business: BUSINESS.name,
		url: `${SITE}/`,
		dateModified: UPDATED,
		faqs: homeFaqs().map((f) => ({
			question: f.q,
			answer: f.a
		}))
	};
	return new Response(JSON.stringify(body, null, 2) + "\n", { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/ai/faq.json@_@ts
var page = () => faq_json_exports;
export { page };
