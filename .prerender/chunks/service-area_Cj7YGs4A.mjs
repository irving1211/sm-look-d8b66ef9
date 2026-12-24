import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, t as $$Base, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { t as areas_default } from "./areas_B0P7LeZ6.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { t as town_heating_default } from "./town-heating_CkMjFkZc.mjs";
import { t as $$ServiceAreaChecker } from "./ServiceAreaChecker_BpMTH5vX.mjs";
// src/pages/service-area.astro
var service_area_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ServiceArea,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$ServiceArea = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$ServiceArea;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const townPages = TOWNS.map((t) => ({
		t,
		a: areas_default.find((a) => a.slug === t.slug),
		h: town_heating_default.towns[t.slug]
	})).filter((x) => x.a);
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: `${origin}${base}`
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Service area",
			item: `${origin}${base}service-area/`
		}]
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Service Area: Saugus, North Shore & Boston | S. Meredith",
		"description": `Check whether Shane serves your town. S. Meredith Plumbing & Heating is based in Saugus, MA and serves ${TOWNS.length} North Shore and Boston-area towns.`,
		"pageType": "service-area",
		"current": "service-area",
		"closing": "Not sure if Shane covers you? Ask him.",
		"net": { towns: false }
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main">${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Service area",
			"picture": "van",
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Towns" }]
		})}<section class="rows" id="area"><div class="hd"><h2>Check your area</h2><p>Shane is based in Saugus. Enter your ZIP code to check your area: confirmed towns open the request form with the town filled in, and anywhere else nearby gets a quick call to confirm.</p></div><div class="body"><div class="row">${renderComponent($$result2, "ServiceAreaChecker", $$ServiceAreaChecker, { "showMap": true })}</div></div></section><section class="rows" id="town-pages"><h2>Pick your town</h2><div class="body"><ul class="pick">${townPages.map(({ t, a, h }) => renderTemplate`<li><a${addAttribute(`${base}areas/${t.slug}/`, "href")}><span class="n">${t.name}</span><span class="t">${a.tagline}${h ? ` ${h.oil}% of homes heat with oil.` : ""}</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "go" })}</span></a></li>`)}</ul><p class="source-line">Heating questions: <a${addAttribute(`${base}heating/`, "href")}>heating help</a> and the <a${addAttribute(`${base}services/oil-to-gas-conversion/`, "href")}>oil to gas conversion guide</a>. Oil shares: <a${addAttribute(town_heating_default.source.census.href, "href")} rel="noopener">U.S. Census, 2019-2023</a>.</p></div></section></main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/service-area.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/service-area.astro";
var $$url = "/sm-look-d8b66ef9/service-area/";
// \0virtual:astro:page:src/pages/service-area@_@astro
var page = () => service_area_exports;
export { page };
