import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, b as monthLabel, f as coverPhoto, h as jobHref, p as hasStory, t as $$Base, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { t as renderScript } from "./script_CcbWJmmR.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { a as service_options_default, i as townBySlug } from "./service-area_BkXFCYi9.mjs";
import { a as jobs_default } from "./privacy_Cva92IsR.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/work.astro
var work_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Work,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Work = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Work;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const request = (service) => `${base}contact/?service=${service}`;
	const groupOrder = [
		"water-heater-replacement",
		"boiler-service",
		"kitchen-bath-remodels",
		"general-plumbing"
	];
	const headings = {
		"water-heater-replacement": "Water heaters",
		"boiler-service": "Boilers",
		"kitchen-bath-remodels": "Kitchen and bath remodels",
		"general-plumbing": "General plumbing, repairs and pumps"
	};
	const where = (job) => [job.town ? townBySlug(job.town)?.name : "", monthLabel(job.date)].filter(Boolean).join(" · ");
	const groups = groupOrder.map((id) => ({
		id,
		option: service_options_default.find((o) => o.id === id),
		service: services_default.find((s) => s.slug === id),
		jobs: jobs_default.filter((j) => j.service === id).map((j) => ({
			...j,
			photos: j.photos.map((p) => ({
				...p,
				src: `${base}${p.src.replace(/^\//, "")}`
			}))
		}))
	})).filter((g) => g.jobs.length);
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
			name: "Our work",
			item: `${origin}${base}work/`
		}]
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Recent Plumbing & Heating Jobs | S. Meredith, Saugus MA",
		"description": "Photos of recent water heater, boiler, remodel and repair plumbing jobs by Shane Meredith in Saugus, Lynn, Somerville, Stoneham and across the North Shore.",
		"pageType": "work",
		"current": "work",
		"closing": "Have a job like these? Call Shane.",
		"data-astro-cid-r3bc3sjw": true
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" data-astro-cid-r3bc3sjw>${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Recent jobs",
			"photo": coverPhoto("work"),
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Our work" }],
			"data-astro-cid-r3bc3sjw": true
		})}<section class="lead" data-astro-cid-r3bc3sjw><p class="say" data-astro-cid-r3bc3sjw>Photos from jobs Shane has finished.</p><p data-astro-cid-r3bc3sjw>Tap a photo to see it larger.</p></section>${groups.map((g) => renderTemplate`<section class="jobs-all"${addAttribute(g.id, "id")} data-astro-cid-r3bc3sjw><h2 data-astro-cid-r3bc3sjw>${headings[g.id] ?? g.option.short}</h2><div${addAttribute(["grid", { odd: g.jobs.length % 2 === 1 }], "class:list")} data-astro-cid-r3bc3sjw>${g.jobs.map((job) => renderTemplate`<figure class="job-card"${addAttribute(job.slug, "id")} data-astro-cid-r3bc3sjw><div class="job-media" role="group"${addAttribute(`${job.title}: ${job.photos.length} ${job.photos.length === 1 ? "photo" : "photos"}`, "aria-label")} data-astro-cid-r3bc3sjw>${job.photos.map((photo, i) => renderTemplate`<a class="ph"${addAttribute(photo.src, "href")} data-lightbox${addAttribute(i > 0, "hidden")} data-astro-cid-r3bc3sjw><img${addAttribute(photo.src, "src")}${addAttribute(`${photo.src.replace(/-900\.webp$/, "-480.webp")} 480w, ${photo.src} ${photo.width}w`, "srcset")} sizes="(max-width:959px) 46vw, 28vw"${addAttribute(photo.alt || `${job.title}, photo ${i + 1} of ${job.photos.length}`, "alt")}${addAttribute(photo.width, "width")}${addAttribute(photo.height, "height")} loading="lazy" decoding="async" data-astro-cid-r3bc3sjw>${i === 0 && job.photos.length > 1 && renderTemplate`<span class="count" data-astro-cid-r3bc3sjw>${job.photos.length} photos</span>`}</a>`)}</div><figcaption data-astro-cid-r3bc3sjw><h3 data-astro-cid-r3bc3sjw>${job.title}</h3>${where(job) && renderTemplate`<span class="when" data-astro-cid-r3bc3sjw>${where(job)}</span>`}<p${addAttribute({ cut: hasStory(job) }, "class:list")} data-astro-cid-r3bc3sjw>${job.desc}</p>${hasStory(job) && renderTemplate`<a class="story-link"${addAttribute(jobHref(job), "href")} data-astro-cid-r3bc3sjw>Read the job story</a>`}</figcaption></figure>`)}</div><p class="act group-actions" data-astro-cid-r3bc3sjw><a class="btn btn-primary"${addAttribute(request(g.id), "href")} data-astro-cid-r3bc3sjw>Request ${g.option.short.toLowerCase()} service</a>${g.service && renderTemplate`<a class="quiet"${addAttribute(`${base}services/${g.id}/`, "href")} data-astro-cid-r3bc3sjw>What it covers${renderComponent($$result2, "Icon", $$Icon, {
			"name": "go",
			"data-astro-cid-r3bc3sjw": true
		})}</a>`}</p></section>`)}</main><dialog id="lightbox" class="lightbox" aria-label="Job photo" data-astro-cid-r3bc3sjw><div class="lb-frame" data-astro-cid-r3bc3sjw><button type="button" class="lb-close" aria-label="Close photo" data-astro-cid-r3bc3sjw>×</button><button type="button" class="lb-nav lb-prev" aria-label="Previous photo" data-astro-cid-r3bc3sjw>‹</button><div class="lb-stage" data-astro-cid-r3bc3sjw></div><button type="button" class="lb-nav lb-next" aria-label="Next photo" data-astro-cid-r3bc3sjw>›</button><p class="lb-cap" aria-live="polite" data-astro-cid-r3bc3sjw></p></div></dialog>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}${renderScript($$result, "D:/AgenticHub/projects/smeredith-next/src/pages/work.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/work.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/work.astro";
var $$url = "/sm-look-d8b66ef9/work/";
// \0virtual:astro:page:src/pages/work@_@astro
var page = () => work_exports;
export { page };
