import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent } from "./Base_-LQXTT30.mjs";
import { n as $$HomePage, t as $$HeroCopy } from "./HeroCopy_CYtpxFGS.mjs";
// src/components/heroes/HeroBlueHour.astro
var $$HeroBlueHour = createComponent(($$result, $$props, $$slots) => {
	const base = "/sm-look-d8b66ef9/";
	const src = (name, ext, widths) => widths.map((w) => `${base}images/hero/${name}-${w}.${ext} ${w}w`).join(", ");
	return renderTemplate`${maybeRenderHead($$result)}<section class="home-hero hb" id="top" aria-labelledby="hero-h" data-hero="2" data-astro-cid-i2ojdst5><div class="hb-media" data-astro-cid-i2ojdst5><picture data-astro-cid-i2ojdst5><source media="(min-width: 700px)" type="image/avif"${addAttribute(src("van-wide", "avif", [960, 1600]), "srcset")} sizes="100vw" data-astro-cid-i2ojdst5><source media="(min-width: 700px)" type="image/webp"${addAttribute(src("van-wide", "webp", [960, 1600]), "srcset")} sizes="100vw" data-astro-cid-i2ojdst5><source type="image/avif"${addAttribute(src("van-tall", "avif", [
		480,
		640,
		800,
		960
	]), "srcset")} sizes="100vw" data-astro-cid-i2ojdst5><img${addAttribute(`${base}images/hero/van-tall-640.webp`, "src")}${addAttribute(src("van-tall", "webp", [
		480,
		640,
		800,
		960
	]), "srcset")} sizes="100vw" width="960" height="900" alt="Shane's white work van at dusk, lettered with his services and the S. Meredith Plumbing &amp; Heating logo" fetchpriority="high" decoding="async" data-astro-cid-i2ojdst5></picture><span class="hb-light" aria-hidden="true" data-astro-cid-i2ojdst5></span><span class="hb-shade" aria-hidden="true" data-astro-cid-i2ojdst5></span></div><div class="container hb-inner" data-astro-cid-i2ojdst5>${renderComponent($$result, "HeroCopy", $$HeroCopy, {
		"dark": true,
		"data-astro-cid-i2ojdst5": true
	})}</div><p class="hb-caption" data-astro-cid-i2ojdst5>Shane's van. The number on the side is the one he answers.</p></section>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroBlueHour.astro", void 0);
// src/pages/review/[o2].astro
var _o2__exports = /* @__PURE__ */ __exportAll({
	default: () => $$O2,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$O2 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomePage", $$HomePage, {
		"hero": "2",
		"review": true
	}, { "hero": ($$result2) => renderTemplate`${renderComponent($$result2, "HeroBlueHour", $$HeroBlueHour, { "slot": "hero" })}` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o2].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o2].astro";
var $$url = "/sm-look-d8b66ef9/review/[o2]/";
// \0virtual:astro:page:src/pages/review/[o2]@_@astro
var page = () => _o2__exports;
export { page };
