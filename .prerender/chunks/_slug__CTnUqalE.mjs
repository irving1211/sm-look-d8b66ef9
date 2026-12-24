import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, c as SHORT, f as coverPhoto, r as CLOSING, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { a as jobs_default } from "./privacy_Cva92IsR.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { n as plainText, t as $$Rich } from "./Rich_DsFtOcm1.mjs";
import { t as $$Questions } from "./Questions_BRu53Kuz.mjs";
import { t as $$JobTiles } from "./JobTiles_OuX-UIdr.mjs";
// src/pages/services/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
function getStaticPaths() {
	return services_default.map((s) => ({
		params: { slug: s.slug },
		props: { service: s }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Slug;
	const { service } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const textBody = `Hi Shane, I'd like help with: ${service.title}. I am in `;
	const formId = service.service_id ?? service.slug;
	const contactHref = `${base}contact/?service=${formId}`;
	const pageUrl = `${origin}${base}services/${service.slug}/`;
	const hubUrl = `${origin}${base}services/`;
	const extra = service;
	const relatedJobs = extra.jobs ? extra.jobs.map((slug) => jobs_default.find((j) => j.slug === slug)).filter((j) => Boolean(j)).filter((j) => j.slug !== "boiler-manifold-room" || !extra.jobs.includes("haverhill-five-zone-boiler")) : jobs_default.filter((j) => j.service === formId || j.tags?.includes(service.slug)).slice(0, 3);
	const HUBS = {
		heating: {
			label: "Heating",
			link: "All heating help"
		},
		commercial: {
			label: "Commercial",
			link: "All commercial plumbing"
		}
	};
	const hub = extra.hub && HUBS[extra.hub] ? {
		id: extra.hub,
		...HUBS[extra.hub]
	} : null;
	const buildingsLink = !hub || hub.id !== "commercial" ? [
		"water-heater-replacement",
		"boiler-replacement",
		"boiler-service",
		"steam-boiler-heating",
		"gas-installation",
		"new-construction-plumbing",
		"kitchen-bath-remodels",
		"emergency-plumbing",
		"no-heat-emergency",
		"electric-water-heaters",
		"electric-boilers"
	].includes(service.slug) : false;
	const approvedTowns = TOWNS.map((t) => t.name);
	const qa = service.qa || [];
	const faqs = qa.map((item) => ({
		q: item.q,
		a: plainText(item.a)
	}));
	const serviceJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		serviceType: service.title,
		name: service.title,
		description: service.meta_desc,
		url: pageUrl,
		provider: { "@id": `${origin}/#business` },
		areaServed: approvedTowns.map((town) => ({
			"@type": "City",
			name: `${town}, MA`
		}))
	};
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: `${origin}${base}`
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Services",
				item: hubUrl
			},
			{
				"@type": "ListItem",
				position: 3,
				name: service.title,
				item: pageUrl
			}
		]
	};
	const id = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
	const more = extra.facts ? extra.facts.items.slice(3) : [];
	const closing = CLOSING[service.slug];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": service.seo_title,
		"description": service.meta_desc,
		"pageType": "service",
		"current": hub ? hub.id : "services",
		"pageMeta": { service_type: service.slug },
		"faqs": faqs,
		"closing": closing,
		"textBody": textBody,
		"request": contactHref,
		"net": { service: service.slug }
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main">${renderComponent($$result2, "Cover", $$Cover, {
			"h1": service.h1,
			"body": textBody,
			"photo": coverPhoto(service.slug),
			"crumbs": [
				{
					t: "Home",
					href: base
				},
				hub ? {
					t: hub.label,
					href: `${base}${hub.id}/`
				} : {
					t: "Services",
					href: `${base}services/`
				},
				{ t: SHORT[service.slug] }
			]
		})}<section class="lead"><p class="say">${service.tagline}</p><p>${service.intro}</p><p class="note"><b>Licensed &amp; code-compliant.</b> ${renderComponent($$result2, "Rich", $$Rich, { "text": service.guarantee })}</p></section><section class="rows qs" id="what-we-handle"><h2>${extra.scenarios_title || "What we handle"}</h2><div class="body">${renderComponent($$result2, "Questions", $$Questions, { "items": service.scenarios })}</div></section>${relatedJobs.length > 0 && renderTemplate`<section class="jobs" id="related-work"><h2>${extra.jobs_title || "Recent jobs like this"}</h2>${renderComponent($$result2, "JobTiles", $$JobTiles, { "jobs": relatedJobs })}</section>`}${extra.steps && renderTemplate`<section class="rows" id="how-it-goes"><h2>${extra.steps_title || "How it goes"}</h2><ol class="body nums">${extra.steps.map((st) => renderTemplate`<li><h3>${st.h}</h3><p>${renderComponent($$result2, "Rich", $$Rich, { "text": st.b })}</p></li>`)}</ol></section>`}${(extra.sections || []).map((sec) => renderTemplate`<section class="rows"${addAttribute(id(sec.h), "id")}><h2>${sec.h}</h2><div class="body"><div class="row">${sec.p.map((para) => renderTemplate`<p>${renderComponent($$result2, "Rich", $$Rich, { "text": para })}</p>`)}${sec.list && renderTemplate`<ul class="dots">${sec.list.map((li) => renderTemplate`<li>${renderComponent($$result2, "Rich", $$Rich, { "text": li })}</li>`)}</ul>`}</div></div></section>`)}${extra.facts && renderTemplate`<section class="rows qs" id="checked-facts"><h2>${extra.facts.title}</h2><div class="body"><div class="row">${extra.facts.intro && renderTemplate`<p>${extra.facts.intro}</p>`}<ul class="dots">${extra.facts.items.slice(0, 3).map((it) => renderTemplate`<li>${it.t} <a${addAttribute(it.href, "href")} rel="noopener">${it.src}</a></li>`)}</ul></div>${more.length > 0 && renderTemplate`<details><summary><h3>${more.length} more facts</h3></summary><div class="ans"><ul class="dots">${more.map((it) => renderTemplate`<li>${it.t} <a${addAttribute(it.href, "href")} rel="noopener">${it.src}</a></li>`)}</ul></div></details>`}<p class="source-line">Checked ${extra.facts.checked}. Rules and prices change; each line links to its source.</p></div></section>`}${qa.length > 0 && renderTemplate`<section class="homeowner-qa rows qs" id="homeowner-questions"><h2>${service.qa_title}</h2><div class="body">${renderComponent($$result2, "Questions", $$Questions, { "items": qa.map((x) => ({
			h: x.q,
			b: x.a,
			list: x.list
		})) })}${service.send_for_quote && renderTemplate`<p class="go-on"><b>Send:</b> ${service.send_for_quote.replace(/^Send with your request: /, "")} <a${addAttribute(contactHref, "href")}>Request a quote</a></p>`}<p class="go-on ways" id="service-towns"><a${addAttribute(`${base}service-area/?service=${formId}#area`, "href")}>Check your ZIP code</a>${hub && renderTemplate`<a${addAttribute(`${base}${hub.id}/`, "href")}>${hub.link}</a>`}${buildingsLink && renderTemplate`<a${addAttribute(`${base}commercial/`, "href")}>Landlord, manager or contractor?</a>`}</p></div></section>`}</main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(serviceJsonLd))}<\/script><script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/services/[slug].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/services/[slug].astro";
var $$url = "/sm-look-d8b66ef9/services/[slug]/";
// \0virtual:astro:page:src/pages/services/[slug]@_@astro
var page = () => _slug__exports;
export { page };
