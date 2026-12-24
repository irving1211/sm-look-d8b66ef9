import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent } from "./Base_-LQXTT30.mjs";
import { n as $$HomePage, t as $$HeroCopy } from "./HeroCopy_CYtpxFGS.mjs";
import { n as $$HeroPhoto, t as $$LogoPicture } from "./LogoPicture_G2k-Xdrw.mjs";
// src/components/heroes/HeroMechanical.astro
var $$HeroMechanical = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="home-hero hm" id="top" aria-labelledby="hero-h" data-hero="3" data-astro-cid-uwcxcuom><div class="container hm-grid" data-astro-cid-uwcxcuom>${renderComponent($$result, "HeroCopy", $$HeroCopy, {
		"dark": true,
		"data-astro-cid-uwcxcuom": true
	})}<figure class="hm-sheet" data-astro-cid-uwcxcuom><div class="hm-photo" data-astro-cid-uwcxcuom>${renderComponent($$result, "HeroPhoto", $$HeroPhoto, {
		"name": "manifold",
		"widths": [
			480,
			680,
			840,
			1120,
			1600
		],
		"width": 1600,
		"height": 2e3,
		"sizes": "(min-width: 900px) 440px, 92vw",
		"alt": "A finished boiler, storage tank and copper zone manifold installed by Shane in a basement mechanical room",
		"priority": true,
		"data-astro-cid-uwcxcuom": true
	})}<span class="hm-scan" aria-hidden="true" data-astro-cid-uwcxcuom></span><svg class="hm-marks" viewBox="0 0 400 500" aria-hidden="true" focusable="false" data-astro-cid-uwcxcuom>${[
		{
			x: 236,
			y: 112,
			lx: 246,
			ly: 44,
			label: "Zone manifold",
			side: "right"
		},
		{
			x: 290,
			y: 372,
			lx: 306,
			ly: 268,
			label: "Boiler",
			side: "right"
		},
		{
			x: 90,
			y: 262,
			lx: 18,
			ly: 418,
			label: "Storage tank",
			side: "left"
		}
	].map((m, i) => renderTemplate`<g class="hm-mark"${addAttribute(`--i:${i}`, "style")} data-astro-cid-uwcxcuom><circle class="hm-ring"${addAttribute(m.x, "cx")}${addAttribute(m.y, "cy")} r="18" data-astro-cid-uwcxcuom></circle><circle class="hm-dot"${addAttribute(m.x, "cx")}${addAttribute(m.y, "cy")} r="4" data-astro-cid-uwcxcuom></circle><path class="hm-lead" pathLength="100"${addAttribute(`M${m.x} ${m.y} L${m.side === "right" ? m.lx + 6 : m.lx + 60} ${m.ly + 12}`, "d")} data-astro-cid-uwcxcuom></path><g class="hm-chip" data-astro-cid-uwcxcuom><rect${addAttribute(m.lx, "x")}${addAttribute(m.ly, "y")}${addAttribute(m.label.length * 8.6 + 22, "width")} height="26" rx="3" data-astro-cid-uwcxcuom></rect><text${addAttribute(m.lx + 11, "x")}${addAttribute(m.ly + 18, "y")} data-astro-cid-uwcxcuom>${m.label}</text></g></g>`)}<g class="hm-ticks" data-astro-cid-uwcxcuom><path d="M8 8 h22 M8 8 v22 M392 8 h-22 M392 8 v22 M8 492 h22 M8 492 v-22 M392 492 h-22 M392 492 v-22" data-astro-cid-uwcxcuom></path></g></svg></div><figcaption class="hm-title" data-astro-cid-uwcxcuom><span class="hm-logo" data-astro-cid-uwcxcuom>${renderComponent($$result, "LogoPicture", $$LogoPicture, {
		"sizes": "56px",
		"priority": false,
		"data-astro-cid-uwcxcuom": true
	})}</span><span class="hm-title-text" data-astro-cid-uwcxcuom><strong data-astro-cid-uwcxcuom>S. Meredith Plumbing &amp; Heating</strong><span data-astro-cid-uwcxcuom>Boiler, tank and zone manifold · a finished job</span></span><span class="hm-sheetno" aria-hidden="true" data-astro-cid-uwcxcuom>Sheet<b data-astro-cid-uwcxcuom>01</b></span></figcaption></figure></div></section>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroMechanical.astro", void 0);
// src/pages/review/[o3].astro
var _o3__exports = /* @__PURE__ */ __exportAll({
	default: () => $$O3,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$O3 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomePage", $$HomePage, {
		"hero": "3",
		"review": true
	}, { "hero": ($$result2) => renderTemplate`${renderComponent($$result2, "HeroMechanical", $$HeroMechanical, { "slot": "hero" })}` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o3].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o3].astro";
var $$url = "/sm-look-d8b66ef9/review/[o3]/";
// \0virtual:astro:page:src/pages/review/[o3]@_@astro
var page = () => _o3__exports;
export { page };
