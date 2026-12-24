import { f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, w as createAstro } from "./Base_-LQXTT30.mjs";
// src/lib/rich.js
var base = "/sm-look-d8b66ef9/";
var richParts = (text) => text.split(/(\{\{[^|}]+\|[^}]+\}\})/).map((part) => {
	const m = part.match(/^\{\{([^|}]+)\|([^}]+)\}\}$/);
	if (!m) return part;
	if (/^https:\/\//.test(m[1])) return {
		href: m[1],
		text: m[2],
		external: true
	};
	if (m[1].startsWith("/")) return {
		href: `${base}${m[1].replace(/^\//, "")}`,
		text: m[2]
	};
	return {
		href: `${base}services/${m[1]}/`,
		text: m[2]
	};
});
var plainText = (text) => richParts(text).map((p) => typeof p === "string" ? p : p.text).join("");
// src/components/Rich.astro
createAstro("https://irving1211.github.io");
var $$Rich = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Rich;
	const { text } = Astro.props;
	const whole = (s) => s.split(/(781-820-4592|9630040-PL-M)/);
	return renderTemplate`${richParts(text).map((p) => typeof p === "string" ? whole(p).map((x, i) => i % 2 ? renderTemplate`${maybeRenderHead($$result)}<span class="nw">${x}</span>` : x) : renderTemplate`<a${addAttribute(p.href, "href")}${addAttribute(p.external ? "noopener" : void 0, "rel")}>${p.text}</a>`)}`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/Rich.astro", void 0);
export { plainText as n, $$Rich as t };
