import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, t as $$Base } from "./Base_-LQXTT30.mjs";
import { t as renderScript } from "./script_CcbWJmmR.mjs";
var hero_options_default = {
	_comment: "Review-only data for /review/ (built only when PUBLIC_REVIEW_ROUTES=1). Measurements are filled from qa/heroes-2026-10-10/ results; nothing here is shown on production pages.",
	measured: {
		"conditions": "Phone positions at 390 x 844 after the movement settles (qa/heroes-2026-10-10/first-screen.json). Speed: Lighthouse 12.8.2 mobile preset (simulated slow 4G, 4x CPU), every page from the same local server, 3 interleaved rounds, median shown; a photo-size pass was needed (first pass: up to 3.15 s and 520 KB) and is included. Differences under about 150 ms are noise. Layout shift measured with and without the font loading late (a size-matched fallback font keeps line breaks identical). Accessibility: axe-core WCAG 2.2 AA with motion and with reduced motion: 0 serious or critical on every option.",
		"rows": {
			"1": {
				"Brand and proof": "Logo as the caller avatar; the brand line acted out. Uses three verbatim Google review excerpts as proof",
				"Conversion": "Strongest on phones: the first thing on screen is a call banner that is itself the call button, then Call, Request and Text photos",
				"Phone, first screen": "Call ends 525 px, Request 590 px down an 844 px phone screen",
				"Mobile speed (median of 3)": "score 98, largest paint 2.25 s (runs 2252-2256 ms), layout shift 0.003, 392 KB in 10 requests (live home: 2.03 s, 352 KB, 8)"
			},
			"2": {
				"Brand and proof": "Most \"real business\" at a glance: his own van, lettering and decal, at dusk",
				"Conversion": "Very clear, but on phones the photo comes first, so the buttons sit lowest of the five",
				"Phone, first screen": "Call ends 704 px, Request 769 px down an 844 px phone screen",
				"Mobile speed (median of 3)": "score 98, largest paint 2.25 s (runs 2103-2257 ms), layout shift 0, 400 KB in 9 requests (live home: 2.03 s, 352 KB, 8)"
			},
			"3": {
				"Brand and proof": "Shows his craft: a finished boiler, tank and copper manifold, marked up like a drawing, with a logo title block",
				"Conversion": "Buttons high on phones; the photo follows directly below",
				"Phone, first screen": "Call ends 440 px, Request 505 px down an 844 px phone screen",
				"Mobile speed (median of 3)": "score 98, largest paint 2.40 s (runs 2335-2402 ms), layout shift 0.003, 417 KB in 10 requests (live home: 2.03 s, 352 KB, 8)"
			},
			"4": {
				"Brand and proof": "Proof of a whole job, rough stage to finished room, and the only interactive option (drag or arrow keys)",
				"Conversion": "Buttons high on phones; the compare frame follows directly below. Heaviest of the five (two photos)",
				"Phone, first screen": "Call ends 440 px, Request 505 px down an 844 px phone screen",
				"Mobile speed (median of 3)": "score 98, largest paint 2.40 s (runs 2342-2553 ms), layout shift 0, 449 KB in 11 requests (live home: 2.03 s, 352 KB, 8)"
			},
			"5": {
				"Brand and proof": "Most personal: who picks up, his logo, his 14 towns flipping to 24/7. Uses the portrait he dislikes",
				"Conversion": "Portrait first on phones, so the Request button sits near the bottom of the first screen",
				"Phone, first screen": "Call ends 735 px, Request 800 px down an 844 px phone screen",
				"Mobile speed (median of 3)": "score 98, largest paint 2.25 s (runs 2253-2258 ms), layout shift 0, 390 KB in 10 requests (live home: 2.03 s, 352 KB, 8)"
			}
		}
	},
	recommendation: {
		"id": "1",
		"why": [
			"It is the one built around the action you want: on a phone the first thing a visitor sees is a call banner that calls Shane, followed by Call, Request and Text photos, with three customers saying in their own words that he answers and shows up.",
			"It works without a new photo and without the portrait, and it is as fast as the live page within noise (2.25 s largest paint, 392 KB).",
			"If you want the strongest \"this is a real local business\" picture, option 2 (the van at dusk) is the runner-up; its buttons sit lower on phones. Option 4 is the best proof of craft if you would rather lead with a finished job.",
			"Combining is possible, as with Paci: for example option 2's van on desktop with option 1's call banner on phones."
		]
	},
	options: [
		{
			"id": "1",
			"name": "Incoming call",
			"story": "The page opens on the promise: a phone rings, Shane picks up, and three customers' own words arrive as texts (verbatim from his Google reviews). On a phone the first thing you see is a call banner that is itself the call button.",
			"motion": "Rings and pulses (0-1.6 s), the call connects and the voice line moves, then the three texts arrive (to about 3 s). Then still. With reduced motion: the answered call, straight away.",
			"caveat": "The phone is an illustration of a call screen, not a screenshot of a real call."
		},
		{
			"id": "2",
			"name": "Blue hour",
			"story": "Shane's own van photo at dusk, full-bleed: his lettering, his decal, his number. The headline sits on the dark sky; the van is the proof that a real person with a real truck is on the other end.",
			"motion": "The photo settles from a slight zoom and one pass of evening light crosses it (1.8 s). Then still.",
			"caveat": "The van lettering in the photo includes Furnaces, which the site does not list yet (owner question S5)."
		},
		{
			"id": "3",
			"name": "Mechanical room",
			"story": "One of his cleanest finished jobs (boiler, storage tank and copper zone manifold) as a marked-up drawing sheet: a scan line passes, callouts name what you are looking at, and the title block carries his logo.",
			"motion": "Scan line (1.1 s), then three callouts draw in one after another (to about 2 s). Then still.",
			"caveat": ""
		},
		{
			"id": "4",
			"name": "Rough to finished",
			"story": "Two photos from the same job, the rough stage and the finished kitchen, in one frame. The divider sweeps once, then the visitor can drag it (or use the arrow keys) to compare. Proof of the whole job, not just the fixture.",
			"motion": "One sweep of the divider (0.5-2.4 s), then it waits for the visitor. Without JavaScript or with reduced motion it rests half and half.",
			"caveat": ""
		},
		{
			"id": "5",
			"name": "Owner poster",
			"story": "Shane's portrait as a red-and-charcoal print with his logo badge, and a split-flap board that flips once through his 14 confirmed towns and lands on 24/7. The most personal option: you see who picks up.",
			"motion": "The print develops (1.3 s) while the board flips through the towns (0.5-2.9 s). Then still.",
			"caveat": "Uses the portrait Shane has said he does not like. It is included because you allowed keeping his image; a new photo would drop straight into the same treatment."
		}
	]
};
// src/pages/review/[...compare].astro
var ____compare__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Component,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$Component = createComponent(($$result, $$props, $$slots) => {
	const base = "/sm-look-d8b66ef9/";
	const measured = hero_options_default.measured;
	const recommendation = hero_options_default.recommendation;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Hero options for review | S. Meredith",
		"description": "Review-only comparison of five home page hero options for S. Meredith Plumbing & Heating. Not a public page.",
		"noindex": true,
		"pageType": "review",
		"data-astro-cid-2f6r2ls6": true
	}, { "default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" data-astro-cid-2f6r2ls6><div class="container page-head" data-astro-cid-2f6r2ls6><h1 data-astro-cid-2f6r2ls6>Hero options</h1><p class="lede" data-astro-cid-2f6r2ls6>Five working home page openings for Irving and Shane to compare. Every option has the same words, the same Call and Request buttons and Shane's logo exactly as supplied; only the composition and the one-time movement change. None of these is the live design. Nothing here is indexed.</p><p class="note" data-astro-cid-2f6r2ls6>Each preview below is the real page. Press <strong data-astro-cid-2f6r2ls6>Replay</strong> to see the movement again; with "reduce motion" switched on in your phone or computer settings every option shows its finished, still version straight away. <a${addAttribute(base, "href")} data-astro-cid-2f6r2ls6>Current home page</a> (no portrait, copy only) for reference.</p></div>${hero_options_default.options.map((o) => renderTemplate`<section class="section option"${addAttribute(`option-${o.id}`, "id")}${addAttribute(`o${o.id}-h`, "aria-labelledby")} data-astro-cid-2f6r2ls6><div class="container" data-astro-cid-2f6r2ls6><h2${addAttribute(`o${o.id}-h`, "id")} data-astro-cid-2f6r2ls6>${o.id}. ${o.name}</h2><p class="story" data-astro-cid-2f6r2ls6>${o.story}</p><p class="motion" data-astro-cid-2f6r2ls6><strong data-astro-cid-2f6r2ls6>Movement:</strong> ${o.motion}</p>${o.caveat && renderTemplate`<p class="notice caveat" data-astro-cid-2f6r2ls6><strong data-astro-cid-2f6r2ls6>Note:</strong> ${o.caveat}</p>`}<div class="frames" data-astro-cid-2f6r2ls6><figure class="frame frame-phone" data-astro-cid-2f6r2ls6><div class="viewport phone" data-astro-cid-2f6r2ls6><iframe${addAttribute(`${base}review/hero-${o.id}/`, "src")}${addAttribute(`Option ${o.id} on a phone`, "title")} loading="lazy" width="390" height="844" data-frame data-astro-cid-2f6r2ls6></iframe></div><figcaption data-astro-cid-2f6r2ls6>Phone, 390 px</figcaption></figure><figure class="frame frame-desktop" data-astro-cid-2f6r2ls6><div class="viewport desktop" data-astro-cid-2f6r2ls6><iframe${addAttribute(`${base}review/hero-${o.id}/`, "src")}${addAttribute(`Option ${o.id} on a desktop`, "title")} loading="lazy" width="1280" height="800" data-frame data-astro-cid-2f6r2ls6></iframe></div><figcaption data-astro-cid-2f6r2ls6>Desktop, 1280 px</figcaption></figure></div><div class="actions" data-astro-cid-2f6r2ls6><button type="button" class="btn btn-secondary"${addAttribute(o.id, "data-replay")} data-astro-cid-2f6r2ls6>Replay</button><a class="btn btn-secondary"${addAttribute(`${base}review/hero-${o.id}/`, "href")} data-astro-cid-2f6r2ls6>Open option ${o.id}</a></div>${measured && measured.rows[o.id] && renderTemplate`<dl class="facts" data-astro-cid-2f6r2ls6>${Object.entries(measured.rows[o.id]).map(([k, v]) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<dt data-astro-cid-2f6r2ls6>${k}</dt><dd data-astro-cid-2f6r2ls6>${v}</dd>` })}`)}</dl>`}</div></section>`)}${measured && renderTemplate`<section class="section" aria-labelledby="m-h" data-astro-cid-2f6r2ls6><div class="container" data-astro-cid-2f6r2ls6><h2 id="m-h" data-astro-cid-2f6r2ls6>How they were measured</h2><p class="prose" data-astro-cid-2f6r2ls6>${measured.conditions}</p></div></section>`}${recommendation && renderTemplate`<section class="section" aria-labelledby="r-h" data-astro-cid-2f6r2ls6><div class="container" data-astro-cid-2f6r2ls6><h2 id="r-h" data-astro-cid-2f6r2ls6>Recommendation (the choice is Irving's)</h2><p data-astro-cid-2f6r2ls6>Option ${recommendation.id}.</p><ul class="prose" data-astro-cid-2f6r2ls6>${recommendation.why.map((w) => renderTemplate`<li data-astro-cid-2f6r2ls6>${w}</li>`)}</ul></div></section>`}</main>` })}${renderScript($$result, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro";
var $$url = "/sm-look-d8b66ef9/review/[...compare]/";
// \0virtual:astro:page:src/pages/review/[...compare]@_@astro
var page = () => ____compare__exports;
export { page };
