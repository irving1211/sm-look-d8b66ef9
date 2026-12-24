import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, a as LICENSE, l as TEL, n as $$Act, o as MAPS, s as NUM, t as $$Base, u as base, v as sms, x as $$Icon } from "./Base_-LQXTT30.mjs";
import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { t as reviews_default } from "./reviews_CRz4ESws.mjs";
// src/components/HomeOne.astro
var $$HomeOne = createComponent(($$result, $$props, $$slots) => {
	const PHOTO = "Hi Shane, here is a photo of the problem. I am in ";
	const tiles = [
		{
			t: "No heat",
			i: "t-heat",
			w: 680,
			h: 850,
			q: "Old boiler swapped on a Saturday. Heat that night.",
			a: "Old red boiler in a basement"
		},
		{
			t: "No hot water",
			i: "t-hot",
			w: 723,
			h: 904,
			q: "Cold shower, wet basement in Revere. New heater in.",
			a: "Gas water heater in a Revere basement"
		},
		{
			t: "A leak",
			i: "t-leak",
			w: 732,
			h: 915,
			q: "This old valve leaked under a Saugus sink. Gone.",
			a: "Corroded green valve held in a hand"
		},
		{
			t: "Toilet or sink",
			i: "t-toilet",
			w: 800,
			h: 1e3,
			q: "Two new toilets and tub drain stoppers in Saugus, one visit.",
			a: "Old toilet before it was replaced"
		},
		{
			t: "New bath or kitchen",
			i: "t-bath",
			w: 900,
			h: 1125,
			q: "Shane did the plumbing in this one.",
			a: "Finished bathroom with a walk-in shower"
		},
		{
			t: "Not sure?",
			i: "t-again",
			w: 800,
			h: 1e3,
			q: "Text Shane a photo. He found this problem inside the tank.",
			a: "Blue hot water tank beside boiler pipes",
			text: true
		}
	];
	const letters = [
		["a", "Boilers"],
		["b", "Water heaters"],
		["c", "Furnaces"],
		["d", "New construction"],
		["e", "Remodels"],
		["f", "Repairs"]
	];
	const img = (n) => `${base}images/one/${n}.webp`;
	const towns = TOWNS.slice(1);
	const said = (name, part) => {
		if (!reviews_default.reviews.find((x) => x.name === name)?.body.includes(part)) throw new Error(`home: quote by ${name} is not in reviews.json`);
		return part;
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Plumber & Boiler Repair in Saugus, MA | S. Meredith",
		"description": "No heat, no hot water, a leak or a new bath: Shane answers the phone and shows up. Saugus and nearby towns. Call 781-820-4592, 24/7 for emergencies.",
		"pageType": "home",
		"closing": "Didn’t like the answers? Call Shane.",
		"net": false
	}, {
		"default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main"><section class="hero night home"><div class="in"><h1><span class="h1s">24/7 plumber and boiler repair in Saugus</span> Shane answers the phone and <em>shows up.</em></h1>${renderComponent($$result, "Act", $$Act, {})}<div class="van"><ul>${letters.map(([c, x]) => renderTemplate`<li${addAttribute(c, "class")}><b>${x}</b></li>`)}</ul><p>Master plumber<i class="wide">,</i> <span>Lic. ${LICENSE}</span></p></div></div><figure class="shane"><img${addAttribute(img("shane-cut"), "src")}${addAttribute(`${img("shane-cut-s")} 480w, ${img("shane-cut")} 1100w`, "srcset")} sizes="(max-width:959px) 115vw, 46vw" alt="Shane Meredith, owner, in his company T-shirt" width="1100" height="1269" fetchpriority="high"></figure></section><section class="tap" id="services"><h2>What’s wrong?</h2><p>Pick one. Shane picks up<span class="wide">: ${NUM}</span>.</p><ul>${tiles.map((x) => renderTemplate`<li><a${addAttribute(x.text ? sms(PHOTO) : TEL, "href")}${addAttribute({ sms: x.text }, "class:list")}><span class="vh">${x.text ? "Text" : "Call"} Shane: </span><span class="im"><img${addAttribute(img(x.i), "src")}${addAttribute(`${img(`${x.i}-s`)} 480w, ${img(x.i)} ${x.w}w`, "srcset")} sizes="(max-width:959px) 46vw, 28vw"${addAttribute(x.a, "alt")}${addAttribute(x.w, "width")}${addAttribute(x.h, "height")} loading="lazy" decoding="async"><span class="go">${renderComponent($$result, "Icon", $$Icon, { "name": x.text ? "chat" : "phone" })}</span></span><b>${x.t}</b><span class="qt">${x.q}</span></a></li>`)}</ul></section><section class="ask" id="ask"><h2 id="faq">Ask any plumber <em>before you let them in.</em></h2><div><ol class="who"><li><h3>Who answers at 2 a.m.?<small>24/7 emergency service</small></h3><p>Shane.</p></li><li class="pic" id="about"><h3>Who comes to my house?<small>Look for this van.</small></h3><p>Shane.</p><picture><source media="(max-width:959px)"${addAttribute(img("van-near"), "srcset")} width="940" height="700"><img${addAttribute(img("van"), "src")}${addAttribute(`${img("van-s")} 480w, ${img("van")} 1330w`, "srcset")} sizes="(max-width:959px) 100vw, 55vw" alt="White S. Meredith Plumbing &amp; Heating van with the services, the license number and the phone number on its side" width="1330" height="730" loading="lazy" decoding="async"></picture></li><li id="work"><h3>Who does the work?</h3><p>Shane.</p></li><li class="no"><h3>Master license?</h3><p>${LICENSE}</p></li><li><h3>Google rating?<small><a${addAttribute(MAPS, "href")} target="_blank" rel="noopener nofollow ugc">from ${"33"} reviews</a></small></h3><p>${"5.0"} <span class="star" aria-hidden="true">★</span></p></li></ol><ol id="reviews"><li><h3>Will you fix it, or sell me a new one?</h3><blockquote>“${said("Daniel M.", "Other plumbers said it could not be fixed — Shane said “I can fix it,” and he did.")}” <cite>Daniel M., Google review</cite></blockquote></li><li><h3>Will you come when you say?</h3><blockquote>“${said("Luke B.", "Same-day visit, and he arrived exactly when he said he would.")}” <cite>Luke B., Google review</cite></blockquote></li><li id="area"><h3>Do you come to my town?</h3><p>Shane is in <a${addAttribute(`${base}areas/saugus/`, "href")}>Saugus</a>. He works in ${towns.map((t, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${i === towns.length - 1 ? " and " : i ? ", " : ""}<a${addAttribute(`${base}areas/${t.slug}/`, "href")}>${t.name}</a>` })}`)}.</p></li><li><h3>How did you get that price?</h3><p>A price before anyone looks is a guess. Shane looks first. <a class="ph"${addAttribute(sms(PHOTO), "href")}>Text him a photo</a></p><blockquote>“${said("Clare G.", "Incredibly fair, honest, and responsive from start to finish.")}” <cite>Clare G., Google review</cite></blockquote></li></ol></div></section></main>`,
		"head": ($$result) => renderTemplate`<meta name="google-site-verification" content="T1fr6tjXPBeZCzYliQAi5NbFYg6pVZYkxTW6no-cVG4">`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/HomeOne.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomeOne", $$HomeOne, {})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/index.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/index.astro";
var $$url = "/sm-look-d8b66ef9/";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
