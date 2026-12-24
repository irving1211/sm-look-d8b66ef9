import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent } from "./Base_-LQXTT30.mjs";
import { t as renderScript } from "./script_CcbWJmmR.mjs";
import { n as $$HomePage, t as $$HeroCopy } from "./HeroCopy_CYtpxFGS.mjs";
import { n as $$HeroPhoto, t as $$LogoPicture } from "./LogoPicture_G2k-Xdrw.mjs";
// src/components/heroes/HeroReveal.astro
var $$HeroReveal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="home-hero hr" id="top" aria-labelledby="hero-h" data-hero="4" data-astro-cid-ojnt4wvj><div class="container hr-grid" data-astro-cid-ojnt4wvj>${renderComponent($$result, "HeroCopy", $$HeroCopy, { "data-astro-cid-ojnt4wvj": true })}<figure class="hr-figure" data-astro-cid-ojnt4wvj><div class="hr-frame" data-reveal data-astro-cid-ojnt4wvj>${renderComponent($$result, "HeroPhoto", $$HeroPhoto, {
		"class": "hr-after",
		"name": "finished",
		"widths": [
			480,
			680,
			840,
			1120
		],
		"width": 1120,
		"height": 1400,
		"sizes": "(min-width: 900px) 460px, 92vw",
		"alt": "The finished kitchen: grey shaker cabinets, white quartz counters and new appliances",
		"priority": true,
		"data-astro-cid-ojnt4wvj": true
	})}<div class="hr-before" data-astro-cid-ojnt4wvj>${renderComponent($$result, "HeroPhoto", $$HeroPhoto, {
		"name": "rough",
		"widths": [
			480,
			680,
			840,
			1120
		],
		"width": 1120,
		"height": 1400,
		"sizes": "(min-width: 900px) 460px, 92vw",
		"alt": "The same job at the rough stage: open stud walls and new drain lines in the floor",
		"data-astro-cid-ojnt4wvj": true
	})}</div><span class="hr-tag hr-tag-l" aria-hidden="true" data-astro-cid-ojnt4wvj>Rough stage</span><span class="hr-tag hr-tag-r" aria-hidden="true" data-astro-cid-ojnt4wvj>Finished</span><span class="hr-track" aria-hidden="true" data-astro-cid-ojnt4wvj><span class="hr-line" data-astro-cid-ojnt4wvj><span class="hr-grip" data-astro-cid-ojnt4wvj><svg viewBox="0 0 24 24" data-astro-cid-ojnt4wvj><path d="M9 6 3 12l6 6M15 6l6 6-6 6" data-astro-cid-ojnt4wvj></path></svg></span></span></span><span class="hr-badge" aria-hidden="true" data-astro-cid-ojnt4wvj>${renderComponent($$result, "LogoPicture", $$LogoPicture, {
		"sizes": "40px",
		"priority": false,
		"data-astro-cid-ojnt4wvj": true
	})}<span data-astro-cid-ojnt4wvj>Shane's job</span></span><input class="hr-range" type="range" min="0" max="100" value="50" step="1" aria-label="Compare the rough stage with the finished kitchen" data-reveal-range data-astro-cid-ojnt4wvj></div><figcaption data-astro-cid-ojnt4wvj>One of Shane's kitchen and bath jobs, from the rough stage to the finished room. Drag to compare.</figcaption></figure></div></section>${renderScript($$result, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroReveal.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroReveal.astro", void 0);
// src/pages/review/[o4].astro
var _o4__exports = /* @__PURE__ */ __exportAll({
	default: () => $$O4,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$O4 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomePage", $$HomePage, {
		"hero": "4",
		"review": true
	}, { "hero": ($$result2) => renderTemplate`${renderComponent($$result2, "HeroReveal", $$HeroReveal, { "slot": "hero" })}` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o4].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o4].astro";
var $$url = "/sm-look-d8b66ef9/review/[o4]/";
// \0virtual:astro:page:src/pages/review/[o4]@_@astro
var page = () => _o4__exports;
export { page };
