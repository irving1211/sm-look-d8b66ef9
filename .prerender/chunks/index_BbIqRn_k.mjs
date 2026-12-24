import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, f as coverPhoto, i as GROUPS, l as TEL, s as NUM, t as $$Base, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/services/index.astro
var services_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Index;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const hubUrl = `${origin}${base}services/`;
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
			name: "Services",
			item: hubUrl
		}]
	};
	const serviceList = {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Plumbing & heating services",
		itemListElement: services_default.map((s, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: s.title,
			url: `${origin}${base}services/${s.slug}/`
		}))
	};
	const groups = GROUPS.map((g) => ({
		...g,
		items: g.slugs.map((slug) => services_default.find((s) => s.slug === slug))
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Plumbing & Heating Services in Saugus, MA | S. Meredith",
		"description": "Plumbing and heating services from Saugus, MA: emergency repair, water heaters, boilers, gas lines, remodel and new construction plumbing. Call 781-820-4592.",
		"pageType": "services-hub",
		"current": "services",
		"closing": "Not on the list? Ask Shane.",
		"net": { work: false }
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main">${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Plumbing & heating services in Saugus & the North Shore",
			"photo": coverPhoto("services"),
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Services" }]
		})}<section class="lead"><p class="say">You call, Shane answers.</p><p>One licensed, owner-operated plumber for repairs, replacements and new work. Heating is the specialty: start at <a${addAttribute(`${base}heating/`, "href")}>Heating: oil to gas, boilers, no-heat calls</a>. Businesses and apartment buildings: <a${addAttribute(`${base}commercial/`, "href")}>Commercial plumbing</a>.</p></section>${groups.map((g) => renderTemplate`<section class="rows"${addAttribute(g.h.toLowerCase().replace(" ", "-"), "id")}><h2>${g.h}</h2><ul class="body pick">${g.items.map((s) => renderTemplate`<li><a${addAttribute(`${base}services/${s.slug}/`, "href")}><h3 class="n">${s.title}</h3><span class="t">${s.tagline}</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "go" })}</span></a></li>`)}</ul></section>`)}<section class="lead"><p class="say">Something that doesn’t fit a category? Not sure if it’s something Shane does?</p><p><a${addAttribute(TEL, "href")}>Call ${NUM}</a> and ask.</p></section></main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script><script type="application/ld+json">${unescapeHTML(jsonLd(serviceList))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/services/index.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/services/index.astro";
var $$url = "/sm-look-d8b66ef9/services/";
// \0virtual:astro:page:src/pages/services/index@_@astro
var page = () => services_exports;
export { page };
