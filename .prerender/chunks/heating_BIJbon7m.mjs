import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, f as coverPhoto, l as TEL, s as NUM, t as $$Base, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { a as jobs_default } from "./privacy_Cva92IsR.mjs";
import { t as areas_default } from "./areas_B0P7LeZ6.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { t as reviews_default } from "./reviews_CRz4ESws.mjs";
import { t as town_heating_default } from "./town-heating_CkMjFkZc.mjs";
import { t as $$JobTiles } from "./JobTiles_OuX-UIdr.mjs";
// src/pages/heating.astro
var heating_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Heating,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Heating = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Heating;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const contactHref = `${base}contact/?service=boiler-service`;
	const pageUrl = `${origin}${base}heating/`;
	const svc = (slug) => `${base}services/${slug}/`;
	const heatingServices = services_default.filter((s) => s.hub === "heating");
	const picker = [
		{
			name: "No heat at all",
			note: "Safe checks to try, keeping pipes from freezing, 24/7 calls",
			href: svc("no-heat-emergency")
		},
		{
			name: "Still on oil",
			note: "Switching from oil to gas: steps, costs, 2026 rules",
			href: svc("oil-to-gas-conversion")
		},
		{
			name: "No gas line, or want electric heat",
			note: "Electric boilers: install, repair and service",
			href: svc("electric-boilers")
		},
		{
			name: "Old boiler, time to replace",
			note: "High-efficiency, combi, boiler with an indirect tank",
			href: svc("boiler-replacement")
		},
		{
			name: "Boiler leaking, banging or showing a code",
			note: "Repair and yearly service",
			href: svc("boiler-service")
		},
		{
			name: "Hot water but no heat, or the reverse",
			note: "Indirect tanks, combi diverter valves, zones",
			href: svc("indirect-water-heaters")
		},
		{
			name: "Some rooms cold",
			note: "Radiators, baseboard, zone valves, circulators",
			href: svc("radiators-baseboard-heat")
		},
		{
			name: "Steam pipes banging or radiators cold",
			note: "Steam boilers, vents, water level, replacement",
			href: svc("steam-boiler-heating")
		}
	];
	const photoJobs = [
		"saturday-emergency-boiler-replacement",
		"haverhill-five-zone-boiler",
		"lynn-navien-combi-repair"
	].map((slug) => jobs_default.find((j) => j.slug === slug)).filter((j) => Boolean(j));
	const heatReview = reviews_default.reviews.find((r) => r.id === "review-2");
	const towns = TOWNS.map((t) => ({
		...t,
		heat: town_heating_default.towns[t.slug]
	})).filter((t) => t.heat && areas_default.some((a) => a.slug === t.slug));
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
			name: "Heating",
			item: pageUrl
		}]
	};
	const heatingJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "Heating: oil to gas conversions, boiler repair and replacement, no-heat calls",
		serviceType: "Heating",
		url: pageUrl,
		provider: { "@id": `${origin}/#business` },
		areaServed: TOWNS.map((t) => ({
			"@type": "City",
			name: `${t.name}, MA`
		})),
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Heating services",
			itemListElement: heatingServices.map((s) => ({
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: s.title,
					url: `${origin}${base}services/${s.slug}/`
				}
			}))
		}
	};
	const textBody = "Hi Shane, about my heat: ";
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Heating Plumber: Oil to Gas, Boilers, No Heat | S. Meredith",
		"description": "Heating from Saugus to Boston: oil to gas conversions (Shane's specialty), boiler repair and replacement, indirect tanks and 24/7 no-heat calls. 781-820-4592.",
		"pageType": "service",
		"current": "heating",
		"pageMeta": { service_type: "heating" },
		"closing": "Cold house? Call Shane.",
		"textBody": textBody,
		"request": contactHref
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main">${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Heating: oil to gas, boilers, no-heat calls",
			"body": textBody,
			"photo": coverPhoto("heating"),
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Heating" }]
		})}<section class="lead"><p class="say">Shane is the heat guy.</p><p>Switching houses from oil to gas is his specialty, and he takes no-heat calls 24/7 from Saugus to Boston.</p></section><section class="rows" id="heat-picker"><h2>What is your heat doing?</h2><ul class="body pick">${picker.map((r) => renderTemplate`<li><a${addAttribute(r.href, "href")}><span class="n">${r.name}</span><span class="t">${r.note}</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "go" })}</span></a></li>`)}<li><a${addAttribute(TEL, "href")}><span class="n">Not sure? Just call</span><span class="t">${NUM}, 24/7 for emergencies</span><span class="go">${renderComponent($$result2, "Icon", $$Icon, { "name": "phone" })}</span></a></li></ul></section>${heatReview && renderTemplate`<section class="said"><figure><blockquote>“${heatReview.body}”</blockquote><figcaption>${heatReview.name}, Google review: ${heatReview.tag.toLowerCase()}</figcaption></figure></section>`}<section class="jobs" id="heating-work"><h2>Shane's heating work</h2>${renderComponent($$result2, "JobTiles", $$JobTiles, { "jobs": photoJobs })}</section><section class="rows" id="oil-to-gas"><h2>Oil to gas, in short</h2><div class="body"><div class="row"><p>A conversion means gas to the house, a gas line to the equipment, a new gas boiler (usually high-efficiency, or a combi), new venting, and the oil tank out. Three things changed recently:</p><ul class="dots"><li>Mass Save no longer gives rebates or financing for gas, oil or propane equipment, except for income-eligible households.</li><li>The federal 25C tax credit covers improvements made through December 31, 2025.</li><li>Under a 2025 state ruling, new gas customers will generally pay the full cost of connecting once each utility's plan is approved.</li></ul><p>Sources, the step-by-step process and what moves the price are in the <a${addAttribute(svc("oil-to-gas-conversion"), "href")}>oil to gas conversion guide</a>.</p></div></div></section><section class="rows" id="before-winter"><h2>Before the cold comes</h2><div class="body"><div class="row"><p>Shane's own advice every fall: do not wait until you need the heat to find out it does not work.</p><ul class="dots"><li>Have the boiler serviced before the heating season, not during a cold snap.</li><li>Fix drips on the heating pipes now. A slow drip on one customer's indirect tank zone burned out the circulator.</li><li>Shut off and drain outside faucets, take the hoses off, or swap old spigots for frost-free ones.</li><li>Know where your main water shut-off and the boiler switch are.</li></ul></div></div></section><section class="rows" id="heating-towns"><h2>How each town heats</h2><div class="body"><div class="row"><p>Share of occupied homes heated with oil, from the U.S. Census (2019-2023). Each town page has the full numbers, the gas company and Shane's work.</p><ul class="bars">${towns.map((t) => renderTemplate`<li${addAttribute(`--p:${t.heat.oil}%`, "style")} class="hot"><a${addAttribute(`${base}areas/${t.slug}/`, "href")}><b>${t.name}</b><i></i><span>${t.heat.oil}% oil</span> <small>about ${t.heat.oilHomes.toLocaleString("en-US")} homes</small></a></li>`)}</ul><p class="source-line">Source: <a${addAttribute(town_heating_default.source.census.href, "href")} rel="noopener">${town_heating_default.source.census.label}</a>.</p></div></div></section></main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(heatingJsonLd))}<\/script><script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/heating.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/heating.astro";
var $$url = "/sm-look-d8b66ef9/heating/";
// \0virtual:astro:page:src/pages/heating@_@astro
var page = () => heating_exports;
export { page };
