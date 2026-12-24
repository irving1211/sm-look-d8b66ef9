import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, t as $$Base } from "./Base_-LQXTT30.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	const base = "/sm-look-d8b66ef9/";
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Page Not Found | S. Meredith Plumbing & Heating",
		"description": "This page doesn't exist. Find plumbing and heating services from S. Meredith Plumbing & Heating in Saugus, MA, or call Shane at 781-820-4592.",
		"noindex": true,
		"pageType": "not-found"
	}, { "default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" class="nf">${renderComponent($$result2, "Cover", $$Cover, {
		"h1": "That page isn’t here. Shane is.",
		"crumbs": [{
			t: "Home",
			href: base
		}, { t: "404" }]
	})}<section class="lead"><p class="say">The link may be old or mistyped.</p><p>If you need a plumber, the fastest way is still a phone call. Shane answers.</p><p><a${addAttribute(base, "href")}>Home</a> · <a${addAttribute(`${base}services/`, "href")}>All services</a></p></section></main>` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/404.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/404.astro";
var $$url = "/sm-look-d8b66ef9/404/";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
