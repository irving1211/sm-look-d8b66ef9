import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, b as monthLabel, c as SHORT, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { i as townBySlug } from "./service-area_BkXFCYi9.mjs";
import { t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { r as stories } from "./privacy_Cva92IsR.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { a as plainCites, i as hasCites, n as $$Cited, r as CMR, t as $$Questions } from "./Questions_BRu53Kuz.mjs";
import { t as $$JobTiles } from "./JobTiles_OuX-UIdr.mjs";
// src/pages/work/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
function getStaticPaths() {
	return stories().map((s) => ({
		params: { slug: s.slug },
		props: { story: s }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Slug;
	const { story } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const job = story.jobData;
	const service = services_default.find((s) => s.slug === story.service);
	const formId = service.service_id ?? service.slug;
	const town = job.town ? townBySlug(job.town) : void 0;
	const when = monthLabel(job.date);
	const contactHref = `${base}contact/?service=${formId}${job.town ? `&town=${job.town}` : ""}`;
	const photos = job.photos.map((p) => ({
		...p,
		src: `${base}${p.src.replace(/^\//, "")}`
	}));
	const faqs = story.faqs || [];
	const faqsPlain = faqs.map((f) => ({
		q: f.q,
		a: plainCites(f.a)
	}));
	const citesCode = hasCites(JSON.stringify([
		story.answer,
		story.sections,
		faqs
	]));
	const effective = (/* @__PURE__ */ new Date(CMR.effective + "T12:00:00")).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	});
	const relScore = (o) => (job.town && o.jobData.town === job.town ? 2 : 0) + (o.service === story.service || job.tags?.includes(o.service) ? 1 : 0);
	const others = stories().filter((s) => s.slug !== story.slug && s.status === "live").map((o) => ({
		o,
		r: relScore(o)
	})).sort((a, b) => b.r - a.r).slice(0, 3).map((x) => x.o);
	const tagServices = (job.tags || []).filter((t) => t !== service.slug).map((t) => services_default.find((s) => s.slug === t)).filter(Boolean);
	const pageUrl = `${origin}${base}work/${story.slug}/`;
	const background = (story.sources || []).filter((s) => !(citesCode && /248 CMR 10\.00/.test(s.name)));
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
				name: "Our work",
				item: `${origin}${base}work/`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: story.short,
				item: pageUrl
			}
		]
	};
	const textBody = `Hi Shane, I saw your job "${story.short}" and I have the same problem. I am in `;
	const rest = photos.slice(1);
	const tiles = others.map((o) => ({
		...o.jobData,
		label: o.short
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": story.metaTitle,
		"description": story.description,
		"pageType": "job-story",
		"current": "work",
		"pageMeta": {
			service: formId,
			...job.town ? { town: job.town } : {}
		},
		"faqs": faqsPlain,
		"noindex": story.status !== "live",
		"closing": "Same problem? Call Shane.",
		"textBody": textBody,
		"request": contactHref,
		"net": {
			town: job.town,
			service: service.slug
		},
		"data-astro-cid-pznzci7v": true
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" data-astro-cid-pznzci7v>${renderComponent($$result2, "Cover", $$Cover, {
			"h1": story.h1,
			"plain": true,
			"body": textBody,
			"photo": job.photos[0],
			"caption": [town?.name ? `${town.name}, MA` : "", when].filter(Boolean).join(" · "),
			"crumbs": [
				{
					t: "Home",
					href: base
				},
				{
					t: "Our work",
					href: `${base}work/`
				},
				{ t: story.short }
			],
			"data-astro-cid-pznzci7v": true
		})}<section class="lead one" data-astro-cid-pznzci7v><p class="say" data-astro-cid-pznzci7v>${renderComponent($$result2, "Cited", $$Cited, {
			"text": story.answer,
			"data-astro-cid-pznzci7v": true
		})}</p></section>${rest.length > 0 && renderTemplate`<section class="jobs shots" data-astro-cid-pznzci7v><h2 class="vh" data-astro-cid-pznzci7v>More photos from this job</h2><ul${addAttribute(["more-ph", `n${rest.length}`], "class:list")} data-astro-cid-pznzci7v>${rest.map((p, i) => renderTemplate`<li data-astro-cid-pznzci7v><a${addAttribute(p.src, "href")} data-astro-cid-pznzci7v><img${addAttribute(p.src, "src")}${addAttribute(`${p.src.replace(/-900\.webp$/, "-480.webp")} 480w, ${p.src} ${p.width}w`, "srcset")} sizes="(max-width:959px) 46vw, 28vw"${addAttribute(p.alt || `${job.title}, photo ${i + 2}`, "alt")}${addAttribute(p.width, "width")}${addAttribute(p.height, "height")} loading="lazy" decoding="async" data-astro-cid-pznzci7v></a></li>`)}</ul></section>`}${story.sections.map((s) => renderTemplate`<section class="rows" data-astro-cid-pznzci7v><h2 data-astro-cid-pznzci7v>${s.h}</h2><div class="body" data-astro-cid-pznzci7v><div class="row" data-astro-cid-pznzci7v>${s.p.map((para) => renderTemplate`<p data-astro-cid-pznzci7v>${renderComponent($$result2, "Cited", $$Cited, {
			"text": para,
			"data-astro-cid-pznzci7v": true
		})}</p>`)}${s.list && renderTemplate`<ul class="dots" data-astro-cid-pznzci7v>${s.list.map((li) => renderTemplate`<li data-astro-cid-pznzci7v>${renderComponent($$result2, "Cited", $$Cited, {
			"text": li,
			"data-astro-cid-pznzci7v": true
		})}</li>`)}</ul>`}</div></div></section>`)}${faqs.length > 0 && renderTemplate`<section class="rows qs" id="questions" data-astro-cid-pznzci7v><h2 data-astro-cid-pznzci7v>Questions</h2><div class="body" data-astro-cid-pznzci7v>${renderComponent($$result2, "Questions", $$Questions, {
			"cited": true,
			"items": faqs.map((x) => ({
				h: x.q,
				b: x.a
			})),
			"data-astro-cid-pznzci7v": true
		})}</div></section>`}<section class="lead byline" data-astro-cid-pznzci7v><p class="say" data-astro-cid-pznzci7v>Job by Shane Meredith</p><p data-astro-cid-pznzci7v>Master plumber ${BUSINESS.license.match(/\S+$/)?.[0]}. From <a${addAttribute(story.source.href, "href")} rel="noopener" data-astro-cid-pznzci7v>${story.source.label}</a>.${background.length > 0 && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate` Background: ${background.map((s, i) => renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": ($$result4) => renderTemplate`${i > 0 && "; "}<a${addAttribute(s.href, "href")} rel="noopener" data-astro-cid-pznzci7v>${s.name}</a>` })}`)}.` })}`}${citesCode && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate` Code: <a${addAttribute(CMR.official, "href")} rel="noopener" data-astro-cid-pznzci7v>248 CMR 10.00</a>, in force since ${effective}.` })}`}</p><p data-astro-cid-pznzci7v>See also: ${[service, ...tagServices].map((t, i) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`${i > 0 && ", "}<a${addAttribute(`${base}services/${t.slug}/`, "href")} data-astro-cid-pznzci7v>${SHORT[t.slug].toLowerCase()}</a>` })}`)}.</p></section>${tiles.length > 0 && renderTemplate`<section class="jobs" id="other-stories" data-astro-cid-pznzci7v><h2 data-astro-cid-pznzci7v>More of Shane’s jobs</h2>${renderComponent($$result2, "JobTiles", $$JobTiles, {
			"jobs": tiles,
			"data-astro-cid-pznzci7v": true
		})}</section>`}</main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/work/[slug].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/work/[slug].astro";
var $$url = "/sm-look-d8b66ef9/work/[slug]/";
// \0virtual:astro:page:src/pages/work/[slug]@_@astro
var page = () => _slug__exports;
export { page };
