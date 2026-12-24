import { f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, w as createAstro } from "./Base_-LQXTT30.mjs";
// src/components/heroes/HeroPhoto.astro
createAstro("https://irving1211.github.io");
var $$HeroPhoto = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$HeroPhoto;
	const { name, widths, width, height, sizes, alt, class: className = "", priority = false } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const set = (ext) => widths.map((w) => `${base}images/hero/${name}-${w}.${ext} ${w}w`).join(", ");
	const fallback = `${base}images/hero/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`;
	return renderTemplate`${maybeRenderHead($$result)}<picture${addAttribute(className, "class")}><source type="image/avif"${addAttribute(set("avif"), "srcset")}${addAttribute(sizes, "sizes")}><img${addAttribute(fallback, "src")}${addAttribute(set("webp"), "srcset")}${addAttribute(sizes, "sizes")}${addAttribute(width, "width")}${addAttribute(height, "height")}${addAttribute(alt, "alt")} decoding="async"${addAttribute(priority ? void 0 : "lazy", "loading")}${addAttribute(priority ? "high" : void 0, "fetchpriority")}></picture>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroPhoto.astro", void 0);
// src/components/LogoPicture.astro
createAstro("https://irving1211.github.io");
var $$LogoPicture = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$LogoPicture;
	const { sizes, class: className = "", priority = true } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	const set = (ext) => [
		240,
		360,
		480,
		720
	].map((w) => `${base}images/logo-hero-${w}.${ext} ${w}w`).join(", ");
	return renderTemplate`${maybeRenderHead($$result)}<picture${addAttribute(className, "class")} data-astro-cid-u7i43xdw><source type="image/avif"${addAttribute(set("avif"), "srcset")}${addAttribute(sizes, "sizes")} data-astro-cid-u7i43xdw><img${addAttribute(`${base}images/logo-hero-360.webp`, "src")}${addAttribute(set("webp"), "srcset")}${addAttribute(sizes, "sizes")} width="720" height="710" alt="S. Meredith Plumbing &amp; Heating logo" decoding="async"${addAttribute(priority ? "high" : void 0, "fetchpriority")} data-astro-cid-u7i43xdw></picture>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/LogoPicture.astro", void 0);
export { $$HeroPhoto as n, $$LogoPicture as t };
