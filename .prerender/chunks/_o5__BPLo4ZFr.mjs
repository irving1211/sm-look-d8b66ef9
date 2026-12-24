import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent } from "./Base_-LQXTT30.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { n as $$HomePage, t as $$HeroCopy } from "./HeroCopy_CYtpxFGS.mjs";
import { n as $$HeroPhoto, t as $$LogoPicture } from "./LogoPicture_G2k-Xdrw.mjs";
// src/components/heroes/HeroOwner.astro
var $$HeroOwner = createComponent(($$result, $$props, $$slots) => {
	const words = [...TOWNS.map((t) => t.name), "24/7"];
	return renderTemplate`${maybeRenderHead($$result)}<section class="home-hero ho" id="top" aria-labelledby="hero-h" data-hero="5" data-astro-cid-wn2zshib><div class="container ho-grid" data-astro-cid-wn2zshib><figure class="ho-figure" data-astro-cid-wn2zshib><div class="ho-print" data-astro-cid-wn2zshib>${renderComponent($$result, "HeroPhoto", $$HeroPhoto, {
		"name": "owner",
		"widths": [
			480,
			600,
			720,
			960
		],
		"width": 960,
		"height": 1200,
		"sizes": "(min-width: 900px) 440px, 92vw",
		"alt": "Shane Meredith, owner of S. Meredith Plumbing & Heating",
		"priority": true,
		"data-astro-cid-wn2zshib": true
	})}</div><span class="ho-badge" aria-hidden="true" data-astro-cid-wn2zshib>${renderComponent($$result, "LogoPicture", $$LogoPicture, {
		"sizes": "96px",
		"priority": false,
		"data-astro-cid-wn2zshib": true
	})}</span><div class="ho-board" aria-hidden="true" data-astro-cid-wn2zshib><span class="ho-board-label" data-astro-cid-wn2zshib>On call</span><span class="ho-flap"${addAttribute(`--n:${words.length - 1}`, "style")} data-astro-cid-wn2zshib><span class="ho-track" data-astro-cid-wn2zshib>${words.map((w) => renderTemplate`<span class="ho-word" data-astro-cid-wn2zshib>${w}</span>`)}</span></span></div></figure>${renderComponent($$result, "HeroCopy", $$HeroCopy, {
		"dark": true,
		"data-astro-cid-wn2zshib": true
	})}</div></section>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroOwner.astro", void 0);
// src/pages/review/[o5].astro
var _o5__exports = /* @__PURE__ */ __exportAll({
	default: () => $$O5,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$O5 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomePage", $$HomePage, {
		"hero": "5",
		"review": true
	}, { "hero": ($$result2) => renderTemplate`${renderComponent($$result2, "HeroOwner", $$HeroOwner, { "slot": "hero" })}` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o5].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o5].astro";
var $$url = "/sm-look-d8b66ef9/review/[o5]/";
// \0virtual:astro:page:src/pages/review/[o5]@_@astro
var page = () => _o5__exports;
export { page };
