import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, l as TEL, s as NUM, t as $$Base, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/commercial.astro
var commercial_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Commercial,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Commercial = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Commercial;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const contactHref = `${base}contact/?service=commercial-plumbing`;
	const pageUrl = `${origin}${base}commercial/`;
	const svc = (slug) => `${base}services/${slug}/`;
	const commercialServices = services_default.filter((s) => s.hub === "commercial");
	const has = (slug) => services_default.some((s) => s.slug === slug);
	const picker = [
		{
			name: "Restaurant or commercial kitchen",
			note: "Grease traps, floor drains, sinks, dishwasher and gas hookups, build-outs",
			href: svc("restaurant-plumbing-grease-traps"),
			slug: "restaurant-plumbing-grease-traps"
		},
		{
			name: "Laundromat",
			note: "Water supply and drains for many machines, hot water, gas to dryers",
			href: svc("laundromat-plumbing"),
			slug: "laundromat-plumbing"
		},
		{
			name: "Apartment or multi-family building",
			note: "For owners, landlords and property managers: water heaters, boilers, repiping",
			href: svc("apartment-building-plumbing"),
			slug: "apartment-building-plumbing"
		},
		{
			name: "Property manager with several buildings",
			note: "One contact for every address: heat, hot water, leaks, code write-ups",
			href: `${svc("apartment-building-plumbing")}#for-property-managers`,
			slug: "apartment-building-plumbing"
		},
		{
			name: "General contractor or remodeler",
			note: "Rough-in to finish, permits and inspections, extra hands on big jobs",
			href: svc("new-construction-plumbing"),
			slug: "new-construction-plumbing"
		},
		{
			name: "Gas line for equipment",
			note: "Ranges, fryers, dryers, water heaters, boilers",
			href: svc("gas-installation"),
			slug: "gas-installation"
		},
		{
			name: "Building boiler or steam heat",
			note: "Replacement, repair and steam systems in older buildings",
			href: svc("boiler-replacement"),
			slug: "boiler-replacement"
		}
	].filter((r) => has(r.slug));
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
			name: "Commercial",
			item: pageUrl
		}]
	};
	const commercialJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "Commercial plumbing: restaurants, laundromats, apartment buildings",
		serviceType: "Commercial plumbing",
		url: pageUrl,
		provider: { "@id": `${origin}/#business` },
		areaServed: TOWNS.map((t) => ({
			"@type": "City",
			name: `${t.name}, MA`
		})),
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Commercial plumbing services",
			itemListElement: commercialServices.map((s) => ({
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: s.title,
					url: `${origin}${base}services/${s.slug}/`
				}
			}))
		}
	};
	const textBody = "Hi Shane, about a job at my business or building: ";
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Commercial Plumber: Restaurants, Laundromats | S. Meredith",
		"description": "Commercial plumbing from Saugus to Boston: restaurants and grease traps, laundromats, apartment buildings. Master plumber Shane Meredith. 781-820-4592.",
		"pageType": "service",
		"current": "commercial",
		"pageMeta": { service_type: "commercial-plumbing" },
		"closing": "Work at your business? Call Shane.",
		"textBody": textBody,
		"request": contactHref
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main">${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Commercial plumbing: restaurants, laundromats, apartment buildings",
			"body": textBody,
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Commercial" }]
		})}<section class="lead"><p class="say">Your business runs on its plumbing.</p><p>Shane is a Massachusetts master plumber, and on big jobs he brings in extra hands so the work keeps moving.</p></section><section class="rows" id="commercial-picker"><h2>What kind of property?</h2><ul class="body pick">${picker.map((r) => renderTemplate`<li><a${addAttribute(r.href, "href")}><span class="n">${r.name}</span><span class="t">${r.note}</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "go" })}</span></a></li>`)}<li><a${addAttribute(TEL, "href")}><span class="n">Something else? Just call</span><span class="t">${NUM}, 24/7 for emergencies</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "phone" })}</span></a></li></ul></section><section class="rows" id="how-it-goes"><h2>How a commercial job goes</h2><ol class="body nums"><li><h3>Send what you have.</h3><p>Photos of the equipment and its labels, the plans if there are any, the address and your opening hours. Text them or use the request form.</p></li><li><h3>Shane looks at the job.</h3><p>He tells you what the work involves and what moves the price before anything starts.</p></li><li><h3>Permit and inspection.</h3><p>Plumbing and gas work in Massachusetts is done under a permit from your town and checked by its inspector.</p></li><li><h3>The work.</h3><p>Shane runs the job himself. On big jobs he brings in extra hands.</p></li></ol></section><section class="rows" id="built-for"><h2>Who this is for</h2><div class="body"><div class="row"><ul class="dots"><li>Restaurant, café and food business owners opening, remodeling or fixing a kitchen: <a${addAttribute(svc("restaurant-plumbing-grease-traps"), "href")}>restaurant plumbing and grease traps</a>.</li><li>Laundromat owners adding machines, changing equipment or fixing hot water: <a${addAttribute(svc("laundromat-plumbing"), "href")}>laundromat plumbing</a>.</li><li>Owners and landlords of apartment and multi-family buildings: <a${addAttribute(svc("apartment-building-plumbing"), "href")}>apartment building plumbing and heating</a>.</li><li>Property managers with several buildings: <a${addAttribute(`${svc("apartment-building-plumbing")}#for-property-managers`, "href")}>one contact for every address</a>.</li><li>General contractors and remodelers who need a master plumber: <a${addAttribute(svc("new-construction-plumbing"), "href")}>new builds, additions and build-outs</a>.</li></ul></div></div></section></main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(commercialJsonLd))}<\/script><script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/commercial.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/commercial.astro";
var $$url = "/sm-look-d8b66ef9/commercial/";
// \0virtual:astro:page:src/pages/commercial@_@astro
var page = () => commercial_exports;
export { page };
