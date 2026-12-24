import { C as unescapeHTML, P as InvalidComponentArgs, Q as AstroError, X as UnavailableAstroGlobal, a as renderComponent, f as renderTemplate, g as defineScriptVars, h as addAttribute, l as renderSlot, m as renderHead, o as Fragment, p as maybeRenderHead, tt as ASTRO_GENERATOR } from "./server_Ca2YeS7c.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { a as formatDate, i as UPDATED, n as PUBLISHED, t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { a as jobs_default, i as storyForJob, t as isPrivacyPublished } from "./privacy_Cva92IsR.mjs";
import { t as areas_default } from "./areas_B0P7LeZ6.mjs";
// node_modules/astro/dist/runtime/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/astro/dist/runtime/server/astro-global.js
function createError(name) {
	return new AstroError({
		...UnavailableAstroGlobal,
		message: UnavailableAstroGlobal.message(name)
	});
}
function createAstro(site) {
	return {
		get site() {
			console.warn(`Astro.site inside getStaticPaths is deprecated and will be removed in a future major version of Astro. Use import.meta.env.SITE instead`);
			return site ? new URL(site) : void 0;
		},
		get generator() {
			console.warn(`Astro.generator inside getStaticPaths is deprecated and will be removed in a future major version of Astro.`);
			return ASTRO_GENERATOR;
		},
		get callAction() {
			throw createError("callAction");
		},
		get clientAddress() {
			throw createError("clientAddress");
		},
		get cookies() {
			throw createError("cookies");
		},
		get csp() {
			throw createError("csp");
		},
		get currentLocale() {
			throw createError("currentLocale");
		},
		get getActionResult() {
			throw createError("getActionResult");
		},
		get isPrerendered() {
			throw createError("isPrerendered");
		},
		get locals() {
			throw createError("locals");
		},
		get originPathname() {
			throw createError("originPathname");
		},
		get params() {
			throw createError("params");
		},
		get preferredLocale() {
			throw createError("preferredLocale");
		},
		get preferredLocaleList() {
			throw createError("preferredLocaleList");
		},
		get props() {
			throw createError("props");
		},
		get redirect() {
			throw createError("redirect");
		},
		get request() {
			throw createError("request");
		},
		get response() {
			throw createError("response");
		},
		get rewrite() {
			throw createError("rewrite");
		},
		get routePattern() {
			throw createError("routePattern");
		},
		get self() {
			throw createError("self");
		},
		get slots() {
			throw createError("slots");
		},
		get url() {
			throw createError("url");
		},
		get session() {
			throw createError("session");
		},
		get cache() {
			throw createError("cache");
		},
		get logger() {
			throw createError("logger");
		}
	};
}
// src/lib/jsonld.js
var jsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
// node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url
var inter_latin_wght_normal_default = "/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2";
// node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2?url
var barlow_condensed_latin_700_normal_default = "/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2";
var GA4_DEFAULT_HOSTS = ["smeredithplumbing.com", "www.smeredithplumbing.com"];
function analyticsConfig(env) {
	const raw = String(env.PUBLIC_GA4_ID ?? "").trim();
	return {
		id: raw.toLowerCase() === "off" ? "" : raw || "G-27Q90RBC50",
		hosts: String(env.PUBLIC_GA4_HOSTS || GA4_DEFAULT_HOSTS.join(",")).split(",").map((h) => h.trim().toLowerCase()).filter(Boolean)
	};
}
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const d = {
		phone: "M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z",
		chat: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4.5V17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		go: "M13.2 4.6 11.4 6.4l4.3 4.3H4v2.6h11.7l-4.3 4.3 1.8 1.8L20.6 12z"
	}[Astro.props.name];
	return renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor"${addAttribute(d, "d")}></path></svg>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/Icon.astro", void 0);
// src/lib/job-dates.js
var MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function monthLabel(ym) {
	const m = /^(\d{4})-(\d{2})$/.exec(String(ym || ""));
	if (!m) return "";
	return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}
// src/lib/one.js
var base = "/sm-look-d8b66ef9/";
var NUM = BUSINESS.phone;
var TEL = "tel:+17818204592";
var MAPS = BUSINESS.googleProfile;
var LICENSE = "9630040-PL-M";
var sms = (body) => `sms:+17818204592?&body=${encodeURIComponent(body)}`;
var svc = (slug) => `${base}services/${slug}/`;
var ADV = {
	0: .453,
	1: .284,
	2: .438,
	3: .436,
	4: .484,
	5: .439,
	6: .44,
	7: .407,
	8: .44,
	9: .435,
	A: .482,
	B: .47,
	C: .464,
	D: .476,
	E: .438,
	F: .421,
	G: .467,
	H: .48,
	I: .23,
	J: .452,
	K: .491,
	L: .426,
	M: .548,
	N: .514,
	O: .473,
	P: .465,
	Q: .461,
	R: .471,
	S: .444,
	T: .468,
	U: .479,
	V: .488,
	W: .689,
	X: .475,
	Y: .474,
	Z: .412,
	" ": .2,
	"&": .603,
	"-": .331,
	",": .211,
	".": .223,
	"?": .437,
	"/": .415,
	"'": .17,
	"’": .188,
	":": .275
};
var ems = (s) => [...s.toUpperCase()].reduce((n, c) => n + (ADV[c] ?? .47), 0);
function coverLines(title, { height = .62, min = 1.9 } = {}) {
	const w = title.split(" ");
	let best = null;
	for (let mask = 0; mask < 1 << w.length - 1; mask += 1) {
		const lines = [[w[0]]];
		for (let i = 1; i < w.length; i += 1) mask >> i - 1 & 1 ? lines.push([w[i]]) : lines.at(-1).push(w[i]);
		if (lines.length > 4 || lines.some((l) => /^(?:&|and|for|to|in|a|of)$/i.test(l.at(-1)))) continue;
		const ks = lines.map((l) => ems(l.join(" ")));
		const h = ks.reduce((n, k) => n + 1 / Math.max(k, min), 0);
		const cost = Math.abs(h - height) * 2 + .12 * (Math.max(...ks) / Math.min(...ks) - 1) + Math.max(0, Math.max(...ks) - 7) * .5;
		if (!best || cost < best.cost) best = {
			cost,
			lines: lines.map((l, i) => ({
				t: l.join(" "),
				k: Math.max(ks[i], min).toFixed(2)
			}))
		};
	}
	return best.lines;
}
function splitTitle(h1) {
	const m = h1.match(/^(.*?)(\?|:|,(?= (?:North|Saugus))| —|(?= in Saugus)) (.*)$/);
	if (!m || m[1].length > 48) return {
		big: h1,
		mark: "",
		tail: ""
	};
	return m[2] === "?" ? {
		big: `${m[1]}?`,
		mark: "",
		tail: m[3]
	} : {
		big: m[1],
		mark: m[2].trim(),
		tail: m[3]
	};
}
var small = (src) => src.replace(/-900\.webp$/, "-480.webp");
var jobBy = (slug) => jobs_default.find((j) => j.slug === slug);
var townName = (slug) => TOWNS.find((t) => t.slug === slug)?.name;
var placeAndDate = (j) => [townName(j.town), monthLabel(j.date)].filter(Boolean).join(", ");
var jobHref = (j) => storyForJob(j.slug) ? `${base}work/${storyForJob(j.slug)}/` : `${base}work/#${j.slug}`;
var hasStory = (j) => Boolean(storyForJob(j.slug));
var COVER = {
	"water-heater-replacement": ["twin-water-heaters", 1],
	"water-heater-repair": ["single-water-heater-brick-cellar", 1],
	"electric-water-heaters": ["heat-pump-and-50-gallon-water-heaters", 0],
	"boiler-service": ["boiler-room-upgrades", 1],
	"boiler-replacement": ["saturday-emergency-boiler-replacement", 1],
	"indirect-water-heaters": ["indirect-tank-replacement-80-gallon", 0],
	"radiators-baseboard-heat": ["boiler-circulator-and-indirect-zone", 2],
	"gas-installation": ["emergency-water-heater-beside-boiler", 1],
	"kitchen-bath-remodels": ["kitchen-bath-remodel", 0],
	"new-construction-plumbing": ["somerville-two-family-remodel-rough-in", 0],
	"sump-pump-ejector-pumps": ["ejector-pump-swap", 0],
	"leak-and-pipe-repair": ["saugus-saddle-valve-leak", 0],
	"general-plumbing": ["somerville-remodel-turned-over", 3],
	heating: ["haverhill-five-zone-boiler", 0],
	services: ["saugus-half-bath-and-water-main", 1],
	work: ["stoneham-second-floor-remodel", 1]
};
function coverPhoto(key) {
	const c = COVER[key];
	if (!c) return null;
	const j = jobBy(c[0]);
	return {
		...j.photos[c[1]],
		job: j
	};
}
var SHORT = {
	"emergency-plumbing": "Emergencies",
	"no-heat-emergency": "No heat",
	"boiler-service": "Boiler repair",
	"boiler-replacement": "New boilers",
	"oil-to-gas-conversion": "Oil to gas",
	"steam-boiler-heating": "Steam heat",
	"radiators-baseboard-heat": "Radiators",
	"indirect-water-heaters": "Indirect tanks",
	"electric-boilers": "Electric boilers",
	"water-heater-replacement": "New water heaters",
	"water-heater-repair": "Water heater repair",
	"electric-water-heaters": "Electric water heaters",
	"leak-and-pipe-repair": "Leaks and pipes",
	"general-plumbing": "Toilets and sinks",
	"gas-installation": "Gas lines",
	"kitchen-bath-remodels": "Baths and kitchens",
	"new-construction-plumbing": "New construction",
	"sump-pump-ejector-pumps": "Pumps",
	"restaurant-plumbing-grease-traps": "Restaurants",
	"laundromat-plumbing": "Laundromats",
	"apartment-building-plumbing": "Apartment buildings"
};
var GROUPS = [
	{
		h: "Heat",
		hub: "heating",
		all: "All heating",
		slugs: [
			"no-heat-emergency",
			"boiler-service",
			"boiler-replacement",
			"oil-to-gas-conversion",
			"steam-boiler-heating",
			"radiators-baseboard-heat",
			"electric-boilers"
		]
	},
	{
		h: "Hot water",
		slugs: [
			"water-heater-repair",
			"water-heater-replacement",
			"electric-water-heaters",
			"indirect-water-heaters"
		]
	},
	{
		h: "Plumbing",
		slugs: [
			"emergency-plumbing",
			"leak-and-pipe-repair",
			"general-plumbing",
			"kitchen-bath-remodels",
			"new-construction-plumbing",
			"gas-installation",
			"sump-pump-ejector-pumps"
		]
	},
	{
		h: "Business",
		hub: "commercial",
		all: "All commercial",
		slugs: [
			"restaurant-plumbing-grease-traps",
			"laundromat-plumbing",
			"apartment-building-plumbing"
		]
	}
];
for (const s of services_default) if (!SHORT[s.slug] || !GROUPS.some((g) => g.slugs.includes(s.slug))) throw new Error(`src/lib/one.js: add "${s.slug}" to SHORT and GROUPS`);
var CLOSING = {
	"emergency-plumbing": "Water where it should not be? Call Shane.",
	"no-heat-emergency": "Cold house? Call Shane.",
	"boiler-service": "Boiler acting up? Call Shane.",
	"boiler-replacement": "Time for a new boiler? Call Shane.",
	"oil-to-gas-conversion": "Done with oil? Call Shane.",
	"steam-boiler-heating": "Pipes banging? Call Shane.",
	"radiators-baseboard-heat": "One room cold? Call Shane.",
	"indirect-water-heaters": "Hot water gone lukewarm? Call Shane.",
	"electric-boilers": "No gas line? Call Shane.",
	"water-heater-replacement": "No hot water? Call Shane.",
	"water-heater-repair": "No hot water? Call Shane.",
	"electric-water-heaters": "Going electric? Call Shane.",
	"leak-and-pipe-repair": "Something leaking? Call Shane.",
	"general-plumbing": "Small job? Call Shane.",
	"gas-installation": "Need a gas line? Call Shane.",
	"kitchen-bath-remodels": "New bath or kitchen? Call Shane.",
	"new-construction-plumbing": "Building? Call Shane.",
	"sump-pump-ejector-pumps": "Wet basement? Call Shane.",
	"restaurant-plumbing-grease-traps": "Kitchen to open? Call Shane.",
	"laundromat-plumbing": "Machines waiting? Call Shane.",
	"apartment-building-plumbing": "Tenants calling? Call Shane."
};
var $$SiteHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteHeader;
	const { current = "", request = `${base}contact/` } = Astro.props;
	const links = [
		{
			id: "heating",
			href: `${base}heating/`,
			label: "Heating"
		},
		{
			id: "commercial",
			href: `${base}commercial/`,
			label: "Commercial"
		},
		{
			id: "services",
			href: `${base}services/`,
			label: "Services"
		},
		{
			id: "work",
			href: `${base}work/`,
			label: "Our work"
		},
		{
			id: "service-area",
			href: `${base}service-area/`,
			label: "Towns"
		},
		{
			id: "about",
			href: `${base}about/`,
			label: "About"
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header top"><a class="brand"${addAttribute(base, "href")}><img${addAttribute(`${base}images/one/logo.webp`, "src")} alt="" width="320" height="153"><span><b>S. Meredith</b>${" "}<i>Plumbing &amp; Heating</i></span></a><nav class="header-nav" aria-label="Main">${links.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(current === l.id ? "page" : void 0, "aria-current")}>${l.label}</a>`)}</nav><div class="header-end"><a class="tr"${addAttribute(MAPS, "href")} target="_blank" rel="noopener nofollow ugc"><span class="star" aria-hidden="true">★</span><b>${"5.0"}</b><span>${"33"} <i>Google </i>reviews</span></a><a class="btn btn-primary header-call"${addAttribute(TEL, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}${NUM}</a><details class="menu" data-menu><summary>Menu</summary><div class="menu-panel"><nav aria-label="Pages">${links.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(current === l.id ? "page" : void 0, "aria-current")}>${l.label}</a>`)}<a class="ask-link"${addAttribute(request, "href")}>Request service</a></nav></div></details></div></header><script>
  (function () {
    var menu = document.querySelector('[data-menu]');
    if (!menu) return;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    addEventListener('pageshow', function () { menu.open = false; });
  })();
<\/script>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/SiteHeader.astro", void 0);
var $$Act = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Act;
	const { body = "Hi Shane, I need a plumber in " } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p class="act"><a class="btn btn-primary"${addAttribute(TEL, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}Call ${NUM}</a><a class="quiet"${addAttribute(sms(body), "href")} data-contact-text>${renderComponent($$result, "Icon", $$Icon, { "name": "chat" })}Text</a></p>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/Act.astro", void 0);
var $$SiteFooter = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$SiteFooter;
	const { closing = "Need a plumber? Call Shane.", body, request = `${base}contact/`, home = false } = Astro2.props;
	const email = "shane@smeredithplumbing.com";
	return renderTemplate`${maybeRenderHead($$result)}<footer class="site-footer end on-dark"><h2 class="closing"${addAttribute(home ? "contact" : void 0, "id")}>${closing}</h2>${renderComponent($$result, "Act", $$Act, { "body": body })}${!Astro2.url.pathname.startsWith(`/sm-look-d8b66ef9/contact/`) && renderTemplate`<p class="form">Can’t talk now? <a${addAttribute(request, "href")}>Send a request</a> and Shane calls you back.</p>`}${home && renderTemplate`<nav class="fl" aria-label="What Shane does"><b>What Shane does</b>${[
		["emergency-plumbing"],
		["no-heat-emergency"],
		["boiler-service"],
		["boiler-replacement"],
		["oil-to-gas-conversion"],
		["steam-boiler-heating"],
		["water-heater-replacement", "Water heaters"],
		["radiators-baseboard-heat"],
		["leak-and-pipe-repair"],
		["general-plumbing"],
		["gas-installation"],
		["kitchen-bath-remodels"],
		["new-construction-plumbing"],
		["sump-pump-ejector-pumps"]
	].map(([s, t]) => renderTemplate`<a${addAttribute(svc(s), "href")}>${t || SHORT[s]}</a>`)}</nav>`}<nav class="fl" aria-label="Footer"><a${addAttribute(`${base}about/`, "href")}>About Shane</a><a${addAttribute(`${base}about/#reviews`, "href")}>Reviews</a><a${addAttribute(`${base}work/`, "href")}>Real jobs</a><a${addAttribute(`${base}services/`, "href")}>All services</a><a${addAttribute(`${base}service-area/`, "href")}>All 14 towns</a><a href="https://www.facebook.com/people/S-Meredith-Plumbing-Heating/61577781267131/" rel="noopener" target="_blank">Facebook</a><a href="https://www.instagram.com/s.meredith_plumbing_heating/" rel="noopener" target="_blank">Instagram</a>${isPrivacyPublished(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, { _: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe" })) && renderTemplate`<a${addAttribute(`/sm-look-d8b66ef9/privacy/`, "href")}>Privacy</a>`}</nav><p class="fine">S. Meredith Plumbing &amp; Heating, Saugus, MA. Master plumber, MA Lic. <span class="nw">${LICENSE}</span>. 24/7 emergency services. <a${addAttribute(`mailto:${email}`, "href")}>${email}</a></p><p class="fine">© ${(/* @__PURE__ */ new Date()).getFullYear()} S. Meredith Plumbing &amp; Heating. Updated <time${addAttribute(UPDATED, "datetime")}>${formatDate(UPDATED)}</time>. Website by <a href="https://www.instagram.com/icbizsystems/" rel="noopener" target="_blank">IC Business Systems</a>.</p></footer>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/SiteFooter.astro", void 0);
var $$Network = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Network;
	const { town, service, towns = true, work = true } = Astro.props;
	const linked = TOWNS.filter((t) => areas_default.some((a) => a.slug === t.slug));
	const path = Astro.url.pathname;
	return renderTemplate`${maybeRenderHead($$result)}<section class="net" id="network" aria-labelledby="net-h"><h2 id="net-h">${towns ? `One Shane. ${linked.length} towns.` : "One Shane. Every job."}</h2>${towns && renderTemplate`<ul class="net-towns">${linked.map((t) => renderTemplate`<li><a${addAttribute(`/sm-look-d8b66ef9/areas/${t.slug}/`, "href")}${addAttribute(path === `/sm-look-d8b66ef9/areas/${t.slug}/` ? "page" : void 0, "aria-current")}${addAttribute({ on: town === t.slug }, "class:list")}><span class="vh">Plumber in </span>${t.name}</a></li>`)}</ul>`}${work && renderTemplate`<div class="net-work">${GROUPS.map((g) => renderTemplate`<div><h3>${g.h}</h3><ul>${g.slugs.map((s) => renderTemplate`<li><a${addAttribute(svc(s), "href")}${addAttribute(path === svc(s) ? "page" : void 0, "aria-current")}${addAttribute({ on: service === s }, "class:list")}>${SHORT[s]}</a></li>`)}${g.hub && renderTemplate`<li><a${addAttribute(`/sm-look-d8b66ef9/${g.hub}/`, "href")}${addAttribute(path === `/sm-look-d8b66ef9/${g.hub}/` ? "page" : void 0, "aria-current")}><b>${g.all}</b></a></li>`}</ul></div>`)}</div>`}</section>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/Network.astro", void 0);
var $$Base = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Base;
	const { title = "S. Meredith Plumbing & Heating | Saugus, MA Plumber", description = "Owner-operated plumber in Saugus, MA. Water heaters, boilers, gas lines, remodels and 24/7 emergency service. Call 781-820-4592.", noindex = false, pageType = "page", pageMeta = {}, faqs = [], current = "", header = true, footer = true, closing, textBody = "Hi Shane, I need a plumber in ", request, net = {}, bar = true } = Astro2.props;
	const site = "https://smeredithplumbing.com";
	const publicEmail = "shane@smeredithplumbing.com";
	const business = "S. Meredith Plumbing & Heating";
	const areaServed = TOWNS.map((t) => t.name);
	const localBusinessJsonLd = {
		"@context": "https://schema.org",
		"@type": "Plumber",
		"@id": `${site}/#business`,
		name: business,
		url: `${site}/`,
		image: `${site}/images/logo.jpg`,
		logo: {
			"@type": "ImageObject",
			url: `${site}/images/logo.jpg`,
			width: 1156,
			height: 1150
		},
		telephone: "+1-781-820-4592",
		email: publicEmail,
		contactPoint: [{
			"@type": "ContactPoint",
			contactType: "customer service",
			telephone: BUSINESS.phoneE164,
			email: publicEmail,
			availableLanguage: "English"
		}],
		openingHoursSpecification: [{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: [
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday",
				"Sunday"
			],
			opens: "00:00",
			closes: "23:59"
		}],
		priceRange: "$$",
		description: "Owner-operated plumbing and heating company based in Saugus, MA, serving the North Shore and Boston: water heaters, boilers, gas lines, remodel and new-construction plumbing, and 24/7 emergency service.",
		founder: {
			"@type": "Person",
			name: "Shane Meredith"
		},
		hasCredential: {
			"@type": "EducationalOccupationalCredential",
			credentialCategory: "license",
			name: "Massachusetts Master Plumber license 9630040-PL-M",
			recognizedBy: {
				"@type": "GovernmentOrganization",
				name: "Massachusetts Board of State Examiners of Plumbers and Gas Fitters"
			}
		},
		address: {
			"@type": "PostalAddress",
			addressLocality: "Saugus",
			addressRegion: "MA",
			postalCode: "01906",
			addressCountry: "US"
		},
		areaServed: areaServed.map((city) => ({
			"@type": "City",
			name: `${city}, MA`
		})),
		sameAs: BUSINESS.sameAs,
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Plumbing & Heating Services",
			itemListElement: [...services_default.map((s) => ({
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: s.title,
					url: `${site}/services/${s.slug}/`
				}
			})), {
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: "General Plumbing Service & Repair"
				}
			}]
		}
	};
	const base = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).BASE_URL;
	const canonicalURL = new URL(Astro2.url.pathname, Astro2.site ?? site).href;
	const websiteJsonLd = pageType === "home" && !noindex ? {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${site}/#website`,
		url: `${site}/`,
		name: business,
		inLanguage: "en-US",
		publisher: { "@id": `${site}/#business` }
	} : null;
	const webPageJsonLd = noindex ? null : {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${canonicalURL}#webpage`,
		url: canonicalURL,
		name: title,
		description,
		inLanguage: "en-US",
		isPartOf: { "@id": `${site}/#website` },
		about: { "@id": `${site}/#business` },
		publisher: { "@id": `${site}/#business` },
		author: {
			"@type": "Person",
			name: BUSINESS.owner,
			jobTitle: BUSINESS.ownerTitle,
			url: `${site}/about/`
		},
		datePublished: PUBLISHED,
		dateModified: UPDATED
	};
	const faqJsonLd = faqs.length ? {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	} : null;
	const gtmId = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_GTM_ID || "";
	const { id: ga4Id, hosts: ga4Hosts } = analyticsConfig(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}));
	return renderTemplate`<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description"${addAttribute(description, "content")}>${noindex && renderTemplate`<meta name="robots" content="noindex, follow">`}${!noindex && renderTemplate`<link rel="canonical"${addAttribute(canonicalURL, "href")}>`}<meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:type" content="website">${!noindex && renderTemplate`<meta property="og:url"${addAttribute(canonicalURL, "content")}>`}<meta property="og:site_name"${addAttribute(business, "content")}><meta property="og:image" content="https://smeredithplumbing.com/images/logo.jpg">${!noindex && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`<meta name="author"${addAttribute(BUSINESS.owner, "content")}><meta property="article:author"${addAttribute(BUSINESS.owner, "content")}><meta property="article:published_time"${addAttribute("2026-10-11", "content")}><meta property="article:modified_time"${addAttribute("2026-12-09", "content")}>` })}`}<link rel="alternate" type="application/rss+xml"${addAttribute(`${business} services and work`, "title")}${addAttribute(`${base}feed.xml`, "href")}><meta name="theme-color" content="#313131"><!-- Both fonts are preloaded so neither swaps in after first paint: that swap is what moved text (and buttons) on
         pages measured without the Inter preload (layout shift 0.02-0.03; zero with it). On a throttled phone (4x CPU,
         9 Mbps) the preloads cost roughly 90 ms of first paint in one A/B and gained about the same in the simulated
         mobile model; the choice favours no movement. Total font weight: 48 KB + 22 KB. See design/DESIGN.md decision log. --><link rel="preload"${addAttribute(inter_latin_wght_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload"${addAttribute(barlow_condensed_latin_700_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="icon" type="image/png"${addAttribute(`${base}images/logo-icon.png`, "href")}><link rel="apple-touch-icon"${addAttribute(`${base}images/logo-icon.png`, "href")}><script type="application/ld+json">${unescapeHTML(jsonLd(localBusinessJsonLd))}<\/script>${websiteJsonLd && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(websiteJsonLd))}<\/script>`}${webPageJsonLd && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(webPageJsonLd))}<\/script>`}${faqJsonLd && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(faqJsonLd))}<\/script>`}${renderSlot($$result, $$slots["head"])}<!-- Controls that need JavaScript (the ZIP checker) are hidden without it; a no-JS path sits next to each. --><noscript><style>.js-only { display: none !important; }</style></noscript>${gtmId && renderTemplate`<script>(function(){${defineScriptVars({ gtmId })}
        // A GTM "Data Layer Variable" named page_url_clean is the page URL without one-time ids or typed towns: use it
        // instead of the built-in Page URL in GA4 tags (see the activation notes).
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ page_url_clean: (function () { try { var u = new URL(location.href); ['lead', 'svc', 'src', 'ha', 'town_other', 'status'].forEach(function (k) { u.searchParams.delete(k); }); return u.toString(); } catch (e) { return location.href; } })() });
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',gtmId);
      })();<\/script>`}${ga4Id && !gtmId && renderTemplate`<script>(function(){${defineScriptVars({
		ga4Id,
		ga4Hosts
	})}
        // Google Analytics 4. Nothing is loaded or sent unless this page is on one of the production hostnames, so local
        // dev, browser tests and *.pages.dev previews never add visits to the real property.
        (function () {
          if (ga4Hosts.indexOf(location.hostname.toLowerCase()) === -1) return;
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga4Id;
          document.head.appendChild(s);
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          // Report the page URL without one-time confirmation ids or visitor-typed towns (UTM tags are kept for attribution).
          window.gtag('config', ga4Id, {
            page_location: (function () {
              try {
                var u = new URL(location.href);
                ['lead', 'svc', 'src', 'ha', 'town_other', 'status'].forEach(function (k) { u.searchParams.delete(k); });
                return u.toString();
              } catch (e) { return location.href; }
            })(),
          });
        })();
      })();<\/script>`}<!-- Pages on this site load ahead of the tap (Chrome, Edge), so moving between them feels like one place. The form is left out. --><script type="speculationrules">${unescapeHTML(JSON.stringify({ prefetch: [{
		where: { and: [
			{ href_matches: "/*" },
			{ not: { href_matches: "/contact/*" } },
			{ not: { href_matches: "/*\\.*" } }
		] },
		eagerness: "moderate"
	}] }))}<\/script>${renderHead($$result)}</head><body${addAttribute({ "no-bar": !bar }, "class:list")} data-track-events${addAttribute(pageType, "data-page-type")}${addAttribute(JSON.stringify(pageMeta), "data-page-meta")}><a class="skip-link" href="#main">Skip to main content</a>${header && renderTemplate`${renderComponent($$result, "SiteHeader", $$SiteHeader, {
		"current": current,
		"request": request
	})}`}${renderSlot($$result, $$slots["default"])}${footer && net && renderTemplate`${renderComponent($$result, "Network", $$Network, { ...net })}`}${footer && renderTemplate`${renderComponent($$result, "SiteFooter", $$SiteFooter, {
		"closing": closing,
		"body": textBody,
		"request": request,
		"home": pageType === "home"
	})}`}${bar && renderTemplate`<div class="bar" id="bar" hidden><a class="btn btn-primary"${addAttribute("tel:+17818204592", "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}Call ${NUM}</a><a class="quiet"${addAttribute(sms(textBody), "href")}>Text</a></div>`}<script>
      // Once the page's own call button has scrolled away, the call stays in reach: a bar on phones, the header on wide screens.
      (() => {
        const b = document.getElementById('bar'), h = document.querySelector('.hero .btn');
        if (h && 'IntersectionObserver' in window) new IntersectionObserver((e) => {
          const last = e[e.length - 1], past = !last.isIntersecting && last.boundingClientRect.top <= 0;
          document.body.classList.toggle('past', past);
          if (b) b.hidden = !past;
        }).observe(h);
      })();
    <\/script><script>
      // First-party event layer. Pushes conversion events to window.dataLayer (consumed by GTM/GA4
      // only when configured) and remembers first-touch attribution for the service form.
      (() => {
        const w = window;
        const body = document.body;
        const pageType = body.dataset.pageType || 'page';
        let pageMeta = {};
        try { pageMeta = JSON.parse(body.dataset.pageMeta || '{}'); } catch (_) {}
        w.dataLayer = w.dataLayer || [];
        const track = (event, params) => {
          const payload = Object.assign({ page_type: pageType, page_path: location.pathname }, pageMeta, params || {});
          w.dataLayer.push(Object.assign({ event }, payload));
          if (typeof w.gtag === 'function') w.gtag('event', event, payload);
        };
        w.smTrack = track;

        // Attribution is kept in sessionStorage only (cleared when the tab closes; never sent to analytics).
        //   first  : the first page of the visit. Written once and never overwritten.
        //   latest : a DIFFERENT campaign tag seen later in the same visit, kept separately.
        try {
          const q = new URLSearchParams(location.search);
          const clip = (v, n) => String(v || '').replace(/[\\u0000-\\u001F\\u007F]/g, '').trim().slice(0, n);
          const tag = { utm_source: clip(q.get('utm_source'), 100), utm_medium: clip(q.get('utm_medium'), 100), utm_campaign: clip(q.get('utm_campaign'), 100) };
          const tagged = tag.utm_source || tag.utm_medium || tag.utm_campaign;
          const stored = JSON.parse(sessionStorage.getItem('sm_attr') || '{}');
          if (!stored.first) {
            let ref = '';
            try {
              const r = new URL(document.referrer);
              if (r.origin !== location.origin) ref = r.origin + r.pathname;
            } catch (_) {}
            stored.first = Object.assign({ landing_page: location.pathname, referrer: ref.slice(0, 300) }, tag);
            sessionStorage.setItem('sm_attr', JSON.stringify(stored));
          } else if (tagged && JSON.stringify([stored.first.utm_source, stored.first.utm_medium, stored.first.utm_campaign]) !== JSON.stringify([tag.utm_source, tag.utm_medium, tag.utm_campaign])) {
            stored.latest = tag;
            sessionStorage.setItem('sm_attr', JSON.stringify(stored));
          }
        } catch (_) {}

        if (pageType === 'service') track('service_page_view');
        if (pageType === 'town') track('town_page_view');

        // Only enumerated ids ever go into event parameters (never names, phones, emails, addresses or free text).
        const ID = /^[a-z0-9-]{1,60}$/;
        document.addEventListener('click', (e) => {
          const link = e.target.closest && e.target.closest('a[href]');
          if (!link) return;
          const href = link.getAttribute('href') || '';
          const section = link.closest('[id], section, header, footer');
          const where = section ? section.id || section.className.split(' ')[0] || section.tagName.toLowerCase() : 'page';
          const params = { link_location: where };
          if (href.startsWith('tel:') || href.startsWith('sms:')) {
            track(href.startsWith('tel:') ? 'phone_click' : 'sms_click', params);
            // gtag.js holds events for about 5 seconds and sends them as one batch. A call or text link hands the phone to
            // the dialer or messages app inside that window, the browser is backgrounded, and the held event was lost (GA4
            // never saw a phone_click from a phone). gtag sends its queue at once, with fetch keepalive, when the page
            // signals pagehide; firing that signal here sends the tap in ~3 ms, before the hand-off. Measured on the live
            // tag 2026-11-17: 5,006 ms without it, 3 ms with it. Navigation to tel:/sms: is not delayed.
            if (typeof w.gtag === 'function') {
              try { w.dispatchEvent(new Event('pagehide')); } catch (_) {}
            }
          }
          else if (/\\/contact\\/?(?:[?#]|$)/.test(href)) {
            try {
              const q = new URL(href, location.href).searchParams;
              if (ID.test(q.get('service') || '')) params.service_type = q.get('service');
              // A town reached through the ZIP/town checker is location data: the checker reports its own enumerated result instead.
              if (ID.test(q.get('town') || '') && !link.closest('[data-area-checker]')) params.town = q.get('town');
            } catch (_) {}
            track('request_form_click', params);
          }
        });
      })();
    <\/script></body></html>`;
}, "D:/AgenticHub/projects/smeredith-next/src/layouts/Base.astro", void 0);
export { jsonLd as C, analyticsConfig as S, createComponent as T, small as _, LICENSE as a, monthLabel as b, SHORT as c, coverLines as d, coverPhoto as f, placeAndDate as g, jobHref as h, GROUPS as i, TEL as l, jobBy as m, $$Act as n, MAPS as o, hasStory as p, CLOSING as r, NUM as s, $$Base as t, base as u, sms as v, createAstro as w, $$Icon as x, splitTitle as y };
