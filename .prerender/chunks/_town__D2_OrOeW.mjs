import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, b as monthLabel, m as jobBy, t as $$Base, u as base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { a as jobs_default } from "./privacy_Cva92IsR.mjs";
import { t as areas_default } from "./areas_B0P7LeZ6.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { t as $$Rich } from "./Rich_DsFtOcm1.mjs";
import { t as town_heating_default } from "./town-heating_CkMjFkZc.mjs";
import { t as $$JobTiles } from "./JobTiles_OuX-UIdr.mjs";
// src/pages/areas/[town].astro
var _town__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Town,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
function getStaticPaths() {
	return areas_default.map((a) => ({
		params: { town: a.slug },
		props: { area: a }
	}));
}
var $$Town = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Town;
	const { area } = Astro.props;
	const origin = (Astro.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const textBody = `Hi Shane, I am in ${area.town}. `;
	const contactHref = `${base}contact/?town=${area.slug}`;
	const townJobs = jobs_default.filter((j) => j.town === area.slug);
	const recent = area.recent || [];
	const jobAnswers = area.job_answers || [];
	const relatedJobs = (area.related_jobs || []).map(jobBy).filter(Boolean);
	const heat = town_heating_default.towns[area.slug];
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
			name: `Plumber in ${area.town}`,
			item: `${origin}${base}areas/${area.slug}/`
		}]
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": area.seo_title,
		"description": area.meta_desc,
		"pageType": "town",
		"current": "service-area",
		"pageMeta": { town: area.slug },
		"closing": `In ${area.town}? Call Shane.`,
		"textBody": textBody,
		"request": contactHref,
		"net": { town: area.slug }
	}, {
		"default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main">${renderComponent($$result, "Cover", $$Cover, {
			"h1": area.h1,
			"town": area.town,
			"body": textBody,
			"crumbs": [
				{
					t: "Home",
					href: base
				},
				{
					t: "Towns",
					href: `${base}service-area/`
				},
				{ t: area.town }
			]
		})}<section class="lead"><p class="say">${area.tagline}</p><p>${area.intro}</p></section>${townJobs.length > 0 && renderTemplate`<section class="jobs" id="town-jobs"><h2>Recent work in ${area.town}</h2>${renderComponent($$result, "JobTiles", $$JobTiles, { "jobs": townJobs })}</section>`}${jobAnswers.length > 0 && renderTemplate`<section class="rows" id="town-job-answers"><h2>Water heater, boiler or emergency in ${area.town}</h2><ul class="body">${jobAnswers.map((j) => renderTemplate`<li><h3>${j.h}</h3><p>${j.b}</p><p class="more"><a${addAttribute(`/sm-look-d8b66ef9/${j.href}`, "href")}>${j.link}</a></p></li>`)}</ul></section>`}<section class="rows" id="what-we-see"><h2>What we see in ${area.town}</h2><ul class="body">${area.local_hooks.map((s) => renderTemplate`<li><h3>${s.h}</h3><p>${s.b}</p></li>`)}<li><h3>Job types seen in ${area.town}</h3><ul class="dots">${area.common_calls.map((c) => renderTemplate`<li>${c}</li>`)}</ul></li>${recent.length > 0 && renderTemplate`<li><h3>Lately</h3><ul class="dots">${recent.map((r) => renderTemplate`<li><b>${monthLabel(r.when)}</b> ${r.text}</li>`)}</ul></li>`}</ul></section>${relatedJobs.length > 0 && renderTemplate`<section class="jobs" id="related-jobs"><h2>${area.related_jobs_title || "Related work by Shane"}</h2>${renderComponent($$result, "JobTiles", $$JobTiles, { "jobs": relatedJobs })}</section>`}${heat && renderTemplate`<section class="rows" id="town-heating"><h2>How ${area.town} heats</h2><div class="body"><div class="row"><ul class="bars" aria-hidden="true">${[
			["Gas", heat.gas],
			["Oil", heat.oil],
			["Electric", heat.electric]
		].map(([t, p]) => renderTemplate`<li${addAttribute(`--p:${p}%`, "style")}${addAttribute({ hot: t === "Oil" }, "class:list")}><b>${t}</b><i></i><span>${p}%</span></li>`)}</ul><p>${renderComponent($$result, "Rich", $$Rich, { "text": heat.say })}</p><p class="source-line">Gas company: <a${addAttribute(town_heating_default.source.gas.href, "href")} rel="noopener">${heat.utility}</a>. Numbers: <a${addAttribute(town_heating_default.source.census.href, "href")} rel="noopener">${town_heating_default.source.census.label}</a>${area.slug === "lexington" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`; <a${addAttribute(town_heating_default.notesSource.href, "href")} rel="noopener">${town_heating_default.notesSource.label}</a>` })}`}.</p></div></div></section>`}</main>`,
		"head": ($$result) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/areas/[town].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/areas/[town].astro";
var $$url = "/sm-look-d8b66ef9/areas/[town]/";
// \0virtual:astro:page:src/pages/areas/[town]@_@astro
var page = () => _town__exports;
export { page };
