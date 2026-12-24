import { a as renderComponent, f as renderTemplate, h as addAttribute, l as renderSlot, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, _ as small, d as coverLines, g as placeAndDate, h as jobHref, n as $$Act, w as createAstro, y as splitTitle } from "./Base_-LQXTT30.mjs";
// src/components/Cover.astro
createAstro("https://irving1211.github.io");
var $$Cover = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Cover;
	const { h1, crumbs, body, town, plain = false, photo = null, picture = "shane", caption } = Astro2.props;
	const base = "/sm-look-d8b66ef9/";
	let pre = "", big = h1, mark = "", tail = "";
	if (town) {
		const at = h1.indexOf(town);
		pre = h1.slice(0, at).trim();
		big = town;
		[, mark, tail] = h1.slice(at + town.length).match(/^(, MA:|,|:)?\s*(.*)$/).map((x) => x ?? "");
	} else if (!plain) ({big, mark, tail} = splitTitle(h1));
	const lines = plain ? [] : coverLines(big, town ? { min: 1.6 } : {});
	const shane = !photo && (picture === "shane" || picture === "wide");
	const wide = picture === "wide";
	const kind = photo ? "has-photo" : wide ? "has-shane wide-only" : shane ? "has-shane" : picture === "van" ? "has-photo" : "no-pic";
	const src = photo && `${base}${photo.src.replace(/^\//, "")}`;
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute([
		"hero night inner",
		kind,
		{
			town: Boolean(town),
			plain
		}
	], "class:list")}><div class="in"><nav class="path" aria-label="Breadcrumb">${crumbs.map((c, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${i > 0 && renderTemplate`<span aria-hidden="true">/</span>`}${c.href ? renderTemplate`<a${addAttribute(c.href, "href")}>${c.t}</a>` : renderTemplate`<span class="here" aria-current="page">${c.t}</span>`}` })}`)}</nav><h1>${plain ? h1.split(/([\w-]+-\w+)/).map((x, i) => i % 2 ? renderTemplate`<span class="nw">${x}</span>` : x) : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${pre && renderTemplate`<span class="pre">${pre} </span>`}<span class="big">${lines.map((l) => renderTemplate`<span class="l"${addAttribute(`--k:${l.k}`, "style")}>${l.t} </span>`)}</span>${mark && renderTemplate`<span class="vh">${mark} </span>`}${tail && renderTemplate`<span class="tail">${tail}</span>`}` })}`}</h1>${renderComponent($$result, "Act", $$Act, { "body": body })}${shane && renderTemplate`<p class="lic">Shane Meredith <span>Master plumber</span> <span>Lic. ${"9630040-PL-M"}</span></p>`}${renderSlot($$result, $$slots["default"])}</div>${photo && renderTemplate`<figure class="shot"><img${addAttribute(src, "src")}${addAttribute(`${small(src)} 480w, ${src} ${photo.width}w`, "srcset")} sizes="(max-width:959px) 100vw, 46vw"${addAttribute(photo.alt || photo.job?.title || "", "alt")}${addAttribute(photo.width, "width")}${addAttribute(photo.height, "height")} fetchpriority="high">${photo.job && renderTemplate`<figcaption><a${addAttribute(jobHref(photo.job), "href")}>${placeAndDate(photo.job) || "One of Shane’s jobs"}</a></figcaption>`}${!photo.job && caption && renderTemplate`<figcaption><span>${caption}</span></figcaption>`}</figure>`}${shane && renderTemplate`<figure class="shane"><picture>${wide && renderTemplate`<source media="(max-width:959px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACw=">`}<img${addAttribute(`${base}images/one/shane-cut.webp`, "src")}${addAttribute(`${base}images/one/shane-cut-s.webp 480w, ${base}images/one/shane-cut.webp 1100w`, "srcset")} sizes="(max-width:959px) 115vw, 46vw" alt="Shane Meredith, owner, in his company T-shirt" width="1100" height="1269" fetchpriority="high"></picture></figure>`}${picture === "van" && !photo && renderTemplate`<figure class="shot"><img class="van-img"${addAttribute(`${base}images/one/van-near.webp`, "src")} alt="White S. Meredith Plumbing &amp; Heating van with the services, the license number and the phone number on its side" width="940" height="700" fetchpriority="high"></figure>`}</section>`;
}, "D:/AgenticHub/projects/smeredith-next/src/components/Cover.astro", void 0);
export { $$Cover as t };
