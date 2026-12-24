import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { i as UPDATED, r as SITE, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
// src/pages/feed.xml.ts
var feed_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var GET = () => {
	const items = [
		...services_default.map((s) => ({
			title: s.title,
			link: `${SITE}/services/${s.slug}/`,
			description: s.meta_desc
		})),
		{
			title: "Our work",
			link: `${SITE}/work/`,
			description: "Photos of recent water heater, boiler and kitchen and bath jobs."
		},
		{
			title: "Service area",
			link: `${SITE}/service-area/`,
			description: `The towns ${BUSINESS.name} serves, with a map and a ZIP code check.`
		},
		{
			title: `About ${BUSINESS.owner}`,
			link: `${SITE}/about/`,
			description: `${BUSINESS.owner} runs ${BUSINESS.name} personally.`
		}
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(BUSINESS.name)}</title>\n  <link>${SITE}/</link>\n  <description>${esc(BUSINESS.summary)}</description>\n  <language>en-us</language>\n  <lastBuildDate>${(/* @__PURE__ */ new Date(`${UPDATED}T00:00:00Z`)).toUTCString()}</lastBuildDate>\n  <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />\n` + items.map((i) => `  <item>\n    <title>${esc(i.title)}</title>\n    <link>${i.link}</link>\n    <guid isPermaLink="true">${i.link}</guid>\n    <description>${esc(i.description)}</description>\n  </item>`).join("\n") + `\n</channel>\n</rss>\n`;
	return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/feed.xml@_@ts
var page = () => feed_xml_exports;
export { page };
