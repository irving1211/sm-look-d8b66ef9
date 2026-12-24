import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent } from "./Base_-LQXTT30.mjs";
import { t as reviews_default } from "./reviews_CRz4ESws.mjs";
import { n as $$HomePage, t as $$HeroCopy } from "./HeroCopy_CYtpxFGS.mjs";
// src/components/heroes/HeroCall.astro
var $$HeroCall = createComponent(($$result, $$props, $$slots) => {
	const base = "/sm-look-d8b66ef9/";
	const logoAvif = `${base}images/logo-hero-240.avif`;
	const logoWebp = `${base}images/logo-hero-240.webp`;
	const logoAlt = "S. Meredith Plumbing & Heating logo";
	const pick = (name, excerpt) => {
		if (!reviews_default.reviews.find((x) => x.name === name).body.includes(excerpt)) throw new Error(`not verbatim: ${name}`);
		return {
			name,
			text: excerpt
		};
	};
	const texts = [
		pick("Daniel M.", "“I can fix it,” and he did."),
		pick("Carly C.", "replaced the water heater without any delays."),
		pick("Luke B.", "he arrived exactly when he said he would.")
	];
	const handset = "M0 28 C 0 12 12 2 30 0 L 90 0 C 108 2 120 12 120 28 L 120 34 Q 120 40 114 40 L 92 40 Q 86 40 86 34 L 86 24 Q 86 18 80 18 L 40 18 Q 34 18 34 24 L 34 34 Q 34 40 28 40 L 6 40 Q 0 40 0 34 Z";
	return renderTemplate`${maybeRenderHead($$result)}<section class="home-hero hc" id="top" aria-labelledby="hero-h" data-hero="1" data-hc data-astro-cid-ozb432kq><div class="container hc-grid" data-astro-cid-ozb432kq><div class="hc-banner" data-hc-banner data-astro-cid-ozb432kq><a class="hc-banner-call" href="tel:+17818204592" data-astro-cid-ozb432kq><span class="hc-banner-ava" aria-hidden="true" data-astro-cid-ozb432kq><picture data-astro-cid-ozb432kq><source type="image/avif"${addAttribute(logoAvif, "srcset")} data-astro-cid-ozb432kq><img${addAttribute(logoWebp, "src")}${addAttribute(logoAlt, "alt")} width="240" height="237" data-astro-cid-ozb432kq></picture></span><span class="hc-banner-text" data-astro-cid-ozb432kq><strong data-astro-cid-ozb432kq>Shane Meredith</strong><span data-astro-cid-ozb432kq>781-820-4592</span></span><span class="hc-bslot" aria-hidden="true" data-astro-cid-ozb432kq></span><span class="hc-bkey hc-bkey-answer" aria-hidden="true" data-astro-cid-ozb432kq><svg viewBox="-4 -14 128 68" data-astro-cid-ozb432kq><path${addAttribute(handset, "d")} transform="rotate(180 60 20)" data-astro-cid-ozb432kq></path></svg></span><span class="visually-hidden" data-astro-cid-ozb432kq>Phone now</span></a><button type="button" class="hc-bkey hc-bkey-decline js-only" data-hc-dismiss aria-label="Hide this call banner" data-astro-cid-ozb432kq><svg viewBox="-4 -14 128 68" aria-hidden="true" data-astro-cid-ozb432kq><path${addAttribute(handset, "d")} transform="rotate(135 60 20)" data-astro-cid-ozb432kq></path></svg></button></div>${renderComponent($$result, "HeroCopy", $$HeroCopy, {
		"dark": true,
		"class": "hc-copy",
		"data-astro-cid-ozb432kq": true
	})}<div class="hc-device" aria-hidden="true" data-hc-device data-astro-cid-ozb432kq><div class="hc-phone" data-astro-cid-ozb432kq><div class="hc-screen"${addAttribute(`--wall: url('${base}images/hero/wallpaper-480.webp')`, "style")} data-astro-cid-ozb432kq><div class="hc-ringing" data-astro-cid-ozb432kq><p class="hc-label" data-astro-cid-ozb432kq>incoming call</p><div class="hc-avatar" data-astro-cid-ozb432kq><span class="hc-pulse hc-p1" data-astro-cid-ozb432kq></span><span class="hc-pulse hc-p2" data-astro-cid-ozb432kq></span><span class="hc-pulse hc-p3" data-astro-cid-ozb432kq></span><span class="hc-ava" data-astro-cid-ozb432kq><picture data-astro-cid-ozb432kq><source type="image/avif"${addAttribute(logoAvif, "srcset")} data-astro-cid-ozb432kq><img${addAttribute(logoWebp, "src")}${addAttribute(logoAlt, "alt")} width="240" height="237" data-astro-cid-ozb432kq></picture></span></div><p class="hc-name" data-astro-cid-ozb432kq>Shane Meredith</p><p class="hc-sub" data-astro-cid-ozb432kq>S. Meredith Plumbing &amp; Heating</p><div class="hc-keys" data-astro-cid-ozb432kq><span class="hc-keywrap" data-astro-cid-ozb432kq><span class="hc-key hc-decline" data-astro-cid-ozb432kq><svg viewBox="-4 -14 128 68" data-astro-cid-ozb432kq><path${addAttribute(handset, "d")} transform="rotate(135 60 20)" data-astro-cid-ozb432kq></path></svg></span><span class="hc-keylabel" data-astro-cid-ozb432kq>Decline</span></span><span class="hc-keywrap" data-astro-cid-ozb432kq><span class="hc-key hc-answer" data-astro-cid-ozb432kq><svg viewBox="-4 -14 128 68" data-astro-cid-ozb432kq><path${addAttribute(handset, "d")} transform="rotate(180 60 20)" data-astro-cid-ozb432kq></path></svg></span><span class="hc-keylabel" data-astro-cid-ozb432kq>Accept</span></span></div></div><div class="hc-live" data-astro-cid-ozb432kq><div class="hc-head" data-astro-cid-ozb432kq><span class="hc-ava hc-ava-sm" data-astro-cid-ozb432kq><picture data-astro-cid-ozb432kq><source type="image/avif"${addAttribute(logoAvif, "srcset")} data-astro-cid-ozb432kq><img${addAttribute(logoWebp, "src")}${addAttribute(logoAlt, "alt")} width="240" height="237" data-astro-cid-ozb432kq></picture></span><div data-astro-cid-ozb432kq><p class="hc-name hc-name-sm" data-astro-cid-ozb432kq>S. Meredith</p><p class="hc-on" data-astro-cid-ozb432kq><i data-astro-cid-ozb432kq></i>On the line</p></div></div><div class="hc-wave" data-astro-cid-ozb432kq>${[
		.35,
		.6,
		.9,
		.5,
		.75,
		1,
		.55,
		.8,
		.4,
		.95,
		.65,
		.3,
		.7,
		.9,
		.45,
		.6,
		.85,
		.5,
		.35,
		.55
	].map((h, i) => renderTemplate`<span${addAttribute(`--h:${h};--i:${i}`, "style")} data-astro-cid-ozb432kq></span>`)}</div><ul class="hc-texts" data-astro-cid-ozb432kq>${texts.map((t, i) => renderTemplate`<li${addAttribute(`--n:${i}`, "style")} data-astro-cid-ozb432kq><p data-astro-cid-ozb432kq>${t.text}</p><span data-astro-cid-ozb432kq>${t.name} · Google review</span></li>`)}</ul><span class="hc-key hc-decline hc-end" data-astro-cid-ozb432kq><svg viewBox="-4 -14 128 68" data-astro-cid-ozb432kq><path${addAttribute(handset, "d")} transform="rotate(135 60 20)" data-astro-cid-ozb432kq></path></svg></span></div></div></div></div></div></section><script>
  // Arm the ring before first paint, then play it once the phone is on screen. Without this script (or with reduced
  // motion) the CSS shows the answered call. The red banner button hides the banner; Call stays in the hero.
  (function () {
    var hero = document.currentScript.previousElementSibling;
    var dismiss = hero.querySelector('[data-hc-dismiss]');
    var banner = hero.querySelector('[data-hc-banner]');
    if (dismiss && banner) dismiss.addEventListener('click', function () { banner.hidden = true; });
    if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    hero.classList.add('is-armed');
    var device = hero.querySelector('[data-hc-device]');
    var play = function () { hero.classList.remove('is-armed'); hero.classList.add('is-playing'); };
    if (!('IntersectionObserver' in window) || !device) return play();
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); play(); }
    }, { threshold: 0.35 });
    io.observe(device);
  })();
<\/script>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroCall.astro", void 0);
// src/pages/review/[o1].astro
var _o1__exports = /* @__PURE__ */ __exportAll({
	default: () => $$O1,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
function getStaticPaths() {
	return [];
}
var $$O1 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomePage", $$HomePage, {
		"hero": "1",
		"review": true
	}, { "hero": ($$result2) => renderTemplate`${renderComponent($$result2, "HeroCall", $$HeroCall, { "slot": "hero" })}` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o1].astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/review/[o1].astro";
var $$url = "/sm-look-d8b66ef9/review/[o1]/";
// \0virtual:astro:page:src/pages/review/[o1]@_@astro
var page = () => _o1__exports;
export { page };
