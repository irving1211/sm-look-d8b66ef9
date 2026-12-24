import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { t as renderScript } from "./script_CcbWJmmR.mjs";
import { t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
import { t as reviews_default } from "./reviews_CRz4ESws.mjs";
import { t as $$Questions } from "./Questions_BRu53Kuz.mjs";
import { t as homeFaqs } from "./faqs_peP6galo.mjs";
// src/components/LiveReviews.astro
createAstro("https://irving1211.github.io");
var $$LiveReviews = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$LiveReviews;
	const { allReviewsUrl } = Astro2.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="live-reviews" data-live-reviews${addAttribute(`/sm-look-d8b66ef9/api/reviews`, "data-endpoint")} hidden><h3 class="live-h">Latest reviews on Google</h3><p class="live-meta" data-live-meta></p><div class="live-grid" data-live-grid></div><p class="live-credit">Loaded from Google and shown as posted, newest first.<a${addAttribute(allReviewsUrl, "href")} target="_blank" rel="noopener nofollow ugc">Read all reviews on Google →</a></p></div>${renderScript($$result, "D:/AgenticHub/projects/smeredith-next/src/components/LiveReviews.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/LiveReviews.astro", void 0);
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$About = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$About;
	const base = "/sm-look-d8b66ef9/";
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const facebookUrl = "https://www.facebook.com/people/S-Meredith-Plumbing-Heating/61577781267131/";
	const instagramUrl = "https://www.instagram.com/s.meredith_plumbing_heating/";
	const googleReviewsUrl = BUSINESS.googleProfile;
	const reviewsLive = false;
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
			name: "About Shane",
			item: `${origin}${base}about/`
		}]
	};
	const faqs = homeFaqs();
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "About Shane Meredith | S. Meredith Plumbing & Heating",
		"description": "Shane Meredith runs S. Meredith Plumbing & Heating in Saugus, MA personally. See the van, read customer reviews and learn how to reach him. Call 781-820-4592.",
		"pageType": "about",
		"current": "about",
		"faqs": faqs,
		"closing": "Now you know him. Call Shane.",
		"data-astro-cid-ta2fbyqs": true
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" data-astro-cid-ta2fbyqs>${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "About Shane",
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "About" }],
			"data-astro-cid-ta2fbyqs": true
		})}<section class="lead" data-astro-cid-ta2fbyqs><p class="say" data-astro-cid-ta2fbyqs>You call, Shane answers.</p><p data-astro-cid-ta2fbyqs>Shane Meredith runs S. Meredith Plumbing &amp; Heating personally. It is owner-operated and based in Saugus, MA. When you call or text <span class="nw" data-astro-cid-ta2fbyqs>781-820-4592</span>, you reach Shane. When you send a request, it goes to Shane by email and he follows up by phone.</p><p data-astro-cid-ta2fbyqs>Shane holds Massachusetts master plumber license <span class="nw" data-astro-cid-ta2fbyqs>9630040-PL-M</span>.</p></section><section class="said-all" id="reviews" data-astro-cid-ta2fbyqs><div class="hd" data-astro-cid-ta2fbyqs><h2 data-astro-cid-ta2fbyqs>What customers say</h2><p data-astro-cid-ta2fbyqs><a class="gr"${addAttribute(googleReviewsUrl, "href")} target="_blank" rel="noopener nofollow ugc" data-astro-cid-ta2fbyqs><b data-astro-cid-ta2fbyqs>${"5.0"}</b> <span class="star" aria-hidden="true" data-astro-cid-ta2fbyqs>★</span> <span data-astro-cid-ta2fbyqs>Read all ${"33"} reviews on Google</span></a></p></div>${reviewsLive}<ul data-curated data-astro-cid-ta2fbyqs>${reviews_default.reviews.map((r) => renderTemplate`<li data-astro-cid-ta2fbyqs><figure class="quote review-card" data-astro-cid-ta2fbyqs><blockquote data-astro-cid-ta2fbyqs>${r.body}</blockquote><figcaption data-astro-cid-ta2fbyqs><span class="star" aria-hidden="true" data-astro-cid-ta2fbyqs>★★★★★</span> ${r.name}, ${r.tag.toLowerCase()}</figcaption></figure></li>`)}</ul><p class="source-line" data-astro-cid-ta2fbyqs>Excerpts from five-star Google reviews, quoted as written, with first names and last initials.</p></section><section class="van-sec" id="van" data-astro-cid-ta2fbyqs><img${addAttribute(`${base}images/one/van.webp`, "src")}${addAttribute(`${base}images/one/van-s.webp 480w, ${base}images/one/van.webp 1330w`, "srcset")} sizes="100vw" alt="The S. Meredith Plumbing &amp; Heating van, lettered with Shane's list of the work and his phone number" width="1330" height="730" loading="lazy" decoding="async" data-astro-cid-ta2fbyqs><div data-astro-cid-ta2fbyqs><h2 data-astro-cid-ta2fbyqs>The van</h2><p data-astro-cid-ta2fbyqs>The side of the van carries Shane's own list of the work and his phone number.</p><p data-astro-cid-ta2fbyqs><a${addAttribute(`${base}services/`, "href")} data-astro-cid-ta2fbyqs>See what each service covers</a></p></div></section><section class="rows qs" id="questions" data-astro-cid-ta2fbyqs><h2 data-astro-cid-ta2fbyqs>Before you call</h2><div class="body" data-astro-cid-ta2fbyqs>${renderComponent($$result2, "Questions", $$Questions, {
			"items": faqs.map((f) => ({
				h: f.q,
				b: f.a
			})),
			"data-astro-cid-ta2fbyqs": true
		})}</div></section><section class="lead" data-astro-cid-ta2fbyqs><p class="say" data-astro-cid-ta2fbyqs>Follow the work</p><p data-astro-cid-ta2fbyqs>Recent jobs and day-to-day work from Saugus and across the North Shore are on <a${addAttribute(instagramUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ta2fbyqs>Instagram</a> and <a${addAttribute(facebookUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ta2fbyqs>Facebook</a>, and <a${addAttribute(`${base}work/`, "href")} data-astro-cid-ta2fbyqs>on this site</a>.</p></section></main>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/about.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/about.astro";
var $$url = "/sm-look-d8b66ef9/about/";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
