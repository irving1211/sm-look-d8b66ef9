import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, _ as small, g as placeAndDate, h as jobHref, w as createAstro, x as $$Icon } from "./Base_-LQXTT30.mjs";
// src/components/JobTiles.astro
createAstro("https://irving1211.github.io");
var $$JobTiles = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$JobTiles;
	const { jobs, desc = false } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute([
		"tiles-ph",
		`n${jobs.length}`,
		{
			desc,
			odd: !desc && jobs.length > 1 && jobs.length % 2 === 1
		}
	], "class:list")}>${jobs.map((j) => {
		const p = j.photos[j.at ?? 0], src = `${base}${p.src.replace(/^\//, "")}`;
		return renderTemplate`<li><a${addAttribute(jobHref(j), "href")}><span class="im"><img${addAttribute(src, "src")}${addAttribute(`${small(src)} 480w, ${src} ${p.width}w`, "srcset")} sizes="(max-width:959px) 46vw, 28vw"${addAttribute(p.alt || `${j.title} by S. Meredith Plumbing & Heating`, "alt")}${addAttribute(p.width, "width")}${addAttribute(p.height, "height")} loading="lazy" decoding="async"><span class="go">${renderComponent($$result, "Icon", $$Icon, { "name": "go" })}</span></span><b>${j.label || j.title}</b>${placeAndDate(j) && renderTemplate`<span class="qt">${placeAndDate(j)}</span>`}${desc && renderTemplate`<span class="qt">${j.desc}</span>`}</a></li>`;
	})}</ul>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/JobTiles.astro", void 0);
export { $$JobTiles as t };
