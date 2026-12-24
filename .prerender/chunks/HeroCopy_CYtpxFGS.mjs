import { a as renderComponent, f as renderTemplate, h as addAttribute, l as renderSlot, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { t as services_default } from "./services_BgeiwOXg.mjs";
import { a as service_options_default } from "./service-area_BkXFCYi9.mjs";
import { t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { a as jobs_default } from "./privacy_Cva92IsR.mjs";
import { t as reviews_default } from "./reviews_CRz4ESws.mjs";
import { t as homeFaqs } from "./faqs_peP6galo.mjs";
import { t as $$ServiceAreaChecker } from "./ServiceAreaChecker_BpMTH5vX.mjs";
// src/components/HomePage.astro
createAstro("https://irving1211.github.io");
var $$HomePage = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$HomePage;
	const { hero = "baseline", review = false } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const phone = "781-820-4592";
	const phoneTel = "+17818204592";
	const publicEmail = "shane@smeredithplumbing.com";
	const smsHref = `sms:${phoneTel}?body=${encodeURIComponent("Hi Shane — ")}`;
	const googleReviewsUrl = BUSINESS.googleProfile;
	const request = (service = "") => `${base}contact/${service ? `?service=${service}` : ""}`;
	const pageSlugs = new Set(services_default.map((s) => s.slug));
	const rows = [
		"water-heater-replacement",
		"boiler-service",
		"kitchen-bath-remodels",
		"new-construction-plumbing",
		"gas-installation",
		"general-plumbing",
		"emergency-plumbing"
	].map((id) => {
		const o = service_options_default.find((x) => x.id === id);
		return {
			id,
			name: o.short,
			note: o.label,
			details: pageSlugs.has(id) ? `${base}services/${id}/` : `${base}services/`
		};
	});
	const picks = ["Carly C.", "Daniel M."].map((n) => reviews_default.reviews.find((r) => r.name === n));
	const job = jobs_default.find((j) => j.slug === "single-water-heater-open-basement");
	const jobPhoto = job.photos[0];
	const shaneSet = (ext) => [
		240,
		360,
		480,
		720
	].map((w) => `${base}images/hero/shane-${w}.${ext} ${w}w`).join(", ");
	const faqs = homeFaqs();
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "S. Meredith Plumbing & Heating | Saugus, MA Plumber",
		"description": "The plumber who answers the phone. Owner-operated plumbing and heating in Saugus, the North Shore and Boston. 24/7 emergency service. Call 781-820-4592.",
		"pageType": "home",
		"faqs": review ? [] : faqs,
		"noindex": review,
		"data-astro-cid-zkhec6xw": true
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" data-astro-cid-zkhec6xw>${renderSlot($$result2, $$slots["hero"])}<section class="section" id="services" aria-labelledby="need-h" data-astro-cid-zkhec6xw><div class="container" data-astro-cid-zkhec6xw><h2 class="section-title" id="need-h" data-astro-cid-zkhec6xw>What do you need?</h2><p class="section-note" data-astro-cid-zkhec6xw>Tap a row and the request form opens with it already chosen. Details shows what each one covers.</p><ul class="vanlist" data-astro-cid-zkhec6xw>${rows.map((r) => renderTemplate`<li data-astro-cid-zkhec6xw><a class="row-main"${addAttribute(request(r.id), "href")} data-astro-cid-zkhec6xw><span class="row-name" data-astro-cid-zkhec6xw>${r.name}</span><span class="row-note" data-astro-cid-zkhec6xw>${r.note}</span></a><a class="row-more"${addAttribute(r.details, "href")}${addAttribute(`Details: ${r.name}`, "aria-label")} data-astro-cid-zkhec6xw>Details</a></li>`)}</ul><p class="more-link" data-astro-cid-zkhec6xw>Not sure what you need? <a${addAttribute(request("not-sure"), "href")} data-astro-cid-zkhec6xw>Describe it in the form</a> and the owner will sort it out. <a${addAttribute(`${base}services/`, "href")} data-astro-cid-zkhec6xw>All services</a></p><p class="more-link heat-line" data-astro-cid-zkhec6xw>Heating is the specialty: <a${addAttribute(`${base}services/oil-to-gas-conversion/`, "href")} data-astro-cid-zkhec6xw>oil to gas conversions</a>, <a${addAttribute(`${base}services/boiler-replacement/`, "href")} data-astro-cid-zkhec6xw>boiler replacement</a> and <a${addAttribute(`${base}services/no-heat-emergency/`, "href")} data-astro-cid-zkhec6xw>24/7 no-heat calls</a>. <a${addAttribute(`${base}heating/`, "href")} data-astro-cid-zkhec6xw>All heating help</a></p></div></section><section class="section" id="reviews" aria-labelledby="rev-h" data-astro-cid-zkhec6xw><div class="container" data-astro-cid-zkhec6xw><h2 class="section-title" id="rev-h" data-astro-cid-zkhec6xw>What customers say</h2><p class="section-note" data-astro-cid-zkhec6xw>Excerpts from five-star Google reviews, quoted as written.</p><ul class="quotes cols" data-curated data-astro-cid-zkhec6xw>${picks.map((r) => renderTemplate`<li data-astro-cid-zkhec6xw><figure class="quote review-card" data-astro-cid-zkhec6xw><blockquote data-astro-cid-zkhec6xw>${r.body}</blockquote><figcaption data-astro-cid-zkhec6xw><span class="stars" aria-hidden="true" data-astro-cid-zkhec6xw>★★★★★</span>${r.name}, ${r.tag.toLowerCase()}</figcaption></figure></li>`)}</ul><p class="more-link" data-astro-cid-zkhec6xw><a${addAttribute(`${base}about/#reviews`, "href")} data-astro-cid-zkhec6xw>More reviews</a> · <a${addAttribute(googleReviewsUrl, "href")} target="_blank" rel="noopener nofollow ugc" data-astro-cid-zkhec6xw>Read them on Google</a></p></div></section><section class="section" id="about" aria-labelledby="meet-h" data-astro-cid-zkhec6xw><div class="container meet" data-astro-cid-zkhec6xw><figure class="meet-figure" data-astro-cid-zkhec6xw><picture data-astro-cid-zkhec6xw><source type="image/avif"${addAttribute(shaneSet("avif"), "srcset")} sizes="(min-width: 768px) 300px, 150px" data-astro-cid-zkhec6xw><img class="meet-photo"${addAttribute(`${base}images/hero/shane-360.webp`, "src")}${addAttribute(shaneSet("webp"), "srcset")} sizes="(min-width: 768px) 300px, 150px" alt="Shane Meredith, owner of S. Meredith Plumbing &amp; Heating" width="720" height="900" loading="lazy" decoding="async" data-astro-cid-zkhec6xw></picture><figcaption class="meet-tag" data-astro-cid-zkhec6xw><strong data-astro-cid-zkhec6xw>Shane Meredith</strong><span data-astro-cid-zkhec6xw>Owner · MA master plumber</span></figcaption></figure><div class="meet-copy" data-astro-cid-zkhec6xw><h2 class="section-title" id="meet-h" data-astro-cid-zkhec6xw>Meet your plumber</h2><p class="meet-lede" data-astro-cid-zkhec6xw>He runs S. Meredith Plumbing &amp; Heating personally. You call, he answers.</p><ul class="meet-facts" data-astro-cid-zkhec6xw><li data-astro-cid-zkhec6xw>Massachusetts master plumber, license 9630040-PL-M</li><li data-astro-cid-zkhec6xw>Owner-operated, based in Saugus</li><li data-astro-cid-zkhec6xw>24/7 emergency services</li></ul><div class="actions" data-astro-cid-zkhec6xw><a class="btn btn-primary"${addAttribute(`tel:${phoneTel}`, "href")} data-astro-cid-zkhec6xw>Call ${phone}</a><a class="btn btn-secondary"${addAttribute(smsHref, "href")} data-astro-cid-zkhec6xw>Send a text</a></div><p class="more-link" data-astro-cid-zkhec6xw><a${addAttribute(`${base}about/`, "href")} data-astro-cid-zkhec6xw>More about the owner and the van</a></p></div></div></section><section class="section" id="work" aria-labelledby="job-h" data-astro-cid-zkhec6xw><div class="container job" data-astro-cid-zkhec6xw><figure class="job-photo" data-astro-cid-zkhec6xw><picture data-astro-cid-zkhec6xw><source type="image/avif"${addAttribute([
			360,
			540,
			720
		].map((w) => `${base}images/hero/job-heater-${w}.avif ${w}w`).join(", "), "srcset")} sizes="(min-width: 768px) 352px, 92vw" data-astro-cid-zkhec6xw><img${addAttribute(`${base}${jobPhoto.src.replace(/^\//, "")}`, "src")}${addAttribute([
			360,
			540,
			720
		].map((w) => `${base}images/hero/job-heater-${w}.webp ${w}w`).join(", "), "srcset")} sizes="(min-width: 768px) 352px, 92vw" alt="A finished single water heater installation in an open basement"${addAttribute(jobPhoto.width, "width")}${addAttribute(jobPhoto.height, "height")} loading="lazy" decoding="async" data-astro-cid-zkhec6xw></picture></figure><div class="job-copy" data-astro-cid-zkhec6xw><h2 class="section-title" id="job-h" data-astro-cid-zkhec6xw>A recent job</h2><h3 class="job-title" data-astro-cid-zkhec6xw>${job.title}</h3><p data-astro-cid-zkhec6xw>${job.desc}</p><div class="actions" data-astro-cid-zkhec6xw><a class="btn btn-primary"${addAttribute(request("water-heater-replacement"), "href")} data-astro-cid-zkhec6xw>Request a water heater estimate</a><a class="btn btn-secondary"${addAttribute(`${base}work/`, "href")} data-astro-cid-zkhec6xw>See more work</a></div></div></div></section><section class="section" id="area" aria-labelledby="area-h" data-astro-cid-zkhec6xw><div class="container" data-astro-cid-zkhec6xw><h2 class="section-title" id="area-h" data-astro-cid-zkhec6xw>Is your town covered?</h2><p class="section-note" data-astro-cid-zkhec6xw>Based in Saugus. Enter your ZIP code to see the area on a map and what to do next.</p>${renderComponent($$result2, "ServiceAreaChecker", $$ServiceAreaChecker, {
			"showMap": false,
			"data-astro-cid-zkhec6xw": true
		})}<p class="more-link" data-astro-cid-zkhec6xw><a${addAttribute(`${base}service-area/`, "href")} data-astro-cid-zkhec6xw>Full list of towns and map</a></p></div></section><section class="section" id="faq" aria-labelledby="faq-h" data-astro-cid-zkhec6xw><div class="container" data-astro-cid-zkhec6xw><h2 class="section-title" id="faq-h" data-astro-cid-zkhec6xw>Quick answers</h2><div class="faq-list" data-astro-cid-zkhec6xw>${faqs.map((f) => renderTemplate`<details data-astro-cid-zkhec6xw><summary data-astro-cid-zkhec6xw>${f.q}</summary><div class="faq-body" data-astro-cid-zkhec6xw><p data-astro-cid-zkhec6xw>${f.a}</p></div></details>`)}</div><p class="more-link" data-astro-cid-zkhec6xw>More answers are on each page under <a${addAttribute(`${base}services/`, "href")} data-astro-cid-zkhec6xw>Services</a>.</p></div></section><section class="band on-dark" id="contact" aria-labelledby="contact-h" data-astro-cid-zkhec6xw><div class="container" data-astro-cid-zkhec6xw><h2 id="contact-h" data-astro-cid-zkhec6xw>Call, text or send the details</h2><p data-astro-cid-zkhec6xw>Phone first for anything urgent. For planned work, the request form takes a minute and can include a photo.</p><div class="actions" data-astro-cid-zkhec6xw><a class="btn btn-primary"${addAttribute(`tel:${phoneTel}`, "href")} data-astro-cid-zkhec6xw>Call ${phone}</a><a class="btn btn-ghost-dark"${addAttribute(smsHref, "href")} data-astro-cid-zkhec6xw>Send a text</a><a class="btn btn-ghost-dark"${addAttribute(request(), "href")} data-astro-cid-zkhec6xw>Request service</a></div><ul class="contact-meta" data-astro-cid-zkhec6xw><li data-astro-cid-zkhec6xw><span class="lbl" data-astro-cid-zkhec6xw>Email</span><a${addAttribute(`mailto:${publicEmail}`, "href")} data-astro-cid-zkhec6xw>${publicEmail}</a></li><li data-astro-cid-zkhec6xw><span class="lbl" data-astro-cid-zkhec6xw>Hours</span>24/7 emergency services</li><li data-astro-cid-zkhec6xw><span class="lbl" data-astro-cid-zkhec6xw>Area</span>Saugus, the North Shore &amp; Boston</li></ul></div></section>${review && renderTemplate`<p class="review-flag" data-astro-cid-zkhec6xw>Review option ${hero} of 5, for Irving and Shane to compare. Not the live design and not indexed. <a${addAttribute(`${base}review/`, "href")} data-astro-cid-zkhec6xw>Compare all options</a></p>`}</main>`,
		"head": ($$result2) => renderTemplate`${!review && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": ($$result3) => renderTemplate`<meta name="google-site-verification" content="T1fr6tjXPBeZCzYliQAi5NbFYg6pVZYkxTW6no-cVG4">` })}`}`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/HomePage.astro", void 0);
// src/components/HeroCopy.astro
createAstro("https://irving1211.github.io");
var $$HeroCopy = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$HeroCopy;
	const { dark = false, class: className = "", compact = false } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const sms = `sms:+17818204592?body=${encodeURIComponent("Hi Shane — ")}`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([
		"hero-copy",
		{
			"is-dark": dark,
			"is-compact": compact
		},
		className
	], "class:list")} data-astro-cid-am6nlcim><h1 id="hero-h" data-astro-cid-am6nlcim><span class="h1-brand" data-astro-cid-am6nlcim>S. Meredith Plumbing &amp; Heating: </span>The plumber who answers the phone.</h1><p class="lede" data-astro-cid-am6nlcim>Owner-operated by Shane Meredith. Plumbing, heating, gas &amp; additions across Saugus, the North Shore &amp; Boston. 24/7 emergency service.</p><div class="actions" data-astro-cid-am6nlcim><a${addAttribute(["btn btn-primary", { "btn-hero": !compact }], "class:list")} href="tel:+17818204592" data-astro-cid-am6nlcim>Call 781-820-4592</a><a${addAttribute([
		"btn",
		dark ? "btn-ghost-dark" : "btn-secondary",
		{ "btn-hero": !compact }
	], "class:list")}${addAttribute(`${base}contact/`, "href")} data-astro-cid-am6nlcim>Request service</a></div>${!compact && renderTemplate`<p class="hero-alt" data-astro-cid-am6nlcim>Prefer to text? <a${addAttribute(sms, "href")} data-astro-cid-am6nlcim>Text photos of the problem</a></p>`}${!compact && renderTemplate`<p class="hero-trust" data-astro-cid-am6nlcim><span data-astro-cid-am6nlcim>MA master plumber · Lic. 9630040-PL-M</span><span data-astro-cid-am6nlcim>Owner-operated</span><span data-astro-cid-am6nlcim>24/7 emergency services</span></p>`}</div>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/HeroCopy.astro", void 0);
export { $$HomePage as n, $$HeroCopy as t };
