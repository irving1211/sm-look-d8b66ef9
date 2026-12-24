import { $ as isAstroError, A as ForbiddenRewrite, B as MiddlewareNotAResponse, D as AstroResponseHeadersReassigned, E as ActionsReturnedInvalidDataError, F as InvalidGetStaticPathsEntry, G as PrerenderDynamicEndpointPathCollide, H as NoMatchingStaticPathFound, I as InvalidGetStaticPathsReturn, J as RewriteWithBodyUsed, K as ReservedSlotName, L as LocalsNotAnObject, M as GetStaticPathsInvalidRouteParam, N as GetStaticPathsRequired, O as CacheNotEnabled, Q as AstroError, R as LocalsReassigned, S as markHTMLString, T as ActionNotFoundError, U as PageNumberParamNotFound, V as NoManifestAvailable, W as PrerenderClientAddressNotAvailable, Y as StaticClientAddressNotAvailable, Z as i18nNoLocaleFoundInPath, a as renderComponent, at as clientAddressSymbol, b as pushDirective, c as createSlotValueFromString, ct as responseSentSymbol$1, d as isRenderTemplateResult, dt as generateCspDigest, et as ASTRO_ERROR_HEADER, f as renderTemplate, i as renderJSX, it as REROUTABLE_STATUS_CODES, j as GetStaticPathsExpectedParams, k as ClientAddressNotAvailable, lt as decodeKey, n as isRoute404, nt as DEFAULT_404_COMPONENT, ot as fetchStateSymbol, q as ResponseSentError, r as isRoute500, rt as REDIRECT_STATUS_CODES, s as chunkToString, st as originPathnameSymbol, t as renderPage, tt as ASTRO_GENERATOR, u as renderSlotToString, ut as decryptString, v as isRenderInstruction, w as renderEndpoint, x as isAstroComponentFactory, y as normalizeCspResourceEntry, z as MiddlewareNoDataOrNextCalled } from "./chunks/server_Ca2YeS7c.mjs";
import colors from "piccolore";
import { escape } from "html-escaper";
import { parseCookie, stringifySetCookie } from "cookie";
import { parse, stringify } from "devalue";
// node_modules/astro/dist/core/middleware/noop-middleware.js
var NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
	return await next();
};
// node_modules/astro/dist/core/app/manifest.js
function deserializeManifest(serializedManifest, routesList) {
	const routes = [];
	if (serializedManifest.routes) for (const serializedRoute of serializedManifest.routes) routes.push({
		...serializedRoute,
		routeData: deserializeRouteData(serializedRoute.routeData)
	});
	if (routesList) for (const route of routesList?.routes) routes.push({
		file: "",
		links: [],
		scripts: [],
		styles: [],
		routeData: route
	});
	const assets = new Set(serializedManifest.assets);
	const componentMetadata = new Map(serializedManifest.componentMetadata);
	const inlinedScripts = new Map(serializedManifest.inlinedScripts);
	const clientDirectives = new Map(serializedManifest.clientDirectives);
	const key = decodeKey(serializedManifest.key);
	return {
		middleware() {
			return { onRequest: NOOP_MIDDLEWARE_FN };
		},
		...serializedManifest,
		rootDir: new URL(serializedManifest.rootDir),
		srcDir: new URL(serializedManifest.srcDir),
		publicDir: new URL(serializedManifest.publicDir),
		outDir: new URL(serializedManifest.outDir),
		cacheDir: new URL(serializedManifest.cacheDir),
		buildClientDir: new URL(serializedManifest.buildClientDir),
		buildServerDir: new URL(serializedManifest.buildServerDir),
		assets,
		componentMetadata,
		inlinedScripts,
		clientDirectives,
		routes,
		key
	};
}
function deserializeRouteData(rawRouteData) {
	return {
		route: rawRouteData.route,
		type: rawRouteData.type,
		pattern: new RegExp(rawRouteData.pattern),
		params: rawRouteData.params,
		component: rawRouteData.component,
		pathname: rawRouteData.pathname || void 0,
		segments: rawRouteData.segments,
		prerender: rawRouteData.prerender,
		redirect: rawRouteData.redirect,
		redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
		fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
			return deserializeRouteData(fallback);
		}),
		isIndex: rawRouteData.isIndex,
		origin: rawRouteData.origin,
		distURL: rawRouteData.distURL
	};
}
function deserializeRouteInfo(rawRouteInfo) {
	return {
		styles: rawRouteInfo.styles,
		file: rawRouteInfo.file,
		links: rawRouteInfo.links,
		scripts: rawRouteInfo.scripts,
		routeData: deserializeRouteData(rawRouteInfo.routeData)
	};
}
// \0virtual:astro:renderers
var renderers = [];
[
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/404",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/404\\/$",
			"segments": [[{
				"content": "404",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/404.astro",
			"pathname": "/404",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/about",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/about\\/$",
			"segments": [[{
				"content": "about",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/about.astro",
			"pathname": "/about",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/ai/faq.json",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/ai\\/faq\\.json$",
			"segments": [[{
				"content": "ai",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "faq.json",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/ai/faq.json.ts",
			"pathname": "/ai/faq.json",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/ai/service.json",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/ai\\/service\\.json$",
			"segments": [[{
				"content": "ai",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "service.json",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/ai/service.json.ts",
			"pathname": "/ai/service.json",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/ai/summary.json",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/ai\\/summary\\.json$",
			"segments": [[{
				"content": "ai",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "summary.json",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/ai/summary.json.ts",
			"pathname": "/ai/summary.json",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/areas/[town]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/areas\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "areas",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "town",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["town"],
			"component": "src/pages/areas/[town].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/commercial",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/commercial\\/$",
			"segments": [[{
				"content": "commercial",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/commercial.astro",
			"pathname": "/commercial",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/contact/thanks",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/contact\\/thanks\\/$",
			"segments": [[{
				"content": "contact",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "thanks",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/contact/thanks.astro",
			"pathname": "/contact/thanks",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/contact",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/contact\\/$",
			"segments": [[{
				"content": "contact",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/contact.astro",
			"pathname": "/contact",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/data/area-map.svg",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/data\\/area-map\\.svg$",
			"segments": [[{
				"content": "data",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "area-map.svg",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/data/area-map.svg.ts",
			"pathname": "/data/area-map.svg",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/feed.xml",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/feed\\.xml$",
			"segments": [[{
				"content": "feed.xml",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/feed.xml.ts",
			"pathname": "/feed.xml",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/heating",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/heating\\/$",
			"segments": [[{
				"content": "heating",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/heating.astro",
			"pathname": "/heating",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/llms-full.txt",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/llms-full\\.txt$",
			"segments": [[{
				"content": "llms-full.txt",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/llms-full.txt.ts",
			"pathname": "/llms-full.txt",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/llms.txt",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/llms\\.txt$",
			"segments": [[{
				"content": "llms.txt",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/llms.txt.ts",
			"pathname": "/llms.txt",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/privacy",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/privacy\\/$",
			"segments": [[{
				"content": "privacy",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/privacy.astro",
			"pathname": "/privacy",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[o1]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "o1",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["o1"],
			"component": "src/pages/review/[o1].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[o2]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "o2",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["o2"],
			"component": "src/pages/review/[o2].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[o3]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "o3",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["o3"],
			"component": "src/pages/review/[o3].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[o4]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "o4",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["o4"],
			"component": "src/pages/review/[o4].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[o5]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "o5",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["o5"],
			"component": "src/pages/review/[o5].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/review/[...compare]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/review(?:\\/(.*?))?\\/$",
			"segments": [[{
				"content": "review",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "...compare",
				"dynamic": true,
				"spread": true
			}]],
			"params": ["...compare"],
			"component": "src/pages/review/[...compare].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/service-area",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/service-area\\/$",
			"segments": [[{
				"content": "service-area",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/service-area.astro",
			"pathname": "/service-area",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/services/[slug]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/services\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "services",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "slug",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["slug"],
			"component": "src/pages/services/[slug].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/services",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/services\\/$",
			"segments": [[{
				"content": "services",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/services/index.astro",
			"pathname": "/services",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/sitemap.xml",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/sitemap\\.xml$",
			"segments": [[{
				"content": "sitemap.xml",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/sitemap.xml.ts",
			"pathname": "/sitemap.xml",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/work/[slug]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/work\\/([^/]+?)\\/$",
			"segments": [[{
				"content": "work",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "slug",
				"dynamic": true,
				"spread": false
			}]],
			"params": ["slug"],
			"component": "src/pages/work/[slug].astro",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/work",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/work\\/$",
			"segments": [[{
				"content": "work",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/work.astro",
			"pathname": "/work",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/$",
			"segments": [],
			"params": [],
			"component": "src/pages/index.astro",
			"pathname": "/",
			"prerender": true,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	}
].map(deserializeRouteInfo);
// \0virtual:astro:pages
var _page0 = () => import("./chunks/404_BPD5_Xfo.mjs");
var _page1 = () => import("./chunks/about_TFF1WGgL.mjs");
var _page2 = () => import("./chunks/faq_DZ78dFKR.mjs");
var _page3 = () => import("./chunks/service_Dbdg78gE.mjs");
var _page4 = () => import("./chunks/summary_BXVoaA1U.mjs");
var _page5 = () => import("./chunks/_town__D2_OrOeW.mjs");
var _page6 = () => import("./chunks/commercial_DPO3aapx.mjs");
var _page7 = () => import("./chunks/thanks_BD70CO-x.mjs");
var _page8 = () => import("./chunks/contact_oCXnwC27.mjs");
var _page9 = () => import("./chunks/area-map_CjiZVBEi.mjs");
var _page10 = () => import("./chunks/feed_u7PArLnp.mjs");
var _page11 = () => import("./chunks/heating_BIJbon7m.mjs");
var _page12 = () => import("./chunks/llms-full_m0Ar8X29.mjs");
var _page13 = () => import("./chunks/llms_Brq2gDPG.mjs");
var _page14 = () => import("./chunks/privacy_CT6rTkJR.mjs");
var _page15 = () => import("./chunks/_o1__D01w6oq9.mjs");
var _page16 = () => import("./chunks/_o2__B0x11fkN.mjs");
var _page17 = () => import("./chunks/_o3__Dk9NzEHK.mjs");
var _page18 = () => import("./chunks/_o4__DbKe8nAM.mjs");
var _page19 = () => import("./chunks/_o5__BPLo4ZFr.mjs");
var _page20 = () => import("./chunks/_.._CHJBPCOQ.mjs");
var _page21 = () => import("./chunks/service-area_Cj7YGs4A.mjs");
var _page22 = () => import("./chunks/_slug__CTnUqalE.mjs");
var _page23 = () => import("./chunks/index_BbIqRn_k.mjs");
var _page24 = () => import("./chunks/sitemap_CiYiUPBK.mjs");
var _page25 = () => import("./chunks/_slug__CZgEnDQR.mjs");
var _page26 = () => import("./chunks/work_kt7ehFrj.mjs");
var _page27 = () => import("./chunks/index_DEmkHrWJ.mjs");
var pageMap = /* @__PURE__ */ new Map([
	["src/pages/404.astro", _page0],
	["src/pages/about.astro", _page1],
	["src/pages/ai/faq.json.ts", _page2],
	["src/pages/ai/service.json.ts", _page3],
	["src/pages/ai/summary.json.ts", _page4],
	["src/pages/areas/[town].astro", _page5],
	["src/pages/commercial.astro", _page6],
	["src/pages/contact/thanks.astro", _page7],
	["src/pages/contact.astro", _page8],
	["src/pages/data/area-map.svg.ts", _page9],
	["src/pages/feed.xml.ts", _page10],
	["src/pages/heating.astro", _page11],
	["src/pages/llms-full.txt.ts", _page12],
	["src/pages/llms.txt.ts", _page13],
	["src/pages/privacy.astro", _page14],
	["src/pages/review/[o1].astro", _page15],
	["src/pages/review/[o2].astro", _page16],
	["src/pages/review/[o3].astro", _page17],
	["src/pages/review/[o4].astro", _page18],
	["src/pages/review/[o5].astro", _page19],
	["src/pages/review/[...compare].astro", _page20],
	["src/pages/service-area.astro", _page21],
	["src/pages/services/[slug].astro", _page22],
	["src/pages/services/index.astro", _page23],
	["src/pages/sitemap.xml.ts", _page24],
	["src/pages/work/[slug].astro", _page25],
	["src/pages/work.astro", _page26],
	["src/pages/index.astro", _page27]
]);
// \0virtual:astro:manifest
var _manifest = deserializeManifest({"rootDir":"file:///D:/AgenticHub/projects/smeredith-next/","cacheDir":"file:///D:/AgenticHub/projects/smeredith-next/node_modules/.astro/","outDir":"file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/","srcDir":"file:///D:/AgenticHub/projects/smeredith-next/src/","publicDir":"file:///D:/AgenticHub/projects/smeredith-next/public/","buildClientDir":"file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/client/","buildServerDir":"file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/server/","adapterName":"","assetsDir":"_astro","routes":[{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.live-reviews{margin:0 0 2rem}.live-reviews .live-h,.curated-h{margin:0 0 .4rem;font-size:1.15rem}.curated-h{margin:2rem 0 1rem}.live-meta{color:var(--color-text-muted);margin:0 0 1.1rem;font-size:.95rem;font-weight:600}.live-grid{grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.25rem 2rem;display:grid}.live-card{border-left:4px solid var(--color-action);flex-direction:column;gap:.5rem;margin:0;padding:.1rem 0 .1rem 1rem;display:flex}.live-stars{color:var(--color-star);letter-spacing:2px;font-size:1.05rem}.live-card blockquote{margin:0;line-height:1.5}.live-card cite{color:var(--color-text-muted);margin-top:auto;font-size:.9rem;font-style:normal}.live-credit{color:var(--color-text-muted);margin:1.1rem 0 0;font-size:.9rem}.live-credit a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.said-all[data-astro-cid-ta2fbyqs]{background:var(--paper)}.gr[data-astro-cid-ta2fbyqs]{align-items:center;gap:8px;min-height:44px;text-decoration:none;display:inline-flex}.gr[data-astro-cid-ta2fbyqs] b[data-astro-cid-ta2fbyqs]{font:700 40px/1 var(--d)}.gr[data-astro-cid-ta2fbyqs] span[data-astro-cid-ta2fbyqs]:last-child{text-decoration:underline}.gr[data-astro-cid-ta2fbyqs] .star[data-astro-cid-ta2fbyqs]{font-size:28px;line-height:1}.said-all[data-astro-cid-ta2fbyqs] li[data-astro-cid-ta2fbyqs]{break-inside:avoid;border-bottom:1px solid var(--line);padding:24px 0}.said-all[data-astro-cid-ta2fbyqs] blockquote[data-astro-cid-ta2fbyqs]{font-size:19px;line-height:1.5}.said-all[data-astro-cid-ta2fbyqs] figcaption[data-astro-cid-ta2fbyqs]{color:var(--mute);margin-top:10px;font-size:16px}.van-sec[data-astro-cid-ta2fbyqs]{background:var(--white);padding:0}.van-sec[data-astro-cid-ta2fbyqs] img[data-astro-cid-ta2fbyqs]{width:100%}.van-sec[data-astro-cid-ta2fbyqs] div[data-astro-cid-ta2fbyqs]{padding:40px var(--pad) 60px}.van-sec[data-astro-cid-ta2fbyqs] p[data-astro-cid-ta2fbyqs]{margin-top:12px}.van-sec[data-astro-cid-ta2fbyqs] a[data-astro-cid-ta2fbyqs]{align-items:center;min-height:44px;font-weight:600;display:inline-flex}@media (width>=960px){.hd[data-astro-cid-ta2fbyqs]{justify-content:space-between;align-items:end;gap:40px;display:flex}.gr[data-astro-cid-ta2fbyqs] b[data-astro-cid-ta2fbyqs]{font-size:72px}.gr[data-astro-cid-ta2fbyqs] .star[data-astro-cid-ta2fbyqs]{font-size:48px}.said-all[data-astro-cid-ta2fbyqs] ul[data-astro-cid-ta2fbyqs]{columns:2;column-gap:7vw;margin-top:40px}.said-all[data-astro-cid-ta2fbyqs] li[data-astro-cid-ta2fbyqs]{padding:34px 0}.said-all[data-astro-cid-ta2fbyqs] blockquote[data-astro-cid-ta2fbyqs]{font-size:23px}.said-all[data-astro-cid-ta2fbyqs] figcaption[data-astro-cid-ta2fbyqs]{font-size:18px}.van-sec[data-astro-cid-ta2fbyqs]{grid-template-columns:1.5fr 1fr;align-items:center;display:grid}.van-sec[data-astro-cid-ta2fbyqs] div[data-astro-cid-ta2fbyqs]{padding:40px var(--pad) 40px 5vw}}\na[data-astro-cid-hy6k4zo2].cmr{color:var(--ink);text-underline-offset:.18em;font-size:.9em;text-decoration:underline dotted}@media (width>=960px){a[data-astro-cid-hy6k4zo2].cmr{white-space:nowrap}}\n"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/ai/faq.json","isIndex":false,"type":"endpoint","pattern":"^\\/ai\\/faq\\.json$","segments":[[{"content":"ai","dynamic":false,"spread":false}],[{"content":"faq.json","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/ai/faq.json.ts","pathname":"/ai/faq.json","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/ai/service.json","isIndex":false,"type":"endpoint","pattern":"^\\/ai\\/service\\.json$","segments":[[{"content":"ai","dynamic":false,"spread":false}],[{"content":"service.json","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/ai/service.json.ts","pathname":"/ai/service.json","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/ai/summary.json","isIndex":false,"type":"endpoint","pattern":"^\\/ai\\/summary\\.json$","segments":[[{"content":"ai","dynamic":false,"spread":false}],[{"content":"summary.json","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/ai/summary.json.ts","pathname":"/ai/summary.json","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/areas/[town]","isIndex":false,"type":"page","pattern":"^\\/areas\\/([^/]+?)\\/$","segments":[[{"content":"areas","dynamic":false,"spread":false}],[{"content":"town","dynamic":true,"spread":false}]],"params":["town"],"component":"src/pages/areas/[town].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/commercial","isIndex":false,"type":"page","pattern":"^\\/commercial\\/$","segments":[[{"content":"commercial","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/commercial.astro","pathname":"/commercial","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/contact/thanks","isIndex":false,"type":"page","pattern":"^\\/contact\\/thanks\\/$","segments":[[{"content":"contact","dynamic":false,"spread":false}],[{"content":"thanks","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact/thanks.astro","pathname":"/contact/thanks","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.request[data-astro-cid-6bfsojfh]{padding-bottom:1rem}.request-wrap[data-astro-cid-6bfsojfh]{max-width:50rem;padding:34px var(--pad) 40px;margin:0 auto}@media (width>=960px){.request-wrap[data-astro-cid-6bfsojfh]{max-width:none;padding:104px var(--pad);grid-template-columns:1fr 1.5fr;column-gap:7vw;display:grid}.request-wrap[data-astro-cid-6bfsojfh]>[data-astro-cid-6bfsojfh]{grid-column:2;max-width:46rem}.request[data-astro-cid-6bfsojfh] .request-wrap[data-astro-cid-6bfsojfh]>.lede[data-astro-cid-6bfsojfh]{grid-area:1/1/span 9;align-self:start;font-size:30px;font-weight:600;line-height:1.35;position:sticky;top:130px}}.request[data-astro-cid-6bfsojfh] .lede[data-astro-cid-6bfsojfh]{margin-bottom:30px;font-size:20px;line-height:1.45}.request[data-astro-cid-6bfsojfh] legend[data-astro-cid-6bfsojfh]{font:700 27px/1.05 var(--d);text-transform:uppercase}.visually-hidden[data-astro-cid-6bfsojfh]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.hp[data-astro-cid-6bfsojfh]{width:1px;height:1px;position:absolute;left:-9999px;overflow:hidden}.optional[data-astro-cid-6bfsojfh]{font:400 1rem/1.2 var(--i);text-transform:none;color:var(--color-text-muted)}.form-status[data-astro-cid-6bfsojfh]{background:var(--color-tint);border:2px solid var(--color-action-hover);border-radius:var(--radius-sm);color:var(--color-text);margin:0 0 1.25rem;padding:1rem 1.1rem}.form-status[data-astro-cid-6bfsojfh]:focus{outline:3px solid var(--color-focus);outline-offset:2px}.status-title[data-astro-cid-6bfsojfh]{margin:0;font-weight:700}.status-list[data-astro-cid-6bfsojfh]{margin:.5rem 0 0;padding:0;list-style:none}.status-list li{align-items:center;min-height:44px;display:flex}.status-list a{color:var(--color-action-hover);text-underline-offset:.18em;font-weight:700;text-decoration:underline}.status-actions[data-astro-cid-6bfsojfh]{flex-wrap:wrap;gap:.5rem;margin-top:.85rem;display:flex}.status-actions[data-astro-cid-6bfsojfh] .btn[data-astro-cid-6bfsojfh]{flex:8rem}.prefill-note[data-astro-cid-6bfsojfh]{margin:-.15rem 0 .6rem}form[data-astro-cid-6bfsojfh]{display:block}.group[data-astro-cid-6bfsojfh]{border:0;min-width:0;margin:0 0 1.2rem;padding:0}.group[data-astro-cid-6bfsojfh] legend[data-astro-cid-6bfsojfh]{margin:0 0 .8rem;padding:0}.field[data-astro-cid-6bfsojfh]{flex-direction:column;gap:.35rem;min-width:0;margin:0 0 1.25rem;display:flex}.field[data-astro-cid-6bfsojfh] label[data-astro-cid-6bfsojfh]{font-weight:700}.field-row[data-astro-cid-6bfsojfh]{gap:0;display:grid}@media (width>=600px){.field-row[data-astro-cid-6bfsojfh]{grid-template-columns:1fr 1fr;gap:1.25rem}}.field[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh][type=text],.field[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh][type=tel],.field[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh][type=email],.field[data-astro-cid-6bfsojfh] select[data-astro-cid-6bfsojfh],.field[data-astro-cid-6bfsojfh] textarea[data-astro-cid-6bfsojfh]{font:inherit;width:100%;min-height:50px;color:var(--color-text);background:var(--color-surface);border:2px solid var(--color-control);border-radius:var(--radius-md);padding:.65rem .85rem;font-size:1rem}.field[data-astro-cid-6bfsojfh] textarea[data-astro-cid-6bfsojfh]{resize:vertical;min-height:6.5rem}.field[data-astro-cid-6bfsojfh] select[data-astro-cid-6bfsojfh]{appearance:none;background-image:url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 24 24' width='24' height='24' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23313131' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>\");background-position:right .75rem center;background-repeat:no-repeat;background-size:1.1rem;padding-right:2.5rem}.field[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh]:focus,.field[data-astro-cid-6bfsojfh] select[data-astro-cid-6bfsojfh]:focus,.field[data-astro-cid-6bfsojfh] textarea[data-astro-cid-6bfsojfh]:focus{border-color:var(--color-text)}.field[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh][type=file]{min-height:48px;font:inherit;padding:.4rem 0;font-size:.95rem}.field[data-astro-cid-6bfsojfh] [data-astro-cid-6bfsojfh][aria-invalid=true]{border-color:var(--color-action-hover);border-width:3px}.field-error{color:var(--color-action-hover);margin:0;font-size:.95rem;font-weight:700}.hint[data-astro-cid-6bfsojfh]{color:var(--color-text-muted);margin:0;font-size:.9rem}.town-status[data-astro-cid-6bfsojfh]{min-height:1.3em}.tiles[data-astro-cid-6bfsojfh]{grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;display:grid}@media (width<=359px){.tiles[data-astro-cid-6bfsojfh]{grid-template-columns:minmax(0,1fr)}}.tile[data-astro-cid-6bfsojfh],.chip[data-astro-cid-6bfsojfh]{background:var(--color-surface);border:2px solid var(--color-control);border-radius:var(--radius-md);cursor:pointer;align-items:center;gap:.6rem;padding:.55rem .8rem;font-weight:600;line-height:1.2;display:flex}.tile[data-astro-cid-6bfsojfh]{min-height:54px}.tile-urgent[data-astro-cid-6bfsojfh]{border-left:6px solid var(--color-action);grid-column:1/-1}.tiles[data-astro-cid-6bfsojfh]>.tile[data-astro-cid-6bfsojfh]:last-child:nth-child(2n){grid-column:1/-1}.tile[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh],.chip[data-astro-cid-6bfsojfh] input[data-astro-cid-6bfsojfh]{width:1.5rem;height:1.5rem;accent-color:var(--color-action);flex:none;margin:0}.tile[data-astro-cid-6bfsojfh]:has(input:checked),.chip[data-astro-cid-6bfsojfh]:has(input:checked){border-color:var(--color-text);background:var(--color-tint);box-shadow:inset 0 0 0 1px var(--color-text)}.tile[data-astro-cid-6bfsojfh]:has(input:focus-visible),.chip[data-astro-cid-6bfsojfh]:has(input:focus-visible){outline:3px solid var(--color-focus);outline-offset:2px}.chips[data-astro-cid-6bfsojfh]{grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;display:grid}@media (width<=359px){.chips[data-astro-cid-6bfsojfh]{grid-template-columns:minmax(0,1fr)}}.chip[data-astro-cid-6bfsojfh]{min-height:46px;font-size:.95rem;font-weight:500}@media (width>=600px){.chips[data-astro-cid-6bfsojfh]{flex-wrap:wrap;display:flex}}.q-group[data-astro-cid-6bfsojfh]{margin:0}.q[data-astro-cid-6bfsojfh]{margin-bottom:1.2rem}.chosen[data-astro-cid-6bfsojfh]{background:var(--color-tint);border:2px solid var(--color-text);border-radius:var(--radius-md);justify-content:space-between;align-items:center;gap:1rem;min-height:54px;padding:.35rem .5rem .35rem .9rem;display:flex}.chosen-text[data-astro-cid-6bfsojfh]{margin:0;font-size:1.05rem}.chosen-change[data-astro-cid-6bfsojfh]{min-height:44px;font:inherit;color:var(--color-text);text-underline-offset:.2em;cursor:pointer;background:0 0;border:0;padding:0 .75rem;font-weight:700;text-decoration:underline}.emergency-note[data-astro-cid-6bfsojfh]{margin:-.4rem 0 1.4rem}.more[data-astro-cid-6bfsojfh]{margin:0 0 1.25rem}.more[data-astro-cid-6bfsojfh] summary[data-astro-cid-6bfsojfh]{cursor:pointer;text-underline-offset:.2em;align-items:center;gap:.35em;min-height:48px;font-weight:700;text-decoration:underline;display:flex}.more[data-astro-cid-6bfsojfh][open] summary[data-astro-cid-6bfsojfh]{margin-bottom:.5rem}.more[data-astro-cid-6bfsojfh] .field[data-astro-cid-6bfsojfh]{margin-bottom:0}.submit-btn[data-astro-cid-6bfsojfh]{width:100%;min-height:56px;margin-top:.25rem;font-size:1.4rem}.submit-btn[data-astro-cid-6bfsojfh][disabled]{opacity:.7;cursor:progress}.form-privacy[data-astro-cid-6bfsojfh]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.88rem}.form-privacy[data-astro-cid-6bfsojfh] a[data-astro-cid-6bfsojfh]{text-underline-offset:.18em;font-weight:600;text-decoration:underline}.alt-contact[data-astro-cid-6bfsojfh]{color:var(--color-text-muted);margin:1.5rem 0 0}.alt-contact[data-astro-cid-6bfsojfh] a[data-astro-cid-6bfsojfh]{text-underline-offset:.18em;font-weight:700;text-decoration:underline}\n"}],"routeData":{"route":"/contact","isIndex":false,"type":"page","pattern":"^\\/contact\\/$","segments":[[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact.astro","pathname":"/contact","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/data/area-map.svg","isIndex":false,"type":"endpoint","pattern":"^\\/data\\/area-map\\.svg$","segments":[[{"content":"data","dynamic":false,"spread":false}],[{"content":"area-map.svg","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/data/area-map.svg.ts","pathname":"/data/area-map.svg","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/feed.xml","isIndex":false,"type":"endpoint","pattern":"^\\/feed\\.xml$","segments":[[{"content":"feed.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/feed.xml.ts","pathname":"/feed.xml","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/heating","isIndex":false,"type":"page","pattern":"^\\/heating\\/$","segments":[[{"content":"heating","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/heating.astro","pathname":"/heating","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/llms-full.txt","isIndex":false,"type":"endpoint","pattern":"^\\/llms-full\\.txt$","segments":[[{"content":"llms-full.txt","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/llms-full.txt.ts","pathname":"/llms-full.txt","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/llms.txt","isIndex":false,"type":"endpoint","pattern":"^\\/llms\\.txt$","segments":[[{"content":"llms.txt","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/llms.txt.ts","pathname":"/llms.txt","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.text[data-astro-cid-u6ohjolg]{max-width:46rem;padding:40px var(--pad) 60px}.updated[data-astro-cid-u6ohjolg]{color:var(--mute)}.text[data-astro-cid-u6ohjolg] h2[data-astro-cid-u6ohjolg]{margin:38px 0 10px;font-size:32px}.text[data-astro-cid-u6ohjolg] p[data-astro-cid-u6ohjolg]+p[data-astro-cid-u6ohjolg]{margin-top:12px}.text[data-astro-cid-u6ohjolg] ul[data-astro-cid-u6ohjolg]{gap:10px;padding-left:1.2em;list-style:outside;display:grid}.text[data-astro-cid-u6ohjolg] a[data-astro-cid-u6ohjolg]{font-weight:600}.back[data-astro-cid-u6ohjolg]{margin-top:38px}@media (width>=960px){.text[data-astro-cid-u6ohjolg]{max-width:calc(46rem + var(--pad));padding-top:72px}.text[data-astro-cid-u6ohjolg] h2[data-astro-cid-u6ohjolg]{margin-top:56px;font-size:44px}}\n"}],"routeData":{"route":"/privacy","isIndex":false,"type":"page","pattern":"^\\/privacy\\/$","segments":[[{"content":"privacy","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/privacy.astro","pathname":"/privacy","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":".section{border-top:1px solid var(--color-border);padding:2rem 0}@media (width>=768px){.section{padding:3.25rem 0}}.section-title{margin-bottom:.6rem}.section-note{max-width:40rem;color:var(--color-text-muted);margin:0 0 1.1rem}.prose{max-width:40rem}.prose p{margin:0 0 1rem}.actions{flex-wrap:wrap;gap:.6rem;display:flex}.actions .btn{flex:11rem}@media (width>=560px){.actions .btn{flex:0 auto}}.more-link{margin:1rem 0 0}.more-link a{text-underline-offset:.2em;font-weight:700;text-decoration:underline}.page-head{padding:1.5rem 0 1.25rem}.page-head .breadcrumb{color:var(--color-text-muted);margin:0 0 .75rem;font-size:.9rem}.page-head .breadcrumb a{text-underline-offset:.18em;text-decoration:underline}.page-head .lede{max-width:40rem;color:var(--color-text-muted);margin:.75rem 0 0;font-size:1.05rem}@media (width>=768px){.page-head{padding:2.5rem 0 1.5rem}}.vanlist{border-top:2px solid var(--color-text);margin:0;padding:0;list-style:none}.vanlist li{border-bottom:1px solid var(--color-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;display:grid}.vanlist .row-main{min-height:62px;color:var(--color-text);flex-direction:column;justify-content:center;padding:.5rem 0;text-decoration:none;display:flex}.vanlist .row-name{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;text-decoration:underline;text-decoration-color:var(--color-action);text-underline-offset:5px;width:fit-content;font-size:1.75rem;font-weight:700;line-height:1.05;text-decoration-thickness:3px}.vanlist .row-main:hover .row-name{background:var(--color-tint)}.vanlist .row-note{color:var(--color-text-muted);margin-top:3px;font-size:.9rem}.vanlist .row-more{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;padding:0 0 0 1rem;font-size:.92rem;font-weight:600;text-decoration:underline;display:inline-flex}.quotes{gap:1rem;margin:0;padding:0;list-style:none;display:grid}@media (width>=768px){.quotes.cols{grid-template-columns:1fr 1fr;gap:1.25rem 2rem}}.quote{border-left:4px solid var(--color-action);margin:0;padding:.1rem 0 .1rem 1rem}.quote blockquote{margin:0 0 .4rem;font-size:1.05rem;line-height:1.5}.quote figcaption,.quote cite{color:var(--color-text-muted);font-size:.9rem;font-style:normal}.quote .stars{color:var(--color-star);letter-spacing:2px;margin-right:.4rem}.notice{background:var(--color-tint);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);color:var(--color-text);margin:0;padding:.85rem 1rem}.notice p{margin:0}.notice a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.band{background:var(--color-dark);color:var(--color-ink-on-dark);margin-top:2rem;padding:2.25rem 0}.band h2{color:var(--color-ink-on-dark);margin-bottom:.6rem}.band p{max-width:38rem;margin:0 0 1.1rem}.band a:not(.btn){color:var(--color-ink-on-dark);text-underline-offset:.2em;text-decoration:underline}.band .contact-meta{gap:0;margin:1.25rem 0 0;padding:0;font-size:.95rem;list-style:none;display:grid}.band .contact-meta li{padding:.25rem 0}.band .contact-meta a{align-items:center;min-height:44px;display:inline-flex}.band .contact-meta .lbl{color:#ffffffc7;min-width:4.5rem;display:inline-block}@media (width>=768px){.band{padding:3.25rem 0}}.faq-list{border-top:2px solid var(--color-text);margin:0;padding:0}.faq-list details{border-bottom:1px solid var(--color-border)}.faq-list summary{cursor:pointer;justify-content:space-between;align-items:center;gap:1rem;min-height:56px;padding:.4rem 0;font-size:1.05rem;font-weight:700;list-style:none;display:flex}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:\"+\";font-family:var(--font-display);color:var(--color-action);font-size:1.8rem;line-height:1}.faq-list details[open] summary:after{content:\"−\"}.faq-list .faq-body{max-width:40rem;padding:0 0 1rem}.faq-list .faq-body p{margin:0}.story-link{min-height:44px;color:var(--black);text-underline-offset:.18em;align-items:center;font-size:.92rem;font-weight:700;text-decoration:underline;display:flex}.review-flag[data-astro-cid-zkhec6xw]{padding:.6rem var(--gutter);background:var(--color-tint);text-align:center;margin:0;font-size:.92rem}.review-flag[data-astro-cid-zkhec6xw] a[data-astro-cid-zkhec6xw]{font-weight:700;text-decoration:underline}.meet[data-astro-cid-zkhec6xw]{grid-template-columns:150px minmax(0,1fr);align-items:start;gap:1.1rem 1.25rem;display:grid}.meet-figure[data-astro-cid-zkhec6xw]{margin:0;position:relative}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{display:block}.meet-photo[data-astro-cid-zkhec6xw]{aspect-ratio:4/5;object-fit:cover;border-radius:10px;width:100%;height:auto;box-shadow:0 18px 36px -18px #3131318c}.meet-tag[data-astro-cid-zkhec6xw]{margin-top:.5rem;line-height:1.25;display:grid}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;font-size:1.15rem}.meet-tag[data-astro-cid-zkhec6xw] span[data-astro-cid-zkhec6xw]{color:var(--color-text-muted);font-size:.82rem}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{margin-bottom:.45rem}.meet-lede[data-astro-cid-zkhec6xw]{margin:0 0 .75rem;font-size:1.05rem}.meet-facts[data-astro-cid-zkhec6xw]{gap:.35rem;margin:0 0 1rem;padding:0;font-size:.95rem;list-style:none;display:grid}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]{align-items:baseline;gap:.55rem;display:flex}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]:before{content:\"\";background:var(--color-action);border-radius:50%;flex:none;width:7px;height:7px;transform:translateY(-2px)}.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw]{margin-bottom:.25rem}@media (width<=559px){.meet[data-astro-cid-zkhec6xw]{row-gap:.35rem}.meet-figure[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw]{display:contents}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{grid-area:1/1/span 2}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{grid-area:1/2;align-self:end}.meet-tag[data-astro-cid-zkhec6xw]{grid-area:2/2;align-self:start;margin-top:0}.meet-lede[data-astro-cid-zkhec6xw]{margin-top:.9rem}.meet-lede[data-astro-cid-zkhec6xw],.meet-facts[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .more-link[data-astro-cid-zkhec6xw]{grid-column:1/-1}}@media (width>=768px){.meet[data-astro-cid-zkhec6xw]{grid-template-columns:300px minmax(0,36rem);align-items:center;gap:2.5rem}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-size:1.35rem}}.job[data-astro-cid-zkhec6xw]{align-items:center;gap:1.25rem;display:grid}.job-photo[data-astro-cid-zkhec6xw]{margin:0}.job-photo[data-astro-cid-zkhec6xw] img[data-astro-cid-zkhec6xw]{aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-sm);width:100%;max-width:22rem;height:auto}.job-title[data-astro-cid-zkhec6xw]{margin:.5rem 0 .35rem;font-size:1.2rem}.job-copy[data-astro-cid-zkhec6xw] p[data-astro-cid-zkhec6xw]{max-width:32rem;margin:0 0 1rem}@media (width>=768px){.job[data-astro-cid-zkhec6xw]{grid-template-columns:22rem 1fr;gap:3rem}}.hero-copy[data-astro-cid-am6nlcim]{z-index:2;position:relative}.h1-brand[data-astro-cid-am6nlcim]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hero-copy[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{font-size:var(--hero-h1,clamp(2.7rem, 9.5vw, 4.5rem));letter-spacing:-.005em;text-wrap:balance;margin:0 0 .9rem;line-height:.92}.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{max-width:34rem;color:var(--color-text-muted);margin:0 0 1.25rem;font-size:1.08rem}.hero-copy[data-astro-cid-am6nlcim] .actions[data-astro-cid-am6nlcim]{gap:.65rem}.btn-hero[data-astro-cid-am6nlcim]{min-height:54px;padding-inline:1.6rem;font-size:1.3rem}.hero-alt[data-astro-cid-am6nlcim]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.98rem}.hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;font-weight:700;text-decoration:underline;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim]{border-top:1px solid var(--color-border);color:var(--color-text-muted);flex-wrap:wrap;gap:.35rem 1.1rem;max-width:34rem;margin:.4rem 0 0;padding:.75rem 0 0;font-size:.86rem;font-weight:600;display:flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]{align-items:center;gap:.45rem;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]:before{content:\"\";background:var(--color-action);border-radius:50%;width:6px;height:6px}@media (width>=900px){.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{font-size:1.2rem}}.is-compact[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{line-height:var(--leading-tight);letter-spacing:.005em;text-wrap:wrap;margin-bottom:.75rem}.is-dark[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim],.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim]{color:#ffffffdb}.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .hero-trust[data-astro-cid-am6nlcim]{color:#ffffffc7;border-top-color:#ffffff2e}\n:root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.hc[data-astro-cid-ozb432kq]{--hero-h1:clamp(3.1rem, 13.2vw, 6.4rem);color:var(--color-ink-on-dark);background:radial-gradient(60rem 36rem at 82% 45%,#d32b2c52,#0000 60%),radial-gradient(40rem 30rem at 0 100%,#d32b2c1f,#0000 70%),#141414;padding:1rem 0 2.5rem;position:relative;overflow:hidden}.hc[data-astro-cid-ozb432kq]:before{content:\"\";pointer-events:none;background-image:linear-gradient(#ffffff09 1px,#0000 1px),linear-gradient(90deg,#ffffff09 1px,#0000 1px);background-size:48px 48px;position:absolute;inset:0;mask-image:linear-gradient(#000 30%,#0000)}.hc-grid[data-astro-cid-ozb432kq]{gap:1.1rem;display:grid;position:relative}.visually-hidden[data-astro-cid-ozb432kq]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hc-banner[data-astro-cid-ozb432kq]{background:#ffffff1a;border:1px solid #ffffff29;border-radius:24px;padding:.55rem .55rem .55rem .7rem;position:relative}.hc-banner-call[data-astro-cid-ozb432kq]{min-height:58px;color:var(--color-ink-on-dark);border-radius:18px;grid-template-columns:48px minmax(0,1fr) 52px 52px;align-items:center;gap:.55rem;text-decoration:none;display:grid}.hc-banner-call[data-astro-cid-ozb432kq]:focus-visible,.hc-bkey-decline[data-astro-cid-ozb432kq]:focus-visible{outline-offset:3px;outline:3px solid #fff}.hc-banner-ava[data-astro-cid-ozb432kq]{background:#fff;border-radius:50%;place-items:center;width:48px;height:48px;display:grid;overflow:hidden}.hc-banner-ava[data-astro-cid-ozb432kq] picture[data-astro-cid-ozb432kq]{width:40px}.hc-banner-ava[data-astro-cid-ozb432kq] img[data-astro-cid-ozb432kq]{width:100%;height:auto}.hc-banner-text[data-astro-cid-ozb432kq]{min-width:0;line-height:1.2;display:grid}.hc-banner-text[data-astro-cid-ozb432kq] strong[data-astro-cid-ozb432kq]{font-size:1.05rem}.hc-banner-text[data-astro-cid-ozb432kq] span[data-astro-cid-ozb432kq]{color:#ffffffc7;font-size:.88rem}.hc-bkey[data-astro-cid-ozb432kq]{cursor:pointer;border:0;border-radius:50%;place-items:center;width:52px;height:52px;padding:0;display:grid}.hc-bkey[data-astro-cid-ozb432kq] svg[data-astro-cid-ozb432kq]{fill:#fff;width:30px}.hc-bkey-answer[data-astro-cid-ozb432kq]{background:#1e9e4c}.hc-bkey-decline[data-astro-cid-ozb432kq]{background:#d13438;margin-top:-26px;position:absolute;top:50%;right:calc(1.1rem + 52px)}.hc-device[data-astro-cid-ozb432kq]{place-items:center;margin-top:.75rem;display:grid}.hc-phone[data-astro-cid-ozb432kq]{aspect-ratio:9/18.5;background:linear-gradient(145deg,#3a3a3a,#0c0c0c 40%,#1d1d1d);border-radius:46px;width:min(280px,76vw);padding:10px;position:relative;box-shadow:0 0 0 1px #ffffff1f,0 40px 80px -20px #000c,0 0 120px #d32b2c59}.hc-phone[data-astro-cid-ozb432kq]:before{content:\"\";z-index:3;background:#000;border-radius:16px;width:88px;height:25px;margin-left:-44px;position:absolute;top:19px;left:50%}.hc-screen[data-astro-cid-ozb432kq]{color:#fff;background:linear-gradient(180deg, #0a0a0a8c, #0a0a0ae6), var(--wall) center / cover, #222;border-radius:37px;height:100%;position:relative;overflow:hidden}.hc-ringing[data-astro-cid-ozb432kq],.hc-live[data-astro-cid-ozb432kq]{flex-direction:column;align-items:center;padding:66px 20px 24px;display:flex;position:absolute;inset:0}.hc-ringing[data-astro-cid-ozb432kq]{opacity:0;visibility:hidden}.hc-label[data-astro-cid-ozb432kq]{letter-spacing:.02em;color:#ffffffb8;margin:0;font-size:.82rem}.hc-avatar[data-astro-cid-ozb432kq]{width:108px;height:108px;margin:20px 0 14px;position:relative}.hc-ava[data-astro-cid-ozb432kq]{z-index:1;background:#fff;border-radius:50%;place-items:center;width:100%;height:100%;display:grid;position:relative;overflow:hidden;box-shadow:0 6px 24px #00000073}.hc-ava[data-astro-cid-ozb432kq] picture[data-astro-cid-ozb432kq]{place-items:center;width:86%;display:grid}.hc-ava[data-astro-cid-ozb432kq] img[data-astro-cid-ozb432kq]{width:100%;height:auto}.hc-pulse[data-astro-cid-ozb432kq]{opacity:0;border:2px solid #ffffff80;border-radius:50%;position:absolute;inset:0}.hc-name[data-astro-cid-ozb432kq]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;margin:0;font-size:1.8rem;font-weight:700;line-height:1}.hc-sub[data-astro-cid-ozb432kq]{color:#ffffffb8;text-align:center;margin:.35rem 0 0;font-size:.82rem}.hc-keys[data-astro-cid-ozb432kq]{justify-content:space-between;width:100%;margin-top:auto;padding:0 8px;display:flex}.hc-keywrap[data-astro-cid-ozb432kq]{justify-items:center;gap:.4rem;display:grid}.hc-keylabel[data-astro-cid-ozb432kq]{color:#fffc;font-size:.75rem}.hc-key[data-astro-cid-ozb432kq]{border-radius:50%;place-items:center;width:62px;height:62px;display:grid}.hc-key[data-astro-cid-ozb432kq] svg[data-astro-cid-ozb432kq]{fill:#fff;width:34px}.hc-decline[data-astro-cid-ozb432kq]{background:#e5484d}.hc-answer[data-astro-cid-ozb432kq]{background:#2dbe60}.hc-live[data-astro-cid-ozb432kq]{align-items:stretch;padding-top:58px}.hc-head[data-astro-cid-ozb432kq]{align-items:center;gap:.7rem;padding:0 2px;display:flex}.hc-ava-sm[data-astro-cid-ozb432kq]{flex:none;width:50px;height:50px}.hc-name-sm[data-astro-cid-ozb432kq]{font-size:1.4rem}.hc-on[data-astro-cid-ozb432kq]{color:#9be7b4;align-items:center;gap:.4rem;margin:.2rem 0 0;font-size:.8rem;display:flex}.hc-on[data-astro-cid-ozb432kq] i[data-astro-cid-ozb432kq]{background:#2dbe60;border-radius:50%;width:8px;height:8px;box-shadow:0 0 0 4px #2dbe6040}.hc-wave[data-astro-cid-ozb432kq]{align-items:center;gap:4px;height:34px;margin:12px 4px;display:flex}.hc-wave[data-astro-cid-ozb432kq] span[data-astro-cid-ozb432kq]{background:linear-gradient(#ff6b6b, var(--color-action));height:100%;transform:scaleY(var(--h));transform-origin:50%;opacity:.9;border-radius:3px;flex:1}.hc-texts[data-astro-cid-ozb432kq]{gap:8px;margin:0;padding:0;list-style:none;display:grid}.hc-texts[data-astro-cid-ozb432kq] li[data-astro-cid-ozb432kq]{justify-self:start;max-width:94%}.hc-texts[data-astro-cid-ozb432kq] p[data-astro-cid-ozb432kq]{background:#ffffff24;border:1px solid #ffffff1a;border-radius:16px 16px 16px 6px;margin:0;padding:.5rem .75rem;font-size:.8rem;line-height:1.3}.hc-texts[data-astro-cid-ozb432kq] span[data-astro-cid-ozb432kq]{color:#ffffff9e;margin:.2rem 0 0 .4rem;font-size:.68rem;display:block}.hc-end[data-astro-cid-ozb432kq]{width:54px;height:54px;margin:auto auto 0}.hc-end[data-astro-cid-ozb432kq] svg[data-astro-cid-ozb432kq]{width:30px}.hc[data-astro-cid-ozb432kq].is-armed .hc-ringing[data-astro-cid-ozb432kq]{opacity:1;visibility:visible}.hc[data-astro-cid-ozb432kq].is-armed .hc-live[data-astro-cid-ozb432kq]{opacity:0}@media (width>=700px){.hc-banner[data-astro-cid-ozb432kq]{display:none}.hc-device[data-astro-cid-ozb432kq]{margin:0}.hc-phone[data-astro-cid-ozb432kq]{width:300px;transform:perspective(1400px)rotateY(-14deg)rotateX(4deg)rotate(1.5deg)}.hc-grid[data-astro-cid-ozb432kq]{grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);align-items:center;gap:2rem}.hc[data-astro-cid-ozb432kq]{--hero-h1:clamp(3.2rem, 7.4vw, 6.6rem);padding:3rem 0 3.5rem}}@media (width>=700px) and (width<=899px){.hc-phone[data-astro-cid-ozb432kq]{width:250px}}@media (prefers-reduced-motion:no-preference){.hc-banner[data-astro-cid-ozb432kq]{animation:.55s cubic-bezier(.2,.9,.3,1.2) .1s backwards hc-drop}.hc-banner[data-astro-cid-ozb432kq] .hc-bkey-answer[data-astro-cid-ozb432kq]{animation:.9s ease-in-out .6s 2 hc-throb}.hc[data-astro-cid-ozb432kq].is-playing .hc-ringing[data-astro-cid-ozb432kq]{animation:2.6s linear backwards hc-ringing}.hc[data-astro-cid-ozb432kq].is-playing .hc-pulse[data-astro-cid-ozb432kq]{animation:1.2s ease-out 2 backwards hc-pulse}.hc[data-astro-cid-ozb432kq].is-playing .hc-p2[data-astro-cid-ozb432kq]{animation-delay:.4s}.hc[data-astro-cid-ozb432kq].is-playing .hc-p3[data-astro-cid-ozb432kq]{animation-delay:.8s}.hc[data-astro-cid-ozb432kq].is-playing .hc-answer[data-astro-cid-ozb432kq]{animation:.55s ease-in-out .5s 3 hc-throb,.25s ease-in 2.2s hc-press}.hc[data-astro-cid-ozb432kq].is-playing .hc-live[data-astro-cid-ozb432kq]{animation:.45s ease-out 2.5s backwards hc-in}.hc[data-astro-cid-ozb432kq].is-playing .hc-wave[data-astro-cid-ozb432kq] span[data-astro-cid-ozb432kq]{animation:hc-wave .9s calc(2.6s + var(--i) * 20ms) ease-in-out backwards}.hc[data-astro-cid-ozb432kq].is-playing .hc-texts[data-astro-cid-ozb432kq] li[data-astro-cid-ozb432kq]{animation:hc-text .45s calc(2.85s + var(--n) * .32s) cubic-bezier(.2, .9, .3, 1.1) backwards}}@keyframes hc-drop{0%{opacity:0;transform:translateY(-18px)scale(.97)}}@keyframes hc-throb{50%{transform:scale(1.12)}}@keyframes hc-press{50%{transform:scale(.86)}}@keyframes hc-ringing{0%,92%{opacity:1;visibility:visible}to{opacity:0;visibility:hidden}}@keyframes hc-pulse{0%{opacity:.7;transform:scale(1)}to{opacity:0;transform:scale(1.9)}}@keyframes hc-in{0%{opacity:0;transform:translateY(10px)}}@keyframes hc-wave{0%{transform:scaleY(.15)}35%{transform:scaleY(1)}70%{transform:scaleY(.3)}}@keyframes hc-text{0%{opacity:0;transform:translateY(12px)scale(.96)}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/review/[o1]","isIndex":false,"type":"page","pattern":"^\\/review\\/([^/]+?)\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"o1","dynamic":true,"spread":false}]],"params":["o1"],"component":"src/pages/review/[o1].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":".section{border-top:1px solid var(--color-border);padding:2rem 0}@media (width>=768px){.section{padding:3.25rem 0}}.section-title{margin-bottom:.6rem}.section-note{max-width:40rem;color:var(--color-text-muted);margin:0 0 1.1rem}.prose{max-width:40rem}.prose p{margin:0 0 1rem}.actions{flex-wrap:wrap;gap:.6rem;display:flex}.actions .btn{flex:11rem}@media (width>=560px){.actions .btn{flex:0 auto}}.more-link{margin:1rem 0 0}.more-link a{text-underline-offset:.2em;font-weight:700;text-decoration:underline}.page-head{padding:1.5rem 0 1.25rem}.page-head .breadcrumb{color:var(--color-text-muted);margin:0 0 .75rem;font-size:.9rem}.page-head .breadcrumb a{text-underline-offset:.18em;text-decoration:underline}.page-head .lede{max-width:40rem;color:var(--color-text-muted);margin:.75rem 0 0;font-size:1.05rem}@media (width>=768px){.page-head{padding:2.5rem 0 1.5rem}}.vanlist{border-top:2px solid var(--color-text);margin:0;padding:0;list-style:none}.vanlist li{border-bottom:1px solid var(--color-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;display:grid}.vanlist .row-main{min-height:62px;color:var(--color-text);flex-direction:column;justify-content:center;padding:.5rem 0;text-decoration:none;display:flex}.vanlist .row-name{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;text-decoration:underline;text-decoration-color:var(--color-action);text-underline-offset:5px;width:fit-content;font-size:1.75rem;font-weight:700;line-height:1.05;text-decoration-thickness:3px}.vanlist .row-main:hover .row-name{background:var(--color-tint)}.vanlist .row-note{color:var(--color-text-muted);margin-top:3px;font-size:.9rem}.vanlist .row-more{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;padding:0 0 0 1rem;font-size:.92rem;font-weight:600;text-decoration:underline;display:inline-flex}.quotes{gap:1rem;margin:0;padding:0;list-style:none;display:grid}@media (width>=768px){.quotes.cols{grid-template-columns:1fr 1fr;gap:1.25rem 2rem}}.quote{border-left:4px solid var(--color-action);margin:0;padding:.1rem 0 .1rem 1rem}.quote blockquote{margin:0 0 .4rem;font-size:1.05rem;line-height:1.5}.quote figcaption,.quote cite{color:var(--color-text-muted);font-size:.9rem;font-style:normal}.quote .stars{color:var(--color-star);letter-spacing:2px;margin-right:.4rem}.notice{background:var(--color-tint);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);color:var(--color-text);margin:0;padding:.85rem 1rem}.notice p{margin:0}.notice a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.band{background:var(--color-dark);color:var(--color-ink-on-dark);margin-top:2rem;padding:2.25rem 0}.band h2{color:var(--color-ink-on-dark);margin-bottom:.6rem}.band p{max-width:38rem;margin:0 0 1.1rem}.band a:not(.btn){color:var(--color-ink-on-dark);text-underline-offset:.2em;text-decoration:underline}.band .contact-meta{gap:0;margin:1.25rem 0 0;padding:0;font-size:.95rem;list-style:none;display:grid}.band .contact-meta li{padding:.25rem 0}.band .contact-meta a{align-items:center;min-height:44px;display:inline-flex}.band .contact-meta .lbl{color:#ffffffc7;min-width:4.5rem;display:inline-block}@media (width>=768px){.band{padding:3.25rem 0}}.faq-list{border-top:2px solid var(--color-text);margin:0;padding:0}.faq-list details{border-bottom:1px solid var(--color-border)}.faq-list summary{cursor:pointer;justify-content:space-between;align-items:center;gap:1rem;min-height:56px;padding:.4rem 0;font-size:1.05rem;font-weight:700;list-style:none;display:flex}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:\"+\";font-family:var(--font-display);color:var(--color-action);font-size:1.8rem;line-height:1}.faq-list details[open] summary:after{content:\"−\"}.faq-list .faq-body{max-width:40rem;padding:0 0 1rem}.faq-list .faq-body p{margin:0}.story-link{min-height:44px;color:var(--black);text-underline-offset:.18em;align-items:center;font-size:.92rem;font-weight:700;text-decoration:underline;display:flex}.review-flag[data-astro-cid-zkhec6xw]{padding:.6rem var(--gutter);background:var(--color-tint);text-align:center;margin:0;font-size:.92rem}.review-flag[data-astro-cid-zkhec6xw] a[data-astro-cid-zkhec6xw]{font-weight:700;text-decoration:underline}.meet[data-astro-cid-zkhec6xw]{grid-template-columns:150px minmax(0,1fr);align-items:start;gap:1.1rem 1.25rem;display:grid}.meet-figure[data-astro-cid-zkhec6xw]{margin:0;position:relative}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{display:block}.meet-photo[data-astro-cid-zkhec6xw]{aspect-ratio:4/5;object-fit:cover;border-radius:10px;width:100%;height:auto;box-shadow:0 18px 36px -18px #3131318c}.meet-tag[data-astro-cid-zkhec6xw]{margin-top:.5rem;line-height:1.25;display:grid}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;font-size:1.15rem}.meet-tag[data-astro-cid-zkhec6xw] span[data-astro-cid-zkhec6xw]{color:var(--color-text-muted);font-size:.82rem}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{margin-bottom:.45rem}.meet-lede[data-astro-cid-zkhec6xw]{margin:0 0 .75rem;font-size:1.05rem}.meet-facts[data-astro-cid-zkhec6xw]{gap:.35rem;margin:0 0 1rem;padding:0;font-size:.95rem;list-style:none;display:grid}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]{align-items:baseline;gap:.55rem;display:flex}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]:before{content:\"\";background:var(--color-action);border-radius:50%;flex:none;width:7px;height:7px;transform:translateY(-2px)}.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw]{margin-bottom:.25rem}@media (width<=559px){.meet[data-astro-cid-zkhec6xw]{row-gap:.35rem}.meet-figure[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw]{display:contents}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{grid-area:1/1/span 2}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{grid-area:1/2;align-self:end}.meet-tag[data-astro-cid-zkhec6xw]{grid-area:2/2;align-self:start;margin-top:0}.meet-lede[data-astro-cid-zkhec6xw]{margin-top:.9rem}.meet-lede[data-astro-cid-zkhec6xw],.meet-facts[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .more-link[data-astro-cid-zkhec6xw]{grid-column:1/-1}}@media (width>=768px){.meet[data-astro-cid-zkhec6xw]{grid-template-columns:300px minmax(0,36rem);align-items:center;gap:2.5rem}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-size:1.35rem}}.job[data-astro-cid-zkhec6xw]{align-items:center;gap:1.25rem;display:grid}.job-photo[data-astro-cid-zkhec6xw]{margin:0}.job-photo[data-astro-cid-zkhec6xw] img[data-astro-cid-zkhec6xw]{aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-sm);width:100%;max-width:22rem;height:auto}.job-title[data-astro-cid-zkhec6xw]{margin:.5rem 0 .35rem;font-size:1.2rem}.job-copy[data-astro-cid-zkhec6xw] p[data-astro-cid-zkhec6xw]{max-width:32rem;margin:0 0 1rem}@media (width>=768px){.job[data-astro-cid-zkhec6xw]{grid-template-columns:22rem 1fr;gap:3rem}}.hero-copy[data-astro-cid-am6nlcim]{z-index:2;position:relative}.h1-brand[data-astro-cid-am6nlcim]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hero-copy[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{font-size:var(--hero-h1,clamp(2.7rem, 9.5vw, 4.5rem));letter-spacing:-.005em;text-wrap:balance;margin:0 0 .9rem;line-height:.92}.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{max-width:34rem;color:var(--color-text-muted);margin:0 0 1.25rem;font-size:1.08rem}.hero-copy[data-astro-cid-am6nlcim] .actions[data-astro-cid-am6nlcim]{gap:.65rem}.btn-hero[data-astro-cid-am6nlcim]{min-height:54px;padding-inline:1.6rem;font-size:1.3rem}.hero-alt[data-astro-cid-am6nlcim]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.98rem}.hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;font-weight:700;text-decoration:underline;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim]{border-top:1px solid var(--color-border);color:var(--color-text-muted);flex-wrap:wrap;gap:.35rem 1.1rem;max-width:34rem;margin:.4rem 0 0;padding:.75rem 0 0;font-size:.86rem;font-weight:600;display:flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]{align-items:center;gap:.45rem;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]:before{content:\"\";background:var(--color-action);border-radius:50%;width:6px;height:6px}@media (width>=900px){.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{font-size:1.2rem}}.is-compact[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{line-height:var(--leading-tight);letter-spacing:.005em;text-wrap:wrap;margin-bottom:.75rem}.is-dark[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim],.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim]{color:#ffffffdb}.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .hero-trust[data-astro-cid-am6nlcim]{color:#ffffffc7;border-top-color:#ffffff2e}\n:root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.hb[data-astro-cid-i2ojdst5]{--hero-h1:clamp(3.1rem, 13.4vw, 7rem);--night:#0e131c;background:var(--night);color:var(--color-ink-on-dark);padding:0 0 2.25rem;position:relative;overflow:hidden}.hb-media[data-astro-cid-i2ojdst5]{aspect-ratio:960/900;width:100%;max-height:58vh;position:relative;overflow:hidden}.hb-media[data-astro-cid-i2ojdst5] picture[data-astro-cid-i2ojdst5],.hb-media[data-astro-cid-i2ojdst5] img[data-astro-cid-i2ojdst5]{width:100%;height:100%;display:block}.hb-media[data-astro-cid-i2ojdst5] img[data-astro-cid-i2ojdst5]{object-fit:cover;object-position:50% 40%}.hb-shade[data-astro-cid-i2ojdst5]{background:linear-gradient(180deg, #0e131c00 45%, #0e131cb3 78%, var(--night) 100%);position:absolute;inset:0}.hb-light[data-astro-cid-i2ojdst5]{opacity:0;mix-blend-mode:screen;background:linear-gradient(105deg,#0000 30%,#ffd6aa38 48%,#0000 66%);position:absolute;inset:0}.hb-inner[data-astro-cid-i2ojdst5]{margin-top:-4.5rem;position:relative}.hb-caption[data-astro-cid-i2ojdst5]{padding:0 var(--gutter);max-width:var(--max-width);color:#ffffff9e;margin:1.25rem auto 0;font-size:.85rem;position:relative}@media (width>=700px){.hb[data-astro-cid-i2ojdst5]{--hero-h1:clamp(3.4rem, 7.6vw, 7.4rem);align-items:center;min-height:clamp(560px,100vh - 72px,780px);padding:3.5rem 0;display:grid}.hb-media[data-astro-cid-i2ojdst5]{aspect-ratio:auto;width:auto;max-height:none;position:absolute;inset:0 0 0 max(30%,50% - 40px)}.hb-media[data-astro-cid-i2ojdst5] img[data-astro-cid-i2ojdst5]{object-position:100% 62%}.hb-shade[data-astro-cid-i2ojdst5]{background:linear-gradient(90deg, var(--night) 0%, #0e131cc7 22%, #0e131c1a 48%, #0e131c00 70%), linear-gradient(0deg, #0e131cb3 0%, #0e131c00 30%)}.hb-inner[data-astro-cid-i2ojdst5]{width:100%;margin-top:0}.hb-inner[data-astro-cid-i2ojdst5] .hero-copy{max-width:min(40rem,50vw)}.hb-caption[data-astro-cid-i2ojdst5]{background:#0e131c99;border:1px solid #ffffff24;border-radius:999px;max-width:none;margin:0;padding:.45rem .8rem;position:absolute;bottom:1.2rem;right:1.5rem}}@media (prefers-reduced-motion:no-preference){.hb-media[data-astro-cid-i2ojdst5] img[data-astro-cid-i2ojdst5]{animation:1.8s cubic-bezier(.2,.7,.2,1) backwards hb-settle}.hb-light[data-astro-cid-i2ojdst5]{animation:1.6s ease-in-out .35s backwards hb-sweep}}@keyframes hb-settle{0%{filter:brightness(.7);transform:scale(1.09)}}@keyframes hb-sweep{0%{opacity:1;transform:translate(-60%)}to{opacity:0;transform:translate(60%)}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/review/[o2]","isIndex":false,"type":"page","pattern":"^\\/review\\/([^/]+?)\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"o2","dynamic":true,"spread":false}]],"params":["o2"],"component":"src/pages/review/[o2].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":".section{border-top:1px solid var(--color-border);padding:2rem 0}@media (width>=768px){.section{padding:3.25rem 0}}.section-title{margin-bottom:.6rem}.section-note{max-width:40rem;color:var(--color-text-muted);margin:0 0 1.1rem}.prose{max-width:40rem}.prose p{margin:0 0 1rem}.actions{flex-wrap:wrap;gap:.6rem;display:flex}.actions .btn{flex:11rem}@media (width>=560px){.actions .btn{flex:0 auto}}.more-link{margin:1rem 0 0}.more-link a{text-underline-offset:.2em;font-weight:700;text-decoration:underline}.page-head{padding:1.5rem 0 1.25rem}.page-head .breadcrumb{color:var(--color-text-muted);margin:0 0 .75rem;font-size:.9rem}.page-head .breadcrumb a{text-underline-offset:.18em;text-decoration:underline}.page-head .lede{max-width:40rem;color:var(--color-text-muted);margin:.75rem 0 0;font-size:1.05rem}@media (width>=768px){.page-head{padding:2.5rem 0 1.5rem}}.vanlist{border-top:2px solid var(--color-text);margin:0;padding:0;list-style:none}.vanlist li{border-bottom:1px solid var(--color-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;display:grid}.vanlist .row-main{min-height:62px;color:var(--color-text);flex-direction:column;justify-content:center;padding:.5rem 0;text-decoration:none;display:flex}.vanlist .row-name{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;text-decoration:underline;text-decoration-color:var(--color-action);text-underline-offset:5px;width:fit-content;font-size:1.75rem;font-weight:700;line-height:1.05;text-decoration-thickness:3px}.vanlist .row-main:hover .row-name{background:var(--color-tint)}.vanlist .row-note{color:var(--color-text-muted);margin-top:3px;font-size:.9rem}.vanlist .row-more{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;padding:0 0 0 1rem;font-size:.92rem;font-weight:600;text-decoration:underline;display:inline-flex}.quotes{gap:1rem;margin:0;padding:0;list-style:none;display:grid}@media (width>=768px){.quotes.cols{grid-template-columns:1fr 1fr;gap:1.25rem 2rem}}.quote{border-left:4px solid var(--color-action);margin:0;padding:.1rem 0 .1rem 1rem}.quote blockquote{margin:0 0 .4rem;font-size:1.05rem;line-height:1.5}.quote figcaption,.quote cite{color:var(--color-text-muted);font-size:.9rem;font-style:normal}.quote .stars{color:var(--color-star);letter-spacing:2px;margin-right:.4rem}.notice{background:var(--color-tint);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);color:var(--color-text);margin:0;padding:.85rem 1rem}.notice p{margin:0}.notice a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.band{background:var(--color-dark);color:var(--color-ink-on-dark);margin-top:2rem;padding:2.25rem 0}.band h2{color:var(--color-ink-on-dark);margin-bottom:.6rem}.band p{max-width:38rem;margin:0 0 1.1rem}.band a:not(.btn){color:var(--color-ink-on-dark);text-underline-offset:.2em;text-decoration:underline}.band .contact-meta{gap:0;margin:1.25rem 0 0;padding:0;font-size:.95rem;list-style:none;display:grid}.band .contact-meta li{padding:.25rem 0}.band .contact-meta a{align-items:center;min-height:44px;display:inline-flex}.band .contact-meta .lbl{color:#ffffffc7;min-width:4.5rem;display:inline-block}@media (width>=768px){.band{padding:3.25rem 0}}.faq-list{border-top:2px solid var(--color-text);margin:0;padding:0}.faq-list details{border-bottom:1px solid var(--color-border)}.faq-list summary{cursor:pointer;justify-content:space-between;align-items:center;gap:1rem;min-height:56px;padding:.4rem 0;font-size:1.05rem;font-weight:700;list-style:none;display:flex}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:\"+\";font-family:var(--font-display);color:var(--color-action);font-size:1.8rem;line-height:1}.faq-list details[open] summary:after{content:\"−\"}.faq-list .faq-body{max-width:40rem;padding:0 0 1rem}.faq-list .faq-body p{margin:0}.story-link{min-height:44px;color:var(--black);text-underline-offset:.18em;align-items:center;font-size:.92rem;font-weight:700;text-decoration:underline;display:flex}.review-flag[data-astro-cid-zkhec6xw]{padding:.6rem var(--gutter);background:var(--color-tint);text-align:center;margin:0;font-size:.92rem}.review-flag[data-astro-cid-zkhec6xw] a[data-astro-cid-zkhec6xw]{font-weight:700;text-decoration:underline}.meet[data-astro-cid-zkhec6xw]{grid-template-columns:150px minmax(0,1fr);align-items:start;gap:1.1rem 1.25rem;display:grid}.meet-figure[data-astro-cid-zkhec6xw]{margin:0;position:relative}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{display:block}.meet-photo[data-astro-cid-zkhec6xw]{aspect-ratio:4/5;object-fit:cover;border-radius:10px;width:100%;height:auto;box-shadow:0 18px 36px -18px #3131318c}.meet-tag[data-astro-cid-zkhec6xw]{margin-top:.5rem;line-height:1.25;display:grid}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;font-size:1.15rem}.meet-tag[data-astro-cid-zkhec6xw] span[data-astro-cid-zkhec6xw]{color:var(--color-text-muted);font-size:.82rem}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{margin-bottom:.45rem}.meet-lede[data-astro-cid-zkhec6xw]{margin:0 0 .75rem;font-size:1.05rem}.meet-facts[data-astro-cid-zkhec6xw]{gap:.35rem;margin:0 0 1rem;padding:0;font-size:.95rem;list-style:none;display:grid}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]{align-items:baseline;gap:.55rem;display:flex}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]:before{content:\"\";background:var(--color-action);border-radius:50%;flex:none;width:7px;height:7px;transform:translateY(-2px)}.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw]{margin-bottom:.25rem}@media (width<=559px){.meet[data-astro-cid-zkhec6xw]{row-gap:.35rem}.meet-figure[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw]{display:contents}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{grid-area:1/1/span 2}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{grid-area:1/2;align-self:end}.meet-tag[data-astro-cid-zkhec6xw]{grid-area:2/2;align-self:start;margin-top:0}.meet-lede[data-astro-cid-zkhec6xw]{margin-top:.9rem}.meet-lede[data-astro-cid-zkhec6xw],.meet-facts[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .more-link[data-astro-cid-zkhec6xw]{grid-column:1/-1}}@media (width>=768px){.meet[data-astro-cid-zkhec6xw]{grid-template-columns:300px minmax(0,36rem);align-items:center;gap:2.5rem}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-size:1.35rem}}.job[data-astro-cid-zkhec6xw]{align-items:center;gap:1.25rem;display:grid}.job-photo[data-astro-cid-zkhec6xw]{margin:0}.job-photo[data-astro-cid-zkhec6xw] img[data-astro-cid-zkhec6xw]{aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-sm);width:100%;max-width:22rem;height:auto}.job-title[data-astro-cid-zkhec6xw]{margin:.5rem 0 .35rem;font-size:1.2rem}.job-copy[data-astro-cid-zkhec6xw] p[data-astro-cid-zkhec6xw]{max-width:32rem;margin:0 0 1rem}@media (width>=768px){.job[data-astro-cid-zkhec6xw]{grid-template-columns:22rem 1fr;gap:3rem}}.hero-copy[data-astro-cid-am6nlcim]{z-index:2;position:relative}.h1-brand[data-astro-cid-am6nlcim]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hero-copy[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{font-size:var(--hero-h1,clamp(2.7rem, 9.5vw, 4.5rem));letter-spacing:-.005em;text-wrap:balance;margin:0 0 .9rem;line-height:.92}.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{max-width:34rem;color:var(--color-text-muted);margin:0 0 1.25rem;font-size:1.08rem}.hero-copy[data-astro-cid-am6nlcim] .actions[data-astro-cid-am6nlcim]{gap:.65rem}.btn-hero[data-astro-cid-am6nlcim]{min-height:54px;padding-inline:1.6rem;font-size:1.3rem}.hero-alt[data-astro-cid-am6nlcim]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.98rem}.hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;font-weight:700;text-decoration:underline;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim]{border-top:1px solid var(--color-border);color:var(--color-text-muted);flex-wrap:wrap;gap:.35rem 1.1rem;max-width:34rem;margin:.4rem 0 0;padding:.75rem 0 0;font-size:.86rem;font-weight:600;display:flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]{align-items:center;gap:.45rem;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]:before{content:\"\";background:var(--color-action);border-radius:50%;width:6px;height:6px}@media (width>=900px){.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{font-size:1.2rem}}.is-compact[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{line-height:var(--leading-tight);letter-spacing:.005em;text-wrap:wrap;margin-bottom:.75rem}.is-dark[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim],.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim]{color:#ffffffdb}.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .hero-trust[data-astro-cid-am6nlcim]{color:#ffffffc7;border-top-color:#ffffff2e}\n:root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\npicture[data-astro-cid-u7i43xdw]{display:block}img[data-astro-cid-u7i43xdw]{aspect-ratio:720/710;width:100%;height:auto;display:block}\n.hm[data-astro-cid-uwcxcuom]{--hero-h1:clamp(3.1rem, 13.2vw, 6.6rem);color:var(--color-ink-on-dark);background:linear-gradient(#ffffff0d 1px,#0000 1px) 0 0/96px 96px,linear-gradient(90deg,#ffffff0d 1px,#0000 1px) 0 0/96px 96px,linear-gradient(#ffffff06 1px,#0000 1px) 0 0/24px 24px,linear-gradient(90deg,#ffffff06 1px,#0000 1px) 0 0/24px 24px,radial-gradient(50rem 30rem at 80% 30%,#d32b2c2e,#0000 70%),#1b1b1b;padding:1.5rem 0 2.5rem;position:relative;overflow:hidden}.hm-grid[data-astro-cid-uwcxcuom]{gap:1.75rem;display:grid}.hm-sheet[data-astro-cid-uwcxcuom]{background:#00000059;border:1px solid #ffffff38;justify-self:center;width:100%;max-width:30rem;margin:0;padding:10px;box-shadow:0 30px 70px -30px #000c}.hm-photo[data-astro-cid-uwcxcuom]{aspect-ratio:4/5;background:#111;position:relative;overflow:hidden}.hm-photo[data-astro-cid-uwcxcuom] picture,.hm-photo[data-astro-cid-uwcxcuom] img{object-fit:cover;width:100%;height:100%;display:block}.hm-photo[data-astro-cid-uwcxcuom] img{filter:saturate(1.05)contrast(1.04)}.hm-marks[data-astro-cid-uwcxcuom]{width:100%;height:100%;position:absolute;inset:0}.hm-ring[data-astro-cid-uwcxcuom]{fill:#d32b2c2e;stroke:#fff;stroke-width:2.5px;transform-box:fill-box;transform-origin:50%}.hm-dot[data-astro-cid-uwcxcuom]{fill:var(--color-action);stroke:#fff;stroke-width:1.5px}.hm-lead[data-astro-cid-uwcxcuom]{fill:none;stroke:#fff;stroke-width:2px;stroke-dasharray:100;stroke-dashoffset:0}.hm-chip[data-astro-cid-uwcxcuom] rect[data-astro-cid-uwcxcuom]{fill:#141414;stroke:#ffffff8c;stroke-width:1px}.hm-chip[data-astro-cid-uwcxcuom] text[data-astro-cid-uwcxcuom]{fill:#fff;font-family:var(--font-display);text-transform:uppercase;letter-spacing:.06em;font-size:16px;font-weight:700}.hm-ticks[data-astro-cid-uwcxcuom] path[data-astro-cid-uwcxcuom]{fill:none;stroke:#ffffffd9;stroke-width:2px}.hm-scan[data-astro-cid-uwcxcuom]{opacity:0;pointer-events:none;position:absolute;inset:0}.hm-scan[data-astro-cid-uwcxcuom]:before{content:\"\";background:var(--color-action);height:3px;position:absolute;top:0;left:0;right:0;box-shadow:0 0 18px 4px #d32b2cb3}.hm-title[data-astro-cid-uwcxcuom]{border:1px solid #ffffff38;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:.75rem;margin-top:10px;padding:.55rem .6rem;display:grid}.hm-logo[data-astro-cid-uwcxcuom]{background:#fff;border-radius:4px;place-items:center;width:56px;height:56px;padding:3px;display:grid}.hm-logo[data-astro-cid-uwcxcuom] picture{width:100%}.hm-title-text[data-astro-cid-uwcxcuom]{min-width:0;line-height:1.25;display:grid}.hm-title-text[data-astro-cid-uwcxcuom] strong[data-astro-cid-uwcxcuom]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.02em;font-size:1.15rem}.hm-title-text[data-astro-cid-uwcxcuom] span[data-astro-cid-uwcxcuom]{color:#ffffffb8;font-size:.84rem}.hm-sheetno[data-astro-cid-uwcxcuom]{text-align:center;font-family:var(--font-display);text-transform:uppercase;letter-spacing:.1em;color:#fff9;border-left:1px solid #ffffff38;padding-left:.75rem;font-size:.75rem;display:grid}.hm-sheetno[data-astro-cid-uwcxcuom] b[data-astro-cid-uwcxcuom]{color:#fff;letter-spacing:.02em;font-size:1.6rem;line-height:1}@media (width>=900px){.hm[data-astro-cid-uwcxcuom]{--hero-h1:clamp(3.4rem, 6.6vw, 6.6rem);padding:3.5rem 0}.hm-grid[data-astro-cid-uwcxcuom]{grid-template-columns:minmax(0,1fr) minmax(0,28rem);align-items:center;gap:3.5rem}.hm-sheet[data-astro-cid-uwcxcuom]{transform:rotate(1.2deg)}}@media (prefers-reduced-motion:no-preference){.hm-scan[data-astro-cid-uwcxcuom]{animation:1.1s cubic-bezier(.45,0,.55,1) .15s backwards hm-scan}.hm-ring[data-astro-cid-uwcxcuom]{animation:hm-pop .45s calc(.9s + var(--i) * .3s) cubic-bezier(.2, 1.4, .4, 1) backwards}.hm-dot[data-astro-cid-uwcxcuom]{animation:hm-fade .2s calc(.9s + var(--i) * .3s) backwards}.hm-lead[data-astro-cid-uwcxcuom]{animation:hm-draw .4s calc(1.05s + var(--i) * .3s) ease-out backwards}.hm-chip[data-astro-cid-uwcxcuom]{animation:hm-fade .3s calc(1.3s + var(--i) * .3s) ease-out backwards}}@keyframes hm-scan{0%{opacity:1;transform:translateY(0)}90%{opacity:1}to{opacity:0;transform:translateY(calc(100% - 3px))}}@keyframes hm-pop{0%{transform:scale(0)}}@keyframes hm-fade{0%{opacity:0}}@keyframes hm-draw{0%{stroke-dashoffset:100px}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/review/[o3]","isIndex":false,"type":"page","pattern":"^\\/review\\/([^/]+?)\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"o3","dynamic":true,"spread":false}]],"params":["o3"],"component":"src/pages/review/[o3].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":".section{border-top:1px solid var(--color-border);padding:2rem 0}@media (width>=768px){.section{padding:3.25rem 0}}.section-title{margin-bottom:.6rem}.section-note{max-width:40rem;color:var(--color-text-muted);margin:0 0 1.1rem}.prose{max-width:40rem}.prose p{margin:0 0 1rem}.actions{flex-wrap:wrap;gap:.6rem;display:flex}.actions .btn{flex:11rem}@media (width>=560px){.actions .btn{flex:0 auto}}.more-link{margin:1rem 0 0}.more-link a{text-underline-offset:.2em;font-weight:700;text-decoration:underline}.page-head{padding:1.5rem 0 1.25rem}.page-head .breadcrumb{color:var(--color-text-muted);margin:0 0 .75rem;font-size:.9rem}.page-head .breadcrumb a{text-underline-offset:.18em;text-decoration:underline}.page-head .lede{max-width:40rem;color:var(--color-text-muted);margin:.75rem 0 0;font-size:1.05rem}@media (width>=768px){.page-head{padding:2.5rem 0 1.5rem}}.vanlist{border-top:2px solid var(--color-text);margin:0;padding:0;list-style:none}.vanlist li{border-bottom:1px solid var(--color-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;display:grid}.vanlist .row-main{min-height:62px;color:var(--color-text);flex-direction:column;justify-content:center;padding:.5rem 0;text-decoration:none;display:flex}.vanlist .row-name{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;text-decoration:underline;text-decoration-color:var(--color-action);text-underline-offset:5px;width:fit-content;font-size:1.75rem;font-weight:700;line-height:1.05;text-decoration-thickness:3px}.vanlist .row-main:hover .row-name{background:var(--color-tint)}.vanlist .row-note{color:var(--color-text-muted);margin-top:3px;font-size:.9rem}.vanlist .row-more{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;padding:0 0 0 1rem;font-size:.92rem;font-weight:600;text-decoration:underline;display:inline-flex}.quotes{gap:1rem;margin:0;padding:0;list-style:none;display:grid}@media (width>=768px){.quotes.cols{grid-template-columns:1fr 1fr;gap:1.25rem 2rem}}.quote{border-left:4px solid var(--color-action);margin:0;padding:.1rem 0 .1rem 1rem}.quote blockquote{margin:0 0 .4rem;font-size:1.05rem;line-height:1.5}.quote figcaption,.quote cite{color:var(--color-text-muted);font-size:.9rem;font-style:normal}.quote .stars{color:var(--color-star);letter-spacing:2px;margin-right:.4rem}.notice{background:var(--color-tint);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);color:var(--color-text);margin:0;padding:.85rem 1rem}.notice p{margin:0}.notice a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.band{background:var(--color-dark);color:var(--color-ink-on-dark);margin-top:2rem;padding:2.25rem 0}.band h2{color:var(--color-ink-on-dark);margin-bottom:.6rem}.band p{max-width:38rem;margin:0 0 1.1rem}.band a:not(.btn){color:var(--color-ink-on-dark);text-underline-offset:.2em;text-decoration:underline}.band .contact-meta{gap:0;margin:1.25rem 0 0;padding:0;font-size:.95rem;list-style:none;display:grid}.band .contact-meta li{padding:.25rem 0}.band .contact-meta a{align-items:center;min-height:44px;display:inline-flex}.band .contact-meta .lbl{color:#ffffffc7;min-width:4.5rem;display:inline-block}@media (width>=768px){.band{padding:3.25rem 0}}.faq-list{border-top:2px solid var(--color-text);margin:0;padding:0}.faq-list details{border-bottom:1px solid var(--color-border)}.faq-list summary{cursor:pointer;justify-content:space-between;align-items:center;gap:1rem;min-height:56px;padding:.4rem 0;font-size:1.05rem;font-weight:700;list-style:none;display:flex}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:\"+\";font-family:var(--font-display);color:var(--color-action);font-size:1.8rem;line-height:1}.faq-list details[open] summary:after{content:\"−\"}.faq-list .faq-body{max-width:40rem;padding:0 0 1rem}.faq-list .faq-body p{margin:0}.story-link{min-height:44px;color:var(--black);text-underline-offset:.18em;align-items:center;font-size:.92rem;font-weight:700;text-decoration:underline;display:flex}.review-flag[data-astro-cid-zkhec6xw]{padding:.6rem var(--gutter);background:var(--color-tint);text-align:center;margin:0;font-size:.92rem}.review-flag[data-astro-cid-zkhec6xw] a[data-astro-cid-zkhec6xw]{font-weight:700;text-decoration:underline}.meet[data-astro-cid-zkhec6xw]{grid-template-columns:150px minmax(0,1fr);align-items:start;gap:1.1rem 1.25rem;display:grid}.meet-figure[data-astro-cid-zkhec6xw]{margin:0;position:relative}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{display:block}.meet-photo[data-astro-cid-zkhec6xw]{aspect-ratio:4/5;object-fit:cover;border-radius:10px;width:100%;height:auto;box-shadow:0 18px 36px -18px #3131318c}.meet-tag[data-astro-cid-zkhec6xw]{margin-top:.5rem;line-height:1.25;display:grid}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;font-size:1.15rem}.meet-tag[data-astro-cid-zkhec6xw] span[data-astro-cid-zkhec6xw]{color:var(--color-text-muted);font-size:.82rem}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{margin-bottom:.45rem}.meet-lede[data-astro-cid-zkhec6xw]{margin:0 0 .75rem;font-size:1.05rem}.meet-facts[data-astro-cid-zkhec6xw]{gap:.35rem;margin:0 0 1rem;padding:0;font-size:.95rem;list-style:none;display:grid}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]{align-items:baseline;gap:.55rem;display:flex}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]:before{content:\"\";background:var(--color-action);border-radius:50%;flex:none;width:7px;height:7px;transform:translateY(-2px)}.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw]{margin-bottom:.25rem}@media (width<=559px){.meet[data-astro-cid-zkhec6xw]{row-gap:.35rem}.meet-figure[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw]{display:contents}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{grid-area:1/1/span 2}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{grid-area:1/2;align-self:end}.meet-tag[data-astro-cid-zkhec6xw]{grid-area:2/2;align-self:start;margin-top:0}.meet-lede[data-astro-cid-zkhec6xw]{margin-top:.9rem}.meet-lede[data-astro-cid-zkhec6xw],.meet-facts[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .more-link[data-astro-cid-zkhec6xw]{grid-column:1/-1}}@media (width>=768px){.meet[data-astro-cid-zkhec6xw]{grid-template-columns:300px minmax(0,36rem);align-items:center;gap:2.5rem}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-size:1.35rem}}.job[data-astro-cid-zkhec6xw]{align-items:center;gap:1.25rem;display:grid}.job-photo[data-astro-cid-zkhec6xw]{margin:0}.job-photo[data-astro-cid-zkhec6xw] img[data-astro-cid-zkhec6xw]{aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-sm);width:100%;max-width:22rem;height:auto}.job-title[data-astro-cid-zkhec6xw]{margin:.5rem 0 .35rem;font-size:1.2rem}.job-copy[data-astro-cid-zkhec6xw] p[data-astro-cid-zkhec6xw]{max-width:32rem;margin:0 0 1rem}@media (width>=768px){.job[data-astro-cid-zkhec6xw]{grid-template-columns:22rem 1fr;gap:3rem}}.hero-copy[data-astro-cid-am6nlcim]{z-index:2;position:relative}.h1-brand[data-astro-cid-am6nlcim]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hero-copy[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{font-size:var(--hero-h1,clamp(2.7rem, 9.5vw, 4.5rem));letter-spacing:-.005em;text-wrap:balance;margin:0 0 .9rem;line-height:.92}.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{max-width:34rem;color:var(--color-text-muted);margin:0 0 1.25rem;font-size:1.08rem}.hero-copy[data-astro-cid-am6nlcim] .actions[data-astro-cid-am6nlcim]{gap:.65rem}.btn-hero[data-astro-cid-am6nlcim]{min-height:54px;padding-inline:1.6rem;font-size:1.3rem}.hero-alt[data-astro-cid-am6nlcim]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.98rem}.hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;font-weight:700;text-decoration:underline;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim]{border-top:1px solid var(--color-border);color:var(--color-text-muted);flex-wrap:wrap;gap:.35rem 1.1rem;max-width:34rem;margin:.4rem 0 0;padding:.75rem 0 0;font-size:.86rem;font-weight:600;display:flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]{align-items:center;gap:.45rem;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]:before{content:\"\";background:var(--color-action);border-radius:50%;width:6px;height:6px}@media (width>=900px){.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{font-size:1.2rem}}.is-compact[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{line-height:var(--leading-tight);letter-spacing:.005em;text-wrap:wrap;margin-bottom:.75rem}.is-dark[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim],.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim]{color:#ffffffdb}.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .hero-trust[data-astro-cid-am6nlcim]{color:#ffffffc7;border-top-color:#ffffff2e}\n:root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\npicture[data-astro-cid-u7i43xdw]{display:block}img[data-astro-cid-u7i43xdw]{aspect-ratio:720/710;width:100%;height:auto;display:block}\n@property --pos{syntax:\"<percentage>\";inherits:true;initial-value:50%}.hr[data-astro-cid-ojnt4wvj]{--hero-h1:clamp(3.1rem, 13.2vw, 6.8rem);background:radial-gradient(46rem 30rem at 85% 40%, #d32b2c1a, transparent 70%), var(--color-bg);padding:1.5rem 0 2.5rem;position:relative;overflow:hidden}.hr-grid[data-astro-cid-ojnt4wvj]{gap:1.75rem;display:grid}.hr-figure[data-astro-cid-ojnt4wvj]{justify-self:center;width:100%;max-width:30rem;margin:0}.hr-frame[data-astro-cid-ojnt4wvj]{--pos:50%;aspect-ratio:4/5;user-select:none;background:#222;border-radius:10px;position:relative;overflow:hidden;box-shadow:0 34px 60px -30px #3131318c,0 0 0 1px #3131311f}.hr-frame[data-astro-cid-ojnt4wvj] picture,.hr-frame[data-astro-cid-ojnt4wvj] img{object-fit:cover;width:100%;height:100%;display:block}.hr-before[data-astro-cid-ojnt4wvj]{clip-path:inset(0 calc(100% - var(--pos)) 0 0);position:absolute;inset:0}.hr-track[data-astro-cid-ojnt4wvj]{transform:translateX(var(--pos));pointer-events:none;position:absolute;inset:0}.hr-line[data-astro-cid-ojnt4wvj]{pointer-events:none;background:#fff;width:4px;margin-left:-2px;position:absolute;top:0;bottom:0;left:0;box-shadow:0 0 0 1px #00000026,0 0 24px #00000059}.hr-grip[data-astro-cid-ojnt4wvj]{background:var(--color-action);border:3px solid #fff;border-radius:50%;place-items:center;width:52px;height:52px;margin:-26px 0 0 -26px;display:grid;position:absolute;top:50%;left:50%;box-shadow:0 8px 20px #00000059}.hr-grip[data-astro-cid-ojnt4wvj] svg[data-astro-cid-ojnt4wvj]{fill:none;stroke:#fff;stroke-width:2.6px;stroke-linecap:round;stroke-linejoin:round;width:26px}.hr-tag[data-astro-cid-ojnt4wvj]{font-family:var(--font-display);letter-spacing:.06em;text-transform:uppercase;color:#fff;pointer-events:none;background:#141414c7;border-radius:4px;padding:.3rem .65rem;font-size:1rem;font-weight:700;position:absolute;top:14px}.hr-tag-l[data-astro-cid-ojnt4wvj]{left:14px}.hr-tag-r[data-astro-cid-ojnt4wvj]{color:var(--color-text);background:#fff;right:14px}.hr-badge[data-astro-cid-ojnt4wvj]{color:var(--color-text);pointer-events:none;background:#fff;border-radius:999px;align-items:center;gap:.45rem;padding:4px 10px 4px 4px;font-size:.82rem;font-weight:700;display:flex;position:absolute;bottom:12px;left:12px;box-shadow:0 6px 16px #00000040}.hr-badge[data-astro-cid-ojnt4wvj] picture{width:40px}.hr-range[data-astro-cid-ojnt4wvj]{opacity:0;cursor:ew-resize;touch-action:pan-y;width:100%;height:100%;margin:0;display:none;position:absolute;inset:0}.hr-frame[data-astro-cid-ojnt4wvj].is-live .hr-range[data-astro-cid-ojnt4wvj]{display:block}.hr-frame[data-astro-cid-ojnt4wvj]:has(.hr-range:focus-visible){outline:3px solid var(--color-focus);outline-offset:3px}.hr-figure[data-astro-cid-ojnt4wvj] figcaption[data-astro-cid-ojnt4wvj]{color:var(--color-text-muted);margin-top:.7rem;font-size:.9rem}@media (width>=900px){.hr[data-astro-cid-ojnt4wvj]{--hero-h1:clamp(3.4rem, 6.8vw, 6.8rem);padding:3.5rem 0}.hr-grid[data-astro-cid-ojnt4wvj]{grid-template-columns:minmax(0,1fr) minmax(0,29rem);align-items:center;gap:3.5rem}}@media (prefers-reduced-motion:no-preference){.hr-frame[data-astro-cid-ojnt4wvj]:not(.is-touched){animation:1.9s cubic-bezier(.6,0,.3,1) .5s backwards hr-sweep}.hr-grip[data-astro-cid-ojnt4wvj]{animation:.5s ease-in-out 2.45s hr-nudge}}@keyframes hr-sweep{0%{--pos:94%}55%{--pos:16%}to{--pos:50%}}@keyframes hr-nudge{50%{transform:scale(1.12)}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/review/[o4]","isIndex":false,"type":"page","pattern":"^\\/review\\/([^/]+?)\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"o4","dynamic":true,"spread":false}]],"params":["o4"],"component":"src/pages/review/[o4].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":".section{border-top:1px solid var(--color-border);padding:2rem 0}@media (width>=768px){.section{padding:3.25rem 0}}.section-title{margin-bottom:.6rem}.section-note{max-width:40rem;color:var(--color-text-muted);margin:0 0 1.1rem}.prose{max-width:40rem}.prose p{margin:0 0 1rem}.actions{flex-wrap:wrap;gap:.6rem;display:flex}.actions .btn{flex:11rem}@media (width>=560px){.actions .btn{flex:0 auto}}.more-link{margin:1rem 0 0}.more-link a{text-underline-offset:.2em;font-weight:700;text-decoration:underline}.page-head{padding:1.5rem 0 1.25rem}.page-head .breadcrumb{color:var(--color-text-muted);margin:0 0 .75rem;font-size:.9rem}.page-head .breadcrumb a{text-underline-offset:.18em;text-decoration:underline}.page-head .lede{max-width:40rem;color:var(--color-text-muted);margin:.75rem 0 0;font-size:1.05rem}@media (width>=768px){.page-head{padding:2.5rem 0 1.5rem}}.vanlist{border-top:2px solid var(--color-text);margin:0;padding:0;list-style:none}.vanlist li{border-bottom:1px solid var(--color-border);grid-template-columns:minmax(0,1fr) auto;align-items:center;display:grid}.vanlist .row-main{min-height:62px;color:var(--color-text);flex-direction:column;justify-content:center;padding:.5rem 0;text-decoration:none;display:flex}.vanlist .row-name{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;text-decoration:underline;text-decoration-color:var(--color-action);text-underline-offset:5px;width:fit-content;font-size:1.75rem;font-weight:700;line-height:1.05;text-decoration-thickness:3px}.vanlist .row-main:hover .row-name{background:var(--color-tint)}.vanlist .row-note{color:var(--color-text-muted);margin-top:3px;font-size:.9rem}.vanlist .row-more{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;padding:0 0 0 1rem;font-size:.92rem;font-weight:600;text-decoration:underline;display:inline-flex}.quotes{gap:1rem;margin:0;padding:0;list-style:none;display:grid}@media (width>=768px){.quotes.cols{grid-template-columns:1fr 1fr;gap:1.25rem 2rem}}.quote{border-left:4px solid var(--color-action);margin:0;padding:.1rem 0 .1rem 1rem}.quote blockquote{margin:0 0 .4rem;font-size:1.05rem;line-height:1.5}.quote figcaption,.quote cite{color:var(--color-text-muted);font-size:.9rem;font-style:normal}.quote .stars{color:var(--color-star);letter-spacing:2px;margin-right:.4rem}.notice{background:var(--color-tint);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);color:var(--color-text);margin:0;padding:.85rem 1rem}.notice p{margin:0}.notice a{text-underline-offset:.18em;font-weight:700;text-decoration:underline}.band{background:var(--color-dark);color:var(--color-ink-on-dark);margin-top:2rem;padding:2.25rem 0}.band h2{color:var(--color-ink-on-dark);margin-bottom:.6rem}.band p{max-width:38rem;margin:0 0 1.1rem}.band a:not(.btn){color:var(--color-ink-on-dark);text-underline-offset:.2em;text-decoration:underline}.band .contact-meta{gap:0;margin:1.25rem 0 0;padding:0;font-size:.95rem;list-style:none;display:grid}.band .contact-meta li{padding:.25rem 0}.band .contact-meta a{align-items:center;min-height:44px;display:inline-flex}.band .contact-meta .lbl{color:#ffffffc7;min-width:4.5rem;display:inline-block}@media (width>=768px){.band{padding:3.25rem 0}}.faq-list{border-top:2px solid var(--color-text);margin:0;padding:0}.faq-list details{border-bottom:1px solid var(--color-border)}.faq-list summary{cursor:pointer;justify-content:space-between;align-items:center;gap:1rem;min-height:56px;padding:.4rem 0;font-size:1.05rem;font-weight:700;list-style:none;display:flex}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:\"+\";font-family:var(--font-display);color:var(--color-action);font-size:1.8rem;line-height:1}.faq-list details[open] summary:after{content:\"−\"}.faq-list .faq-body{max-width:40rem;padding:0 0 1rem}.faq-list .faq-body p{margin:0}.story-link{min-height:44px;color:var(--black);text-underline-offset:.18em;align-items:center;font-size:.92rem;font-weight:700;text-decoration:underline;display:flex}.review-flag[data-astro-cid-zkhec6xw]{padding:.6rem var(--gutter);background:var(--color-tint);text-align:center;margin:0;font-size:.92rem}.review-flag[data-astro-cid-zkhec6xw] a[data-astro-cid-zkhec6xw]{font-weight:700;text-decoration:underline}.meet[data-astro-cid-zkhec6xw]{grid-template-columns:150px minmax(0,1fr);align-items:start;gap:1.1rem 1.25rem;display:grid}.meet-figure[data-astro-cid-zkhec6xw]{margin:0;position:relative}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{display:block}.meet-photo[data-astro-cid-zkhec6xw]{aspect-ratio:4/5;object-fit:cover;border-radius:10px;width:100%;height:auto;box-shadow:0 18px 36px -18px #3131318c}.meet-tag[data-astro-cid-zkhec6xw]{margin-top:.5rem;line-height:1.25;display:grid}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em;font-size:1.15rem}.meet-tag[data-astro-cid-zkhec6xw] span[data-astro-cid-zkhec6xw]{color:var(--color-text-muted);font-size:.82rem}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{margin-bottom:.45rem}.meet-lede[data-astro-cid-zkhec6xw]{margin:0 0 .75rem;font-size:1.05rem}.meet-facts[data-astro-cid-zkhec6xw]{gap:.35rem;margin:0 0 1rem;padding:0;font-size:.95rem;list-style:none;display:grid}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]{align-items:baseline;gap:.55rem;display:flex}.meet-facts[data-astro-cid-zkhec6xw] li[data-astro-cid-zkhec6xw]:before{content:\"\";background:var(--color-action);border-radius:50%;flex:none;width:7px;height:7px;transform:translateY(-2px)}.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw]{margin-bottom:.25rem}@media (width<=559px){.meet[data-astro-cid-zkhec6xw]{row-gap:.35rem}.meet-figure[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw]{display:contents}.meet-figure[data-astro-cid-zkhec6xw] picture[data-astro-cid-zkhec6xw]{grid-area:1/1/span 2}.meet-copy[data-astro-cid-zkhec6xw] .section-title[data-astro-cid-zkhec6xw]{grid-area:1/2;align-self:end}.meet-tag[data-astro-cid-zkhec6xw]{grid-area:2/2;align-self:start;margin-top:0}.meet-lede[data-astro-cid-zkhec6xw]{margin-top:.9rem}.meet-lede[data-astro-cid-zkhec6xw],.meet-facts[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .actions[data-astro-cid-zkhec6xw],.meet-copy[data-astro-cid-zkhec6xw] .more-link[data-astro-cid-zkhec6xw]{grid-column:1/-1}}@media (width>=768px){.meet[data-astro-cid-zkhec6xw]{grid-template-columns:300px minmax(0,36rem);align-items:center;gap:2.5rem}.meet-tag[data-astro-cid-zkhec6xw] strong[data-astro-cid-zkhec6xw]{font-size:1.35rem}}.job[data-astro-cid-zkhec6xw]{align-items:center;gap:1.25rem;display:grid}.job-photo[data-astro-cid-zkhec6xw]{margin:0}.job-photo[data-astro-cid-zkhec6xw] img[data-astro-cid-zkhec6xw]{aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-sm);width:100%;max-width:22rem;height:auto}.job-title[data-astro-cid-zkhec6xw]{margin:.5rem 0 .35rem;font-size:1.2rem}.job-copy[data-astro-cid-zkhec6xw] p[data-astro-cid-zkhec6xw]{max-width:32rem;margin:0 0 1rem}@media (width>=768px){.job[data-astro-cid-zkhec6xw]{grid-template-columns:22rem 1fr;gap:3rem}}.hero-copy[data-astro-cid-am6nlcim]{z-index:2;position:relative}.h1-brand[data-astro-cid-am6nlcim]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.hero-copy[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{font-size:var(--hero-h1,clamp(2.7rem, 9.5vw, 4.5rem));letter-spacing:-.005em;text-wrap:balance;margin:0 0 .9rem;line-height:.92}.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{max-width:34rem;color:var(--color-text-muted);margin:0 0 1.25rem;font-size:1.08rem}.hero-copy[data-astro-cid-am6nlcim] .actions[data-astro-cid-am6nlcim]{gap:.65rem}.btn-hero[data-astro-cid-am6nlcim]{min-height:54px;padding-inline:1.6rem;font-size:1.3rem}.hero-alt[data-astro-cid-am6nlcim]{color:var(--color-text-muted);margin:.8rem 0 0;font-size:.98rem}.hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{min-height:44px;color:var(--color-text);text-underline-offset:.2em;align-items:center;font-weight:700;text-decoration:underline;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim]{border-top:1px solid var(--color-border);color:var(--color-text-muted);flex-wrap:wrap;gap:.35rem 1.1rem;max-width:34rem;margin:.4rem 0 0;padding:.75rem 0 0;font-size:.86rem;font-weight:600;display:flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]{align-items:center;gap:.45rem;display:inline-flex}.hero-trust[data-astro-cid-am6nlcim] span[data-astro-cid-am6nlcim]:before{content:\"\";background:var(--color-action);border-radius:50%;width:6px;height:6px}@media (width>=900px){.hero-copy[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim]{font-size:1.2rem}}.is-compact[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{line-height:var(--leading-tight);letter-spacing:.005em;text-wrap:wrap;margin-bottom:.75rem}.is-dark[data-astro-cid-am6nlcim] h1[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .lede[data-astro-cid-am6nlcim],.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim]{color:#ffffffdb}.is-dark[data-astro-cid-am6nlcim] .hero-alt[data-astro-cid-am6nlcim] a[data-astro-cid-am6nlcim]{color:var(--color-ink-on-dark)}.is-dark[data-astro-cid-am6nlcim] .hero-trust[data-astro-cid-am6nlcim]{color:#ffffffc7;border-top-color:#ffffff2e}\n:root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\npicture[data-astro-cid-u7i43xdw]{display:block}img[data-astro-cid-u7i43xdw]{aspect-ratio:720/710;width:100%;height:auto;display:block}\n.ho[data-astro-cid-wn2zshib]{--hero-h1:clamp(3.2rem, 13.6vw, 7rem);color:var(--color-ink-on-dark);background:radial-gradient(40rem 26rem at 20% 20%,#d32b2c47,#0000 70%),#121212;padding:1.25rem 0 2.5rem;position:relative;overflow:hidden}.ho-grid[data-astro-cid-wn2zshib]{gap:1.5rem;display:grid}.ho-figure[data-astro-cid-wn2zshib]{margin:0;position:relative}.ho-print[data-astro-cid-wn2zshib]{aspect-ratio:4/3;background:linear-gradient(160deg,#e0393a,#a51d1f 55%,#5e1012);border-radius:8px;position:relative;overflow:hidden}.ho-print[data-astro-cid-wn2zshib] picture,.ho-print[data-astro-cid-wn2zshib] img{object-fit:cover;object-position:50% 18%;width:100%;height:100%;display:block}.ho-print[data-astro-cid-wn2zshib] img{mix-blend-mode:multiply;filter:contrast(1.15)}.ho-print[data-astro-cid-wn2zshib]:after{content:\"\";mix-blend-mode:multiply;opacity:.55;pointer-events:none;background-image:radial-gradient(#00000038 1px,#0000 1.4px);background-size:5px 5px;position:absolute;inset:0}.ho-badge[data-astro-cid-wn2zshib]{background:#fff;border-radius:50%;place-items:center;width:76px;height:76px;display:grid;position:absolute;top:12px;left:12px;box-shadow:0 10px 24px #0006}.ho-badge[data-astro-cid-wn2zshib] picture{width:64px}.ho-board[data-astro-cid-wn2zshib]{font-family:var(--font-display);text-transform:uppercase;align-items:stretch;gap:6px;font-weight:700;display:flex;position:absolute;bottom:12px;left:12px;right:12px}.ho-board-label[data-astro-cid-wn2zshib]{color:var(--color-text);letter-spacing:.08em;background:#fff;border-radius:4px;place-items:center;padding:0 .7rem;font-size:1rem;display:grid}.ho-flap[data-astro-cid-wn2zshib]{--row:2.6rem;height:var(--row);background:#0b0b0b;border-radius:4px;flex:1;position:relative;overflow:hidden;box-shadow:inset 0 0 0 1px #ffffff1f}.ho-track[data-astro-cid-wn2zshib]{transform:translateY(calc(var(--n) * var(--row) * -1));display:block}.ho-word[data-astro-cid-wn2zshib]{height:var(--row);letter-spacing:.06em;color:#f4f1ea;white-space:nowrap;background:linear-gradient(#1c1c1c 50%,#0b0b0b 50%);align-items:center;padding:0 .8rem;font-size:1.7rem;display:flex}.ho-word[data-astro-cid-wn2zshib]:last-child{color:#fff;background:linear-gradient(#da3536 50%,#c42627 50%)}@media (width>=900px){.ho[data-astro-cid-wn2zshib]{--hero-h1:clamp(3.6rem, 7.4vw, 7.6rem);padding:3.25rem 0}.ho-grid[data-astro-cid-wn2zshib]{grid-template-columns:minmax(0,1.1fr) minmax(0,27rem);align-items:center;gap:3rem}.ho-figure[data-astro-cid-wn2zshib]{order:2}.ho-print[data-astro-cid-wn2zshib]{aspect-ratio:4/5}.ho-badge[data-astro-cid-wn2zshib]{width:104px;height:104px;top:auto;bottom:74px;left:-28px}.ho-badge[data-astro-cid-wn2zshib] picture{width:88px}.ho-board[data-astro-cid-wn2zshib]{bottom:18px;left:-28px;right:18px}}@media (prefers-reduced-motion:no-preference){.ho-print[data-astro-cid-wn2zshib] img{animation:1.3s cubic-bezier(.2,.7,.2,1) backwards ho-print}.ho-track[data-astro-cid-wn2zshib]{animation:ho-flip 2.4s .5s steps(var(--n), jump-end) backwards}.ho-word[data-astro-cid-wn2zshib]{animation:2.4s .5s backwards ho-blur}}@keyframes ho-print{0%{filter:contrast(1.6)brightness(1.15);transform:scale(1.06)}}@keyframes ho-flip{0%{transform:translateY(0)}}@keyframes ho-blur{0%,98%{filter:blur(.4px)}to{filter:none}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/review/[o5]","isIndex":false,"type":"page","pattern":"^\\/review\\/([^/]+?)\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"o5","dynamic":true,"spread":false}]],"params":["o5"],"component":"src/pages/review/[o5].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.note[data-astro-cid-2f6r2ls6]{max-width:44rem;color:var(--color-text-muted)}.story[data-astro-cid-2f6r2ls6]{max-width:44rem;margin:.5rem 0;font-size:1.05rem}.motion[data-astro-cid-2f6r2ls6]{max-width:44rem;color:var(--color-text-muted);margin:0 0 .75rem}.caveat[data-astro-cid-2f6r2ls6]{max-width:44rem;margin:0 0 1rem}.frames[data-astro-cid-2f6r2ls6]{flex-wrap:wrap;align-items:flex-start;gap:1.5rem;margin:1rem 0;display:flex}.frame[data-astro-cid-2f6r2ls6]{margin:0}.frame[data-astro-cid-2f6r2ls6] figcaption[data-astro-cid-2f6r2ls6]{color:var(--color-text-muted);margin-top:.35rem;font-size:.85rem}.viewport[data-astro-cid-2f6r2ls6]{border:1px solid var(--color-control);background:#fff;border-radius:8px;position:relative;overflow:hidden}.viewport[data-astro-cid-2f6r2ls6] iframe[data-astro-cid-2f6r2ls6]{transform-origin:0 0;border:0;position:absolute;top:0;left:0}.viewport[data-astro-cid-2f6r2ls6]:focus-within{outline:3px solid var(--color-focus);outline-offset:2px}.viewport[data-astro-cid-2f6r2ls6] iframe[data-astro-cid-2f6r2ls6]:focus,.viewport[data-astro-cid-2f6r2ls6] iframe[data-astro-cid-2f6r2ls6]:focus-visible{outline:6px solid var(--color-focus);outline-offset:-6px}.phone[data-astro-cid-2f6r2ls6]{width:234px;height:506px}.phone[data-astro-cid-2f6r2ls6] iframe[data-astro-cid-2f6r2ls6]{transform:scale(.6)}.frame-desktop[data-astro-cid-2f6r2ls6]{flex:22rem;min-width:0;max-width:640px}.desktop[data-astro-cid-2f6r2ls6]{aspect-ratio:1280/800;width:100%}.desktop[data-astro-cid-2f6r2ls6] iframe[data-astro-cid-2f6r2ls6]{transform:scale(var(--s,.5))}@media (width<=700px){.frame-desktop[data-astro-cid-2f6r2ls6]{display:none}}.facts[data-astro-cid-2f6r2ls6]{grid-template-columns:max-content 1fr;gap:.25rem 1rem;margin:1rem 0 0;font-size:.95rem;display:grid}.facts[data-astro-cid-2f6r2ls6] dt[data-astro-cid-2f6r2ls6]{font-weight:700}.facts[data-astro-cid-2f6r2ls6] dd[data-astro-cid-2f6r2ls6]{margin:0}\n"}],"routeData":{"route":"/review/[...compare]","isIndex":false,"type":"page","pattern":"^\\/review(?:\\/(.*?))?\\/$","segments":[[{"content":"review","dynamic":false,"spread":false}],[{"content":"...compare","dynamic":true,"spread":true}]],"params":["...compare"],"component":"src/pages/review/[...compare].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.area-checker[data-astro-cid-fefy2srl]{gap:1.25rem;display:grid}.zip-form[data-astro-cid-fefy2srl]{gap:.35rem;max-width:30rem;display:grid}.zip-form[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.zip-row[data-astro-cid-fefy2srl]{grid-template-columns:minmax(0,1fr) auto;gap:.5rem;display:grid}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;letter-spacing:.06em;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.6rem .85rem;font-size:1.15rem}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.zip-row[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl][aria-invalid=true]{border-color:var(--color-action-hover)}.zip-row[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px;padding-inline:1.4rem}.zip-form[data-astro-cid-fefy2srl] .hint[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0;font-size:.88rem}.visually-hidden[data-astro-cid-fefy2srl]{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;position:absolute!important}.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr;align-items:end;gap:1rem;max-width:44rem;padding-top:.75rem;display:grid}@media (width>=700px){.area-form[data-astro-cid-fefy2srl]{grid-template-columns:1fr 1fr auto;max-width:none}}.nojs-town[data-astro-cid-fefy2srl]{padding-top:0}.nojs-call[data-astro-cid-fefy2srl]{margin:.5rem 0 0}.nojs-call[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{font-weight:700;text-decoration:underline}.area-field[data-astro-cid-fefy2srl]{flex-direction:column;gap:.35rem;min-width:0;display:flex}.area-field[data-astro-cid-fefy2srl] label[data-astro-cid-fefy2srl]{font-weight:700}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl],.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]{font:inherit;border:2px solid var(--color-control);border-radius:var(--radius-md);background:var(--color-surface);width:100%;min-height:50px;color:var(--color-text);padding:.65rem .85rem;font-size:1rem}.area-field[data-astro-cid-fefy2srl] select[data-astro-cid-fefy2srl]:focus,.area-field[data-astro-cid-fefy2srl] input[data-astro-cid-fefy2srl]:focus{border-color:var(--color-text)}.area-result[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-action);border-radius:var(--radius-sm);max-width:44rem;padding:1rem 1.1rem}.area-message[data-astro-cid-fefy2srl]{margin:0 0 .35rem;font-size:1.08rem;font-weight:700}.area-note[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:0 0 .6rem;font-size:.95rem}.area-actions[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.6rem;margin-top:.8rem;display:flex}.area-actions[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{flex:11rem}.area-form[data-astro-cid-fefy2srl] .btn[data-astro-cid-fefy2srl]{min-height:50px}.pinmap[data-astro-cid-fefy2srl]{margin:.6rem 0 0}.pinmap-frame[data-astro-cid-fefy2srl]{border:1px solid var(--color-border);border-radius:var(--radius-sm);background:#e4e1da;height:190px;position:relative;overflow:hidden}@media (width>=700px){.pinmap-frame[data-astro-cid-fefy2srl]{height:230px}}.pinmap-frame[data-astro-cid-fefy2srl] img[data-astro-cid-fefy2srl]{transform-origin:0 0;max-width:none;height:auto;position:absolute;top:0;left:0}.pin[data-astro-cid-fefy2srl]{width:0;height:0;position:absolute;top:0;left:0}.pin-dot[data-astro-cid-fefy2srl]{background:var(--color-text);width:14px;height:14px;box-shadow:0 0 0 1px var(--color-text);border:3px solid #fff;border-radius:50%;position:absolute;top:-7px;left:-7px}.pin-ring[data-astro-cid-fefy2srl]{border:2px dashed var(--color-text);background:#31313114;border-radius:50%;width:68px;height:68px;position:absolute;top:-34px;left:-34px}.pinmap-cap[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.4rem 0 0;font-size:.85rem}.area-manual[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl],.area-townlist[data-astro-cid-fefy2srl] summary[data-astro-cid-fefy2srl]{cursor:pointer;text-underline-offset:.2em;align-items:center;width:fit-content;min-height:44px;font-weight:700;text-decoration:underline;display:flex}.area-map[data-astro-cid-fefy2srl]{justify-items:center;gap:.8rem;margin:0;display:grid}.area-svg[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);width:100%;max-width:440px;height:auto;max-height:600px}.area-svg[data-astro-cid-fefy2srl] .ctx[data-astro-cid-fefy2srl]{fill:var(--color-border);stroke:var(--color-surface);stroke-width:.8px}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]{fill:var(--color-tint);stroke:var(--color-action-hover);stroke-width:1.2px;stroke-linejoin:round;cursor:pointer}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl]:hover{fill:#edc3bf}.area-svg[data-astro-cid-fefy2srl] .town[data-astro-cid-fefy2srl].is-selected{fill:var(--color-action)}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl]{fill:var(--color-text);paint-order:stroke;stroke:var(--color-surface);stroke-width:4px;pointer-events:none;font:700 17px Inter Variable,Inter,system-ui,sans-serif}.area-svg[data-astro-cid-fefy2srl] .lbl[data-astro-cid-fefy2srl].is-selected{font-size:20px}.area-map[data-astro-cid-fefy2srl] figcaption[data-astro-cid-fefy2srl]{color:var(--color-text-muted);text-align:center;max-width:56ch;font-size:.9rem;line-height:1.6}.area-map[data-astro-cid-fefy2srl] .key[data-astro-cid-fefy2srl]{vertical-align:-2px;border:1px solid var(--color-action-hover);border-radius:3px;width:.9rem;height:.9rem;margin:0 .3rem 0 .6rem;display:inline-block}.area-map[data-astro-cid-fefy2srl] .key-served[data-astro-cid-fefy2srl]{background:var(--color-tint)}.area-map[data-astro-cid-fefy2srl] .key-other[data-astro-cid-fefy2srl]{background:var(--color-border);border-color:var(--color-control)}.area-map[data-astro-cid-fefy2srl] .credit[data-astro-cid-fefy2srl]{margin-top:.35rem;font-size:.82rem;display:block}.gmap-wrap[data-astro-cid-fefy2srl]{justify-items:center;gap:.6rem;width:100%;max-width:640px;display:grid}.gmap[data-astro-cid-fefy2srl]{border-radius:var(--radius-sm);border:1px solid var(--color-border);width:100%;height:420px}.gmap-status[data-astro-cid-fefy2srl]{min-height:1.2em;color:var(--color-text-muted);margin:0;font-size:.9rem}.area-towns[data-astro-cid-fefy2srl]{flex-wrap:wrap;gap:.5rem;margin:.5rem 0 0;padding:0;list-style:none;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl]{background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:.95rem;font-weight:600}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl],.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0 1rem;display:flex}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl] a[data-astro-cid-fefy2srl]{text-underline-offset:.2em;text-decoration:underline}.area-towns[data-astro-cid-fefy2srl] li[data-astro-cid-fefy2srl].town-plain{color:var(--color-text-muted)}.area-confirmed[data-astro-cid-fefy2srl]{color:var(--color-text-muted);margin:.75rem 0 0;font-size:.9rem}\n"}],"routeData":{"route":"/service-area","isIndex":false,"type":"page","pattern":"^\\/service-area\\/$","segments":[[{"content":"service-area","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/service-area.astro","pathname":"/service-area","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\na[data-astro-cid-hy6k4zo2].cmr{color:var(--ink);text-underline-offset:.18em;font-size:.9em;text-decoration:underline dotted}@media (width>=960px){a[data-astro-cid-hy6k4zo2].cmr{white-space:nowrap}}\n"}],"routeData":{"route":"/services/[slug]","isIndex":false,"type":"page","pattern":"^\\/services\\/([^/]+?)\\/$","segments":[[{"content":"services","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/services/[slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n"}],"routeData":{"route":"/services","isIndex":true,"type":"page","pattern":"^\\/services\\/$","segments":[[{"content":"services","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/services/index.astro","pathname":"/services","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/sitemap.xml","isIndex":false,"type":"endpoint","pattern":"^\\/sitemap\\.xml$","segments":[[{"content":"sitemap.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/sitemap.xml.ts","pathname":"/sitemap.xml","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.more-ph[data-astro-cid-pznzci7v]{grid-template-columns:1fr 1fr;gap:14px;display:grid}.more-ph[data-astro-cid-pznzci7v].n1{grid-template-columns:1fr}.more-ph[data-astro-cid-pznzci7v].n3 li[data-astro-cid-pznzci7v]:first-child{grid-column:1/-1}.more-ph[data-astro-cid-pznzci7v] img[data-astro-cid-pznzci7v]{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}@media (width>=960px){.more-ph[data-astro-cid-pznzci7v]{grid-template-columns:repeat(4,1fr);gap:28px}.more-ph[data-astro-cid-pznzci7v].n1{grid-template-columns:minmax(0,620px)}.more-ph[data-astro-cid-pznzci7v].n2{grid-template-columns:repeat(2,minmax(0,560px))}.more-ph[data-astro-cid-pznzci7v].n3{grid-template-columns:repeat(3,1fr)}.more-ph[data-astro-cid-pznzci7v].n3 li[data-astro-cid-pznzci7v]:first-child{grid-column:auto}}\na[data-astro-cid-hy6k4zo2].cmr{color:var(--ink);text-underline-offset:.18em;font-size:.9em;text-decoration:underline dotted}@media (width>=960px){a[data-astro-cid-hy6k4zo2].cmr{white-space:nowrap}}\n"}],"routeData":{"route":"/work/[slug]","isIndex":false,"type":"page","pattern":"^\\/work\\/([^/]+?)\\/$","segments":[[{"content":"work","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/work/[slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.lightbox[data-astro-cid-r3bc3sjw]{background:0 0;border:0;width:100%;max-width:100vw;height:100%;max-height:100vh;padding:0}.lightbox[data-astro-cid-r3bc3sjw]::backdrop{background:#0a0a0ae0}.lb-frame[data-astro-cid-r3bc3sjw]{box-sizing:border-box;grid-template-rows:1fr auto;justify-items:center;width:100%;height:100%;padding:3rem 3.25rem 1rem;display:grid;position:relative}.lb-stage[data-astro-cid-r3bc3sjw]{justify-content:center;align-items:center;max-width:100%;height:100%;min-height:0;display:flex}.lb-img[data-astro-cid-r3bc3sjw]{object-fit:contain;border-radius:var(--radius-sm);max-width:100%;max-height:100%}.lb-cap[data-astro-cid-r3bc3sjw]{color:#f3f1ec;text-align:center;max-width:40rem;margin:.75rem 0 0;font-size:.95rem}.lb-close[data-astro-cid-r3bc3sjw],.lb-nav[data-astro-cid-r3bc3sjw]{color:#fff;cursor:pointer;background:#ffffff29;border:0;border-radius:50%;place-items:center;width:2.75rem;height:2.75rem;font-size:1.9rem;line-height:1;display:grid;position:absolute}.lb-close[data-astro-cid-r3bc3sjw]{top:.75rem;right:.75rem}.lb-nav[data-astro-cid-r3bc3sjw]{top:50%;transform:translateY(-50%)}.lb-nav[data-astro-cid-r3bc3sjw][hidden]{display:none}.lb-prev[data-astro-cid-r3bc3sjw]{left:.5rem}.lb-next[data-astro-cid-r3bc3sjw]{right:.5rem}.lb-close[data-astro-cid-r3bc3sjw]:hover,.lb-nav[data-astro-cid-r3bc3sjw]:hover{background:#ffffff4d}.lb-close[data-astro-cid-r3bc3sjw]:focus-visible,.lb-nav[data-astro-cid-r3bc3sjw]:focus-visible{outline-offset:2px;outline:3px solid #fff}@media (width<=600px){.lb-frame[data-astro-cid-r3bc3sjw]{padding:3rem .5rem 1rem}.lb-nav[data-astro-cid-r3bc3sjw]{top:auto;bottom:4.5rem;transform:none}}.jobs-all[data-astro-cid-r3bc3sjw]{background:var(--paper)}main[data-astro-cid-r3bc3sjw]>.jobs-all[data-astro-cid-r3bc3sjw]:nth-child(odd){background:var(--white)}.grid[data-astro-cid-r3bc3sjw]{grid-template-columns:1fr 1fr;gap:34px 14px;margin-top:22px;display:grid}.job-card[data-astro-cid-r3bc3sjw]{min-width:0;scroll-margin-top:20px}.job-card[data-astro-cid-r3bc3sjw]:target .ph[data-astro-cid-r3bc3sjw]{outline:4px solid var(--red);outline-offset:4px;border-radius:6px}.ph[data-astro-cid-r3bc3sjw]{display:block;position:relative}.ph[data-astro-cid-r3bc3sjw] img[data-astro-cid-r3bc3sjw]{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.count[data-astro-cid-r3bc3sjw]{background:var(--night);color:#fff;border-radius:0 6px;padding:7px 11px;font-size:16px;line-height:1.2;position:absolute;bottom:0;left:0}.job-card[data-astro-cid-r3bc3sjw] h3[data-astro-cid-r3bc3sjw]{margin-top:14px;font-size:24px}.job-card[data-astro-cid-r3bc3sjw] .when[data-astro-cid-r3bc3sjw]{color:var(--mute);margin-top:6px;font-size:16px;display:block}.job-card[data-astro-cid-r3bc3sjw] p[data-astro-cid-r3bc3sjw]{margin-top:6px;font-size:16.5px;line-height:1.45}.story-link[data-astro-cid-r3bc3sjw]{align-items:center;min-height:44px;font-size:16.5px;font-weight:600;display:inline-flex}.group-actions[data-astro-cid-r3bc3sjw]{flex-wrap:wrap;margin-top:34px}.group-actions[data-astro-cid-r3bc3sjw] .btn[data-astro-cid-r3bc3sjw]{white-space:normal;text-align:center;flex:100%;font-size:23px}@media (width<=959px){.grid[data-astro-cid-r3bc3sjw].odd .job-card[data-astro-cid-r3bc3sjw]:first-child{grid-column:1/-1}.grid[data-astro-cid-r3bc3sjw].odd .job-card[data-astro-cid-r3bc3sjw]:first-child img[data-astro-cid-r3bc3sjw]{aspect-ratio:4/3}.cut[data-astro-cid-r3bc3sjw]{-webkit-line-clamp:4;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}}@media (width>=960px){.grid[data-astro-cid-r3bc3sjw]{grid-template-columns:repeat(3,1fr);gap:72px 32px;margin-top:52px}.job-card[data-astro-cid-r3bc3sjw]{scroll-margin-top:120px}.job-card[data-astro-cid-r3bc3sjw] h3[data-astro-cid-r3bc3sjw]{margin-top:20px;font-size:34px}.job-card[data-astro-cid-r3bc3sjw] .when[data-astro-cid-r3bc3sjw],.job-card[data-astro-cid-r3bc3sjw] p[data-astro-cid-r3bc3sjw],.story-link[data-astro-cid-r3bc3sjw]{font-size:19px}.group-actions[data-astro-cid-r3bc3sjw]{margin-top:64px}.group-actions[data-astro-cid-r3bc3sjw] .btn[data-astro-cid-r3bc3sjw]{flex:none;font-size:30px}}\n"}],"routeData":{"route":"/work","isIndex":false,"type":"page","pattern":"^\\/work\\/$","segments":[[{"content":"work","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/work.astro","pathname":"/work","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--color-bg:#faf9f6;--color-surface:#fff;--color-text:#313131;--color-text-muted:#595959;--color-action:#d32b2c;--color-action-text:#fff;--color-action-hover:#b11f20;--color-ink-on-dark:#fff;--color-dark:#313131;--color-star:#b5791a;--color-border:#d8d4cb;--color-focus:#313131;--color-tint:#f6e4e2;--color-control:#8a8a8a;--color-night:#141414;--color-night-blue:#0e131c;--color-call-green:#2dbe60;--font-display:\"Barlow Condensed\", \"Barlow Condensed Fallback\", \"Arial Narrow\", \"Roboto Condensed\", Impact, sans-serif;--font-body:\"Inter Variable\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", sans-serif;--font-lettering:Arial, \"Helvetica Neue\", Helvetica, \"Liberation Sans\", sans-serif;--text-sm:.875rem;--text-base:1rem;--text-lg:1.25rem;--text-xl:1.75rem;--text-2xl:2.5rem;--text-3xl:3.5rem;--leading-tight:1.05;--leading-body:1.55;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--space-12:48px;--space-16:64px;--radius-sm:4px;--radius-md:6px;--radius-pill:999px;--shadow-sm:0 1px 2px #3131311a;--duration-fast:.12s;--duration-base:.2s;--ease-standard:cubic-bezier(.2,0,0,1);--max-width:72rem;--gutter:16px}@media (prefers-reduced-motion:reduce){:root{--duration-fast:0s;--duration-base:0s}*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}@font-face{font-family:Inter Variable;font-style:normal;font-display:swap;font-weight:100 900;src:url(/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed;font-style:normal;font-display:swap;font-weight:700;src:url(/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2)format(\"woff2\")}@font-face{font-family:Barlow Condensed Fallback;font-style:normal;font-weight:700;src:local(Arial Bold),local(Arial-BoldMT),local(Roboto Bold),local(Roboto-Bold),local(Helvetica Neue Bold),local(Arial);size-adjust:68%;ascent-override:100%;descent-override:20%;line-gap-override:0%}@font-face{font-family:IF;src:local(Arial),local(Roboto);size-adjust:106.7%;ascent-override:90.9%;descent-override:22.5%;line-gap-override:0%}:root{--d:\"Barlow Condensed\",\"Barlow Condensed Fallback\",\"Arial Narrow\",\"Roboto Condensed\",Impact,sans-serif;--i:\"Inter Variable\",IF,system-ui,\"Segoe UI\",sans-serif;--red:var(--color-action);--redp:var(--color-action-hover);--coal:var(--color-text);--night:var(--color-night);--paper:var(--color-bg);--white:var(--color-surface);--mute:var(--color-text-muted);--line:var(--color-border);--gold:var(--color-star);--black:var(--color-dark);--ink:var(--color-text);--ink-soft:var(--color-text);--ink-muted:var(--color-text-muted);--paper-2:var(--color-surface);--pad:20px}*,:before,:after{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}body{background:var(--paper);color:var(--coal);font:400 18px/1.55 var(--i);-webkit-font-smoothing:antialiased;margin:0;overflow-x:clip}img{max-width:100%;height:auto;display:block}h1,h2,h3,p,figure,blockquote,ul,ol{margin:0;padding:0}ul,ol{list-style:none}h1,h2,h3,.btn{font-family:var(--d);text-transform:uppercase;font-weight:700;line-height:1}h1,h2,h3{text-wrap:balance}p,blockquote{text-wrap:pretty}h2{font-size:clamp(42px,12vw,54px)}h3{font-size:27px;line-height:1.05}h1 em,h2 em{color:var(--red);font-style:normal}a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}section{padding:60px var(--pad)}.star{color:var(--gold)}.nw{white-space:nowrap}.wide{display:none}.vh,.visually-hidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;position:absolute!important}.skip-link{z-index:100;background:var(--white);color:var(--night);padding:12px 16px;position:absolute;top:0;left:-999px}.skip-link:focus{left:8px}main:focus{outline:none}:focus-visible{outline:3px solid var(--night);outline-offset:2px;box-shadow:0 0 0 8px var(--white)}.night :focus-visible,.on-dark :focus-visible,.menu-panel :focus-visible{outline-color:var(--white);box-shadow:0 0 0 8px var(--night)}.btn{background:var(--red);color:#fff;letter-spacing:.03em;white-space:nowrap;cursor:pointer;border:0;border-radius:6px;justify-content:center;align-items:center;gap:10px;min-height:56px;padding:0 24px;font-size:23px;line-height:1.1;text-decoration:none;display:inline-flex}.btn svg{flex:none}.btn:hover{background:var(--redp)}.btn-secondary,.btn-ghost{background:var(--coal)}.btn-secondary:hover,.btn-ghost:hover{background:var(--night)}.btn-sm{min-height:48px;padding:0 16px;font-size:20px}.quiet{align-items:center;gap:8px;min-height:56px;font-size:19px;font-weight:600;text-decoration:none;display:inline-flex}.quiet:hover{text-decoration:underline}.act{align-items:center;gap:18px;display:flex}.act .btn{flex:1;min-height:62px;padding:0 12px;font-size:25px}.top{padding:9px var(--pad);background:var(--white);z-index:40;justify-content:space-between;align-items:center;gap:10px;display:flex;position:relative}.brand{min-height:44px;color:var(--coal);align-items:center;gap:9px;text-decoration:none;display:flex}.brand img{width:62px}.brand span{display:grid}.brand b{font:700 25px/.95 var(--d);text-transform:uppercase;white-space:nowrap}.brand i{letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;font-size:11.5px;font-style:normal;font-weight:600;line-height:1.3}.header-nav,.header-call{display:none}.header-end{align-items:center;gap:14px;display:flex}.tr{white-space:nowrap;grid-template-columns:1fr auto;align-content:center;align-items:center;column-gap:4px;min-height:44px;font-size:16px;line-height:1.2;text-decoration:none;display:grid}.tr b{font:700 25px/.95 var(--d);order:-1;justify-self:end}.tr .star{justify-self:end;font-size:20px;line-height:1}.tr>span:last-child{grid-column:1/-1}.tr i{font-style:normal;display:none}.menu>summary{cursor:pointer;min-height:44px;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:6px;align-items:center;font-size:16px;font-weight:600;text-decoration-thickness:3px;list-style:none;display:flex}.menu>summary::-webkit-details-marker{display:none}.menu:not([open]) .menu-panel{display:none}.menu-panel{background:var(--night);color:#fff;padding:14px var(--pad) 28px;position:absolute;top:100%;left:0;right:0}.menu-panel a{min-height:56px;font:700 42px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.menu-panel a[aria-current],.menu-panel a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:7px;text-decoration-thickness:4px}.menu-panel .ask-link{font:600 19px/1.3 var(--i);text-transform:none;margin-top:14px;text-decoration:underline}.ask [id]{scroll-margin-top:80px}.bar{z-index:30;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--white);box-shadow:0 -1px 0 var(--line);justify-content:space-between;align-items:center;gap:16px;display:flex;position:fixed;inset:auto 0 0}.bar .btn{flex:1;min-height:54px}.end{background:var(--coal);color:#fff;padding:64px var(--pad) 104px}.no-bar .end{padding-bottom:40px}.end h2{font-size:clamp(46px,13vw,60px)}.end .act{margin-top:26px}.end .form{margin-top:16px}.form a{margin:-12px 0;padding:12px 0;display:inline-block}.fl{border-top:1px solid #8a8a8a;grid-template-columns:1fr 1fr;column-gap:16px;margin-top:18px;padding-top:12px;font-size:17px;display:grid}.end .form+.fl{margin-top:40px}.fl b{grid-column:1/-1;padding:6px 0;font-weight:600}.fl a{align-items:center;min-height:44px;text-decoration:none;display:flex}.fl a:hover{text-decoration:underline}.fine{margin-top:16px;font-size:16px}.fine a{padding:10px 0}.net{background:var(--paper);border-top:3px solid var(--coal)}.net-towns{flex-wrap:wrap;column-gap:16px;margin:18px 0 34px;display:flex}.net-towns a{min-height:46px;font:700 34px/1 var(--d);text-transform:uppercase;align-items:center;text-decoration:none;display:flex}.net a:hover,.net a.on,.net a[aria-current]{color:var(--red)}.net-work{grid-template-columns:1fr 1fr;gap:26px 16px;display:grid}.net-work h3{border-bottom:3px solid var(--coal);margin-bottom:4px;padding-bottom:8px;font-size:25px}.net-work a{align-items:center;min-height:44px;font-size:17px;line-height:1.25;text-decoration:none;display:flex}.net-work a:hover{text-decoration:underline}.night{background:var(--night);color:#fff}.hero{background:radial-gradient(90% 46% at 62% 84%,#b11f209e,transparent 72%),var(--night);padding:0;overflow:hidden}.hero .in{padding:28px var(--pad) 0;position:relative}.inner .in{--w:calc(100vw - 2*var(--pad));padding-top:8px}.path{flex-wrap:wrap;align-items:center;gap:0 9px;margin-bottom:10px;font-size:16px;display:flex}.path a{align-items:center;min-height:44px;text-decoration:none;display:inline-flex}.path a:hover{text-decoration:underline}.path>span[aria-hidden]{color:#8a8a8a}.inner h1 .l{white-space:nowrap;font-size:calc(var(--w)/var(--k)*.985);margin-left:-.025em;line-height:.86;display:block}.inner h1 .pre{margin-bottom:2px;font-size:30px;display:block}.inner h1 .tail{margin-top:12px;font-size:28px;line-height:1.05;display:block}.inner.plain h1{font-size:clamp(40px,11.4vw,50px)}.inner .act{margin-top:24px}.shot{margin-top:30px;position:relative}.shot img{aspect-ratio:1/.92;object-fit:cover;width:100%}.shot figcaption{background:var(--night);font-size:16px;position:absolute;bottom:0;left:0}.shot figcaption a,.shot figcaption span{min-height:44px;padding:0 var(--pad);text-decoration-color:var(--red);align-items:center;text-decoration-thickness:2px;display:flex}.hero .shane{z-index:1;margin-top:20px;position:relative;overflow:hidden}.hero .shane img{width:115%;max-width:none;margin:0 0 -14% 6.5%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%);mask-image:linear-gradient(90deg,#0000,#000 14%)}.lic{top:calc(100% + 40px);left:var(--pad);z-index:2;font:700 27px/1 var(--d);text-transform:uppercase;width:33vw;position:absolute}.lic span{font:400 16px/1.35 var(--i);text-transform:none;white-space:nowrap;margin-top:8px;display:block}.lic span+span{margin-top:0}.no-pic .in{padding-bottom:34px}.no-pic{background:var(--night)}.hd p{margin-top:12px}.net h2+.net-work{margin-top:24px}.lead{background:var(--paper)}.lead .say{font-size:23px;font-weight:600;line-height:1.4}.lead p+p{margin-top:16px}.lead.one{display:block}.lead .note{color:var(--mute);font-size:16px}.rows,.jobs{background:var(--paper)}main>section:not(.hero):nth-child(2n){background:var(--white)}.rows .body{margin-top:14px}.rows .body>li,.rows .body>.row{border-bottom:1px solid var(--line);padding:22px 0}.rows .body>:last-child{border:0;padding-bottom:0}.rows p,.rows .body li{line-height:1.55}.rows h3+p,.rows h3+ul{margin-top:8px}.rows .body p+p,.rows .body p+ul,.rows .body ul+p{margin-top:14px}.rows p a:not(.btn),.rows li a:not(.btn),.lead p a:not(.btn){font-weight:600}.dots{gap:9px;display:grid}.dots li{padding-left:20px;position:relative}.dots li:before{content:\"\";background:var(--red);width:9px;height:3px;position:absolute;top:.62em;left:0}.nums{counter-reset:n}.nums>li{counter-increment:n;grid-template-columns:46px 1fr;column-gap:8px;display:grid}.nums>li:before{content:counter(n);font:700 52px/.85 var(--d);color:var(--red);grid-row:1/9}.nums>li>*{grid-column:2}.qs details{border-bottom:1px solid var(--line)}.qs details:last-of-type{border:0}.qs summary{cursor:pointer;justify-content:space-between;align-items:center;gap:18px;min-height:60px;padding:18px 0;list-style:none;display:flex}.qs summary::-webkit-details-marker{display:none}.qs summary:after{content:\"+\";font:700 40px/.7 var(--d);color:var(--red);flex:none}.qs details[open]>summary:after{content:\"−\"}.qs .ans{padding:0 0 24px}.qs .ans p+p,.qs .ans ul+p,.qs .ans p+ul{margin-top:12px}.go-on{margin-top:26px}.ways{flex-wrap:wrap;gap:4px 28px;display:flex}.ways a{align-items:center;min-height:44px;display:inline-flex}.go-on a{font-weight:600}.area-checker{margin-top:26px}.tap{background:var(--paper)}.tap>p{margin-top:8px;font-size:20px}.tap ul,.tiles-ph{grid-template-columns:1fr 1fr;gap:28px 14px;margin-top:22px;display:grid}.tap li a,.tiles-ph a{text-decoration:none;display:block;position:relative}.im{display:block;position:relative}.tap img,.tiles-ph img{aspect-ratio:1;object-fit:cover;border-radius:6px;width:100%}.go{background:var(--red);color:#fff;border-radius:50%;place-items:center;width:46px;height:46px;display:grid;position:absolute;bottom:10px;right:10px}.tap a:hover .go,.tiles-ph a:hover .go{background:var(--redp)}.tap .sms .go{background:var(--coal)}.tap .sms:hover .go{background:var(--night)}.tap li b,.tiles-ph b{font:700 29px/1 var(--d);text-transform:uppercase;margin-top:14px;display:block}.tiles-ph b{font-size:25px}.qt{margin-top:6px;font-size:16.5px;line-height:1.4;display:block}.tiles-ph.n1,.tiles-ph.desc{grid-template-columns:1fr}.tiles-ph.n1 img,.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:4/3}.tiles-ph.odd li:first-child{grid-column:1/-1}.bars{gap:14px;display:grid}.bars li,.bars a{grid-template-columns:5.4em 1fr 4.4em;align-items:center;gap:12px;display:grid}.bars li:has(a){display:block}.bars a{grid-template-columns:7.2em 1fr 4.6em;min-height:44px;text-decoration:none}.bars a:hover b{text-decoration:underline}.bars b{font:700 24px/1 var(--d);text-transform:uppercase}.bars i{background:linear-gradient(var(--coal),var(--coal)) 0/var(--p) 100% no-repeat,var(--line);height:18px}.bars .hot i{background-image:linear-gradient(var(--red),var(--red))}.bars span{text-align:right;white-space:nowrap;font-weight:600}.bars small{display:none}.bars+p{margin-top:24px}.rows p+.bars{margin-top:20px}.pick{border-top:3px solid var(--coal);margin-top:20px}.pick li{border-bottom:1px solid var(--line)}.rows .pick>li{padding:0}.pick .n{text-wrap:balance}.pick a{grid-template-columns:1fr auto;align-items:center;column-gap:16px;padding:16px 0;text-decoration:none;display:grid}.pick .n{font:700 29px/1 var(--d);text-transform:uppercase}.pick .t{grid-column:1;margin-top:5px;font-size:17px;font-weight:400;line-height:1.4}.pick .go{grid-area:1/2/3/3;position:static}.pick a:hover .n{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:3px}.said{background:var(--white)}.said blockquote{font:700 clamp(33px,9.2vw,40px)/1.06 var(--d);text-transform:uppercase}.said figcaption{color:var(--mute);margin-top:16px;font-size:17px}.source-line{color:var(--mute);font-size:16px;margin-top:18px!important}@media (width<=389px){.brand img{width:52px}.tr>span:last-child{display:none}.header-end{gap:12px}}@media (width<=350px){.act{gap:12px}.act .btn{padding:0 4px;font-size:21px}.act .quiet{gap:6px;font-size:18px}.brand i{letter-spacing:.06em}.brand b{font-size:22px}}@media (width<=959px){.wide-only .shane,.wide-only .lic{display:none}.wide-only .in{padding-bottom:34px}}@media (width>=600px) and (width<=959px){.inner .in{--w:min(calc(100vw - 2*var(--pad)),560px)}.tiles-ph,.tap ul{grid-template-columns:repeat(3,1fr)}.tiles-ph.n2,.tiles-ph.n4{grid-template-columns:1fr 1fr}.shot img{aspect-ratio:16/9}.lic{width:auto}}@media (width>=960px){:root{--pad:6vw}html{scroll-padding-top:110px}body{font-size:20px}section{padding:104px var(--pad)}h2{font-size:clamp(54px,5vw,88px)}h3{font-size:36px}.wide{display:inline}.btn{min-height:64px;padding:0 30px;font-size:26px}.act{flex-wrap:wrap;gap:28px}.act .btn{flex:none;min-height:78px;padding:0 38px;font-size:34px}.act .quiet{white-space:nowrap;gap:10px;font-size:24px}.act .quiet svg{width:28px;height:28px}.top{padding:12px var(--pad);box-shadow:0 1px 0 var(--line);gap:28px;position:sticky;top:0}.brand{gap:12px}.brand img{width:80px}.brand b{font-size:31px}.brand i{letter-spacing:.12em;font-size:13px}.header-end{gap:24px}.tr{gap:.4em;font-size:18px;display:flex}.tr b{font:700 18px/1.2 var(--i);order:0}.tr .star{font-size:20px}.past .tr{display:none}.past .header-call{min-height:52px;padding:0 22px;font-size:25px;display:inline-flex}.menu-panel nav{columns:2}.menu-panel a{min-height:72px;font-size:56px}.bar{display:none!important}.end,.no-bar .end{padding:104px var(--pad) 44px}.end h2{font-size:clamp(64px,6vw,104px)}.end .act{margin-top:36px}.end .act .btn{min-height:88px;padding:0 48px;font-size:38px}.end .form{margin-top:22px;font-size:21px}.fl{flex-wrap:wrap;column-gap:36px;font-size:19px;display:flex}.fl b{flex-basis:100%}.end .form+.fl{margin-top:64px}.fine{font-size:17px}.net-towns{column-gap:34px;margin:30px 0 64px}.net-towns a{min-height:0;font-size:clamp(52px,4.7vw,80px);line-height:1.08}.net-work{grid-template-columns:repeat(4,1fr);gap:4vw}.net-work h3{margin-bottom:10px;padding-bottom:12px;font-size:38px}.net-work a{font-size:20px}.hero{background:radial-gradient(46% 80% at 76% 78%,#b11f20a8,transparent 74%),var(--night);grid-template-columns:1.15fr 1fr;min-height:min(100svh - 80px,860px);display:grid}.hero .in{padding:56px 0 56px var(--pad);align-self:center}.inner{min-height:min(100svh - 80px,700px)}.inner .in{padding:24px 0 56px var(--pad);--w:min(43vw,760px,calc((100svh - 80px)*.86));flex-direction:column;justify-content:center;align-self:stretch;display:flex}.path{margin-bottom:26px;font-size:18px}.inner h1 .pre{font-size:44px}.inner h1 .tail{margin-top:20px;font-size:40px}.inner.plain h1{font-size:clamp(50px,4.7vw,84px)}.inner .act{margin-top:38px}.shot{margin:0 0 0 3vw}.shot img{aspect-ratio:auto;width:100%;height:100%;position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000,#000 22%);mask-image:linear-gradient(90deg,#0000,#000 22%)}.shot figcaption{font-size:18px;left:auto;right:0}.shot figcaption a,.shot figcaption span{padding:0 24px}.hero .shane{margin:0;overflow:visible}.hero .shane img{object-fit:cover;object-position:50% 0;width:100%;height:94%;margin:0;position:absolute;bottom:0;left:0}.lic{width:auto;margin-top:40px;font-size:26px;position:static}.lic span{margin:0 0 0 14px;font-size:20px;display:inline}.van-img{object-position:42% 50%}.net h2+.net-work{margin-top:48px}.no-pic{background:var(--night);min-height:0;display:block}.no-pic .in{padding:24px var(--pad) 72px}.lead{grid-template-columns:1fr 1.5fr;gap:14px 7vw;display:grid}.lead .say{grid-row:1/4;font-size:clamp(28px,2.3vw,38px);line-height:1.3}.lead p+p{margin-top:0}.lead .note{font-size:18px}.lead.one .say{max-width:30em}.bars li{grid-template-columns:6em 1fr 4.4em}.rows{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.rows>h2,.rows>.hd{align-self:start;position:sticky;top:130px}.rows .body{max-width:900px;margin:0}.rows .body>li,.rows .body>.row{padding:34px 0}.rows .body>:first-child{padding-top:0}.rows h3+p,.rows h3+ul{margin-top:12px}.nums>li{grid-template-columns:84px 1fr}.nums>li:before{font-size:84px}.qs summary{padding:26px 0}.qs details:first-child summary{padding-top:0}.qs summary:after{font-size:54px}.qs .ans{padding-bottom:34px}.tap ul,.tiles-ph{grid-template-columns:repeat(3,1fr);gap:64px 32px;margin-top:52px}.tap>p{margin-top:14px;font-size:26px}.go{width:72px;height:72px;bottom:18px;right:18px}.go svg{width:30px;height:30px}.tap li b{margin-top:22px;font-size:46px}.tiles-ph b{margin-top:20px;font-size:36px}.qt{max-width:21em;margin-top:8px;font-size:20px}.tiles-ph.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.desc{grid-template-columns:repeat(3,1fr)}.tiles-ph.desc.n2{grid-template-columns:repeat(2,minmax(0,560px))}.tiles-ph.odd li:first-child{grid-column:auto}.tiles-ph.desc img,.tiles-ph.odd li:first-child img{aspect-ratio:1}.tiles-ph.n1{grid-template-columns:minmax(0,760px)}.tiles-ph.n1 img{aspect-ratio:4/3}.bars b{font-size:32px}.bars i{height:26px}.bars a{grid-template-columns:7em 1fr 4.6em 9em}.bars small{color:var(--mute);font-size:17px;display:block}.hd p{margin-top:18px}.tiles-ph.n4{grid-template-columns:repeat(4,1fr);gap:28px}.tiles-ph.n4 b{font-size:30px}.tiles-ph.n4 .go{width:60px;height:60px}.pick{margin:0}.pick a{padding:22px 0}.pick .n{font-size:44px}.pick .t{font-size:20px}.pick .go{width:60px;height:60px}.said{padding-top:120px;padding-bottom:120px}.said blockquote{max-width:17em;font-size:clamp(50px,4.7vw,84px);line-height:1}.said figcaption{margin-top:24px;font-size:21px}.source-line{font-size:17px}}@media (width<=359px){.top .brand i{display:none}}@media (width>=1240px){.header-nav{gap:clamp(18px,1.9vw,34px);margin-left:auto;display:flex}.header-nav a{white-space:nowrap;align-items:center;min-height:44px;font-size:18px;font-weight:600;text-decoration:none;display:flex}.header-nav a:hover,.header-nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:8px;text-decoration-thickness:3px}.menu{display:none}}@media (width>=1600px){.tr i{display:inline}}@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}.top{view-transition-name:top}.hero .shane{view-transition-name:shane}::view-transition-group(*){animation-duration:.22s}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}\n.home h1{font-size:clamp(50px,14.6vw,64px)}.home .h1s{font:600 17px/1.3 var(--i);text-transform:none;margin-bottom:12px;display:block}.home .act{margin-top:24px}.van{top:calc(100% + 22px);left:var(--pad);--w:min(36.6vw,190px);position:absolute}.van p{z-index:2;margin-top:12px;font-size:16px;line-height:1.3;position:relative}.van li{font:700 calc(var(--w)/var(--k))/.72 var(--d);text-transform:uppercase;white-space:nowrap;margin-bottom:min(2.4vw,12px)}.van b{font-weight:700;position:relative;top:-.05em}.van .a{--k:2.4}.van .b{--k:5.8}.van .c{--k:3.7}.van .d{--k:7.3}.van .e{--k:3.71}.van .f{--k:5.4;width:var(--w);align-items:center;gap:.4em;display:flex}.van .f:before,.van .f:after{content:\"\";background:var(--red);flex:1;height:3px}.van i{font-style:normal}.van span{white-space:nowrap;display:block}.ask{background:var(--white)}.ask h2,.tap h2{font-size:clamp(46px,13vw,60px)}.ask ol{margin-top:20px}.ask ol+ol{margin:0}.ask li{border-bottom:1px solid var(--line);padding:26px 0}.ask ol+ol li:last-child{border:0;padding-bottom:0}.ask h3{font-size:32px;line-height:1}.ask p,.ask blockquote{margin-top:10px;font-size:20px;line-height:1.45}.ask .ph{white-space:nowrap;font-weight:700}.ask p a{margin:-10px 0;padding:10px 0;display:inline-block}.ask cite{color:var(--mute);margin-top:6px;font-size:16px;font-style:normal;display:block}.ask .who li{justify-content:space-between;align-items:center;gap:16px;padding:18px 0;display:flex}.ask .who h3{font-size:27px}.ask .who p{white-space:nowrap;font:700 34px/1 var(--d);text-transform:uppercase;margin:0}.ask .who .no p{font-size:28px}.ask .who .pic{grid-template-columns:1fr auto;display:grid}.pic picture{margin:4px calc(var(--pad)*-1) 6px;grid-column:1/-1}.pic img{width:100%}.ask small{font:400 17px/1.4 var(--i);text-transform:none;color:var(--mute);margin-top:4px;display:block}.ask small a{margin:-8px 0 -12px;padding:12px 0;display:inline-block}@media (width>=960px){.home h1{font-size:clamp(76px,7.6vw,132px)}.home .h1s{margin-bottom:18px;font-size:24px}.home .act{margin-top:40px}.van{--h:max(40px,min(4.3vw,7.2svh,72px));margin-top:52px;position:static}.van ul{grid-template:repeat(2,var(--h))/max-content max-content;row-gap:calc(var(--h)*.3);width:max-content;display:grid}.van li{font-size:calc(var(--h)*var(--k));margin:0}.van .a{--k:1.43;grid-area:1/1}.van .b{--k:.478;grid-area:1/2;justify-self:end}.van .c{--k:.75;grid-area:1/2;place-self:end}.van .d{--k:.43;grid-area:2/1}.van .e{--k:.846;grid-area:2/1;align-self:end}.van .f{--k:1.36;grid-area:2/2;justify-self:end;width:auto;display:block}.van .f:before,.van .f:after{content:none}.van .b,.van .c{margin-left:calc(var(--h)*.3)}.van .f{margin-left:calc(var(--h)*-.93)}.van p{margin-top:20px;font-size:20px}.van span{display:inline}.tap h2,.ask h2{font-size:clamp(64px,6vw,104px)}.ask{grid-template-columns:1fr 1.5fr;gap:7vw;display:grid}.ask h2{align-self:start;position:sticky;top:130px}.ask ol{margin:0}.ask li{padding:40px 0}.ask h3{font-size:clamp(42px,3.7vw,64px)}.ask p,.ask blockquote{margin-top:14px;font-size:26px}.ask cite{margin-top:8px;font-size:19px}.ask .who li{padding:26px 0}.ask .who li:first-child{padding-top:0}.ask .who h3{font-size:clamp(36px,3.2vw,56px)}.ask .who p{font-size:clamp(46px,4.4vw,76px)}.ask .who .no p{font-size:clamp(36px,3.4vw,58px)}.pic picture{margin:10px 0 14px}.pic img{border-radius:6px}.ask small{font-size:20px}}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}}],"serverLike":false,"middlewareMode":"classic","site":"https://irving1211.github.io","base":"/sm-look-d8b66ef9/","trailingSlash":"always","compressHTML":"jsx","componentMetadata":[["D:/AgenticHub/projects/smeredith-next/src/pages/index.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[o1].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[o2].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[o3].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[o4].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[o5].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/404.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/about.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/areas/[town].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/commercial.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/contact.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/contact/thanks.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/heating.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/privacy.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/service-area.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/services/[slug].astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/services/index.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/work.astro",{"propagation":"none","containsHead":true}],["D:/AgenticHub/projects/smeredith-next/src/pages/work/[slug].astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"astro/entrypoints/prerender":"prerender-entry.C6p9izdH.mjs","\u0000virtual:astro:page:src/pages/404@_@astro":"chunks/404_BPD5_Xfo.mjs","\u0000virtual:astro:page:src/pages/review/[...compare]@_@astro":"chunks/_.._CHJBPCOQ.mjs","\u0000noop-middleware":"chunks/_noop-middleware_D5dhqGDj.mjs","\u0000virtual:astro:page:src/pages/review/[o1]@_@astro":"chunks/_o1__D01w6oq9.mjs","\u0000virtual:astro:page:src/pages/review/[o2]@_@astro":"chunks/_o2__B0x11fkN.mjs","\u0000virtual:astro:page:src/pages/review/[o3]@_@astro":"chunks/_o3__Dk9NzEHK.mjs","\u0000virtual:astro:page:src/pages/review/[o4]@_@astro":"chunks/_o4__DbKe8nAM.mjs","\u0000virtual:astro:page:src/pages/review/[o5]@_@astro":"chunks/_o5__BPLo4ZFr.mjs","\u0000virtual:astro:page:src/pages/services/[slug]@_@astro":"chunks/_slug__CTnUqalE.mjs","\u0000virtual:astro:page:src/pages/work/[slug]@_@astro":"chunks/_slug__CZgEnDQR.mjs","\u0000virtual:astro:page:src/pages/areas/[town]@_@astro":"chunks/_town__D2_OrOeW.mjs","\u0000virtual:astro:server-island-manifest":"chunks/_virtual_astro_server-island-manifest_BhTW5IeR.mjs","\u0000virtual:astro:session-driver":"chunks/_virtual_astro_session-driver_BWWe3pKI.mjs","\u0000virtual:astro:page:src/pages/about@_@astro":"chunks/about_TFF1WGgL.mjs","\u0000virtual:astro:page:src/pages/data/area-map.svg@_@ts":"chunks/area-map_CjiZVBEi.mjs","\u0000virtual:astro:page:src/pages/commercial@_@astro":"chunks/commercial_DPO3aapx.mjs","\u0000virtual:astro:page:src/pages/contact@_@astro":"chunks/contact_oCXnwC27.mjs","\u0000virtual:astro:page:src/pages/ai/faq.json@_@ts":"chunks/faq_DZ78dFKR.mjs","\u0000virtual:astro:page:src/pages/feed.xml@_@ts":"chunks/feed_u7PArLnp.mjs","\u0000virtual:astro:page:src/pages/heating@_@astro":"chunks/heating_BIJbon7m.mjs","\u0000virtual:astro:page:src/pages/services/index@_@astro":"chunks/index_BbIqRn_k.mjs","\u0000virtual:astro:page:src/pages/index@_@astro":"chunks/index_DEmkHrWJ.mjs","\u0000virtual:astro:page:src/pages/llms-full.txt@_@ts":"chunks/llms-full_m0Ar8X29.mjs","\u0000virtual:astro:page:src/pages/llms.txt@_@ts":"chunks/llms_Brq2gDPG.mjs","\u0000virtual:astro:actions/noop-entrypoint":"chunks/noop-entrypoint_CxXy0p4B.mjs","\u0000virtual:astro:page:src/pages/privacy@_@astro":"chunks/privacy_CT6rTkJR.mjs","\u0000virtual:astro:page:src/pages/service-area@_@astro":"chunks/service-area_Cj7YGs4A.mjs","\u0000virtual:astro:page:src/pages/ai/service.json@_@ts":"chunks/service_Dbdg78gE.mjs","\u0000virtual:astro:page:src/pages/sitemap.xml@_@ts":"chunks/sitemap_CiYiUPBK.mjs","\u0000virtual:astro:page:src/pages/ai/summary.json@_@ts":"chunks/summary_BXVoaA1U.mjs","\u0000virtual:astro:page:src/pages/contact/thanks@_@astro":"chunks/thanks_BD70CO-x.mjs","\u0000virtual:astro:page:src/pages/work@_@astro":"chunks/work_kt7ehFrj.mjs","D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroReveal.astro?astro&type=script&index=0&lang.ts":"_astro/HeroReveal.astro_astro_type_script_index_0_lang.D5Dt_iu2.js","D:/AgenticHub/projects/smeredith-next/src/components/LiveReviews.astro?astro&type=script&index=0&lang.ts":"_astro/LiveReviews.astro_astro_type_script_index_0_lang.DLCAsVl2.js","D:/AgenticHub/projects/smeredith-next/src/components/ServiceAreaChecker.astro?astro&type=script&index=0&lang.ts":"_astro/ServiceAreaChecker.astro_astro_type_script_index_0_lang.FCYvg27C.js","D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro?astro&type=script&index=0&lang.ts":"_astro/_...compare_.astro_astro_type_script_index_0_lang.DsyWqJwj.js","D:/AgenticHub/projects/smeredith-next/src/pages/work.astro?astro&type=script&index=0&lang.ts":"_astro/work.astro_astro_type_script_index_0_lang.Hnf0RbSd.js","D:/AgenticHub/projects/smeredith-next/src/lib/zip-coverage.js":"_astro/zip-coverage.C1ft-0Jl.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["D:/AgenticHub/projects/smeredith-next/src/components/heroes/HeroReveal.astro?astro&type=script&index=0&lang.ts","document.querySelectorAll(`[data-reveal]`).forEach(e=>{let t=e.querySelector(`[data-reveal-range]`);e.classList.add(`is-live`),t.addEventListener(`input`,()=>{e.classList.add(`is-touched`),e.style.setProperty(`--pos`,`${t.value}%`)})});"],["D:/AgenticHub/projects/smeredith-next/src/components/LiveReviews.astro?astro&type=script&index=0&lang.ts","var e=(e,t)=>window.smTrack?.(e,t),t=document.querySelector(`[data-live-reviews]`);if(t){let n=t.querySelector(`[data-live-grid]`),r=t.querySelector(`[data-live-meta]`),i=!1,a=e=>{for(let t of e.reviews){let e=document.createElement(`article`);e.className=`live-card`;let r=document.createElement(`div`);r.className=`live-stars`,r.setAttribute(`role`,`img`),r.setAttribute(`aria-label`,`${t.stars} out of 5 stars`),r.textContent=`★`.repeat(t.stars)+`☆`.repeat(5-t.stars);let i=document.createElement(`blockquote`);i.textContent=t.text;let a=document.createElement(`cite`),o=t.date?new Date(`${t.date}T12:00:00`).toLocaleDateString(`en-US`,{month:`short`,year:`numeric`}):``;a.textContent=`— ${t.name}${o?` · ${o}`:``} · Google review`,e.append(r,i,a),n.append(e)}typeof e.averageRating==`number`&&typeof e.totalReviewCount==`number`?r.textContent=`${e.averageRating.toFixed(1)} out of 5 from ${e.totalReviewCount} reviews on Google`:r.hidden=!0,t.hidden=!1;let i=document.querySelector(`[data-curated]`);if(i&&!document.querySelector(`.curated-h`)){let e=document.createElement(`h3`);e.className=`curated-h`,e.textContent=`More from Shane’s customers (hand-picked excerpts)`,i.before(e)}},o=async()=>{if(!i){i=!0;try{let n=await fetch(t.dataset.endpoint||`/api/reviews`,{headers:{Accept:`application/json`}}),r=n.ok?await n.json():null;r&&r.status===`ok`&&Array.isArray(r.reviews)&&r.reviews.length?(a(r),e(`reviews_live`,{result:`ok`})):e(`reviews_live`,{result:`unavailable`,reason:String(r&&r.reason||`bad_response`).slice(0,30)})}catch{e(`reviews_live`,{result:`unavailable`,reason:`network`})}}},s=document.getElementById(`reviews`);if(s&&`IntersectionObserver`in window){let e=new IntersectionObserver(t=>{t.some(e=>e.isIntersecting)&&(e.disconnect(),o())},{rootMargin:`200px 0px`});e.observe(s)}else o()}"],["D:/AgenticHub/projects/smeredith-next/src/pages/review/[...compare].astro?astro&type=script&index=0&lang.ts","var e=()=>document.querySelectorAll(`.viewport.desktop`).forEach(e=>e.style.setProperty(`--s`,String(e.clientWidth/1280)));e(),window.addEventListener(`resize`,e,{passive:!0}),document.querySelectorAll(`[data-replay]`).forEach(e=>{e.addEventListener(`click`,()=>{e.closest(`section`)?.querySelectorAll(`[data-frame]`).forEach(e=>{e.src=e.src})})});"],["D:/AgenticHub/projects/smeredith-next/src/pages/work.astro?astro&type=script&index=0&lang.ts","var e=document.getElementById(`lightbox`);if(e&&typeof e.showModal==`function`){let t=document.createElement(`img`);t.className=`lb-img`,t.alt=``,e.querySelector(`.lb-stage`).append(t);let n=e.querySelector(`.lb-cap`),r=e.querySelector(`.lb-prev`),i=e.querySelector(`.lb-next`),a=[],o=0,s=null,c=e=>{o=(e+a.length)%a.length;let r=a[o],i=r.querySelector(`img`);t.src=r.href,t.alt=i.alt,n.textContent=a.length>1?`${i.alt} (${o+1} of ${a.length})`:i.alt};document.addEventListener(`click`,t=>{let n=t.target.closest(`a[data-lightbox]`);n&&(t.preventDefault(),s=n,a=[...n.closest(`.job-media`).querySelectorAll(`a[data-lightbox]`)],r.hidden=i.hidden=a.length<2,c(a.indexOf(n)),e.showModal())}),r.addEventListener(`click`,()=>c(o-1)),i.addEventListener(`click`,()=>c(o+1)),e.querySelector(`.lb-close`).addEventListener(`click`,()=>e.close()),e.addEventListener(`click`,t=>{t.target===e&&e.close()}),e.addEventListener(`keydown`,e=>{e.key===`ArrowLeft`&&a.length>1&&c(o-1),e.key===`ArrowRight`&&a.length>1&&c(o+1)}),e.addEventListener(`close`,()=>{t.removeAttribute(`src`),s?.focus()})}"]],"assets":["/sm-look-d8b66ef9/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2","/sm-look-d8b66ef9/_astro/barlow-condensed-latin-700-normal.v1xN8_Wq.woff2","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/404.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/about/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/ai/faq.json","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/ai/service.json","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/ai/summary.json","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/commercial/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/contact/thanks/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/contact/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/data/area-map.svg","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/feed.xml","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/heating/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/llms-full.txt","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/llms.txt","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/privacy/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/service-area/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/services/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/sitemap.xml","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/work/index.html","/sm-look-d8b66ef9/file:///D:/AgenticHub/projects/smeredith-next-qa/pv-2100/index.html"],"buildFormat":"directory","checkOrigin":false,"actionBodySizeLimit":1048576,"serverIslandBodySizeLimit":1048576,"allowedDomains":[],"key":"L9nAvgYUVa6vjoUENOkXl2f8VT3If0fwhMa8G3+Rnws=","image":{},"devToolbar":{"enabled":false,"debugInfoOutput":""},"logLevel":"info","shouldInjectCspMetaTags":false});
var manifestRoutes = _manifest.routes;
var manifest = Object.assign(_manifest, {
	renderers,
	actions: () => import("./chunks/noop-entrypoint_CxXy0p4B.mjs"),
	middleware: () => import("./chunks/_noop-middleware_D5dhqGDj.mjs"),
	sessionDriver: () => import("./chunks/_virtual_astro_session-driver_BWWe3pKI.mjs"),
	serverIslandMappings: () => import("./chunks/_virtual_astro_server-island-manifest_BhTW5IeR.mjs"),
	routes: manifestRoutes,
	pageMap
});
// node_modules/astro/dist/vite-plugin-scripts/index.js
var SCRIPT_ID_PREFIX = `astro:scripts/`;
`${SCRIPT_ID_PREFIX}`;
var PAGE_SCRIPT_ID = `${SCRIPT_ID_PREFIX}page.js`;
// node_modules/astro/dist/core/redirects/component.js
var RedirectComponentInstance = { default() {
	return new Response(null, { status: 301 });
} };
var RedirectSinglePageBuiltModule = {
	page: () => Promise.resolve(RedirectComponentInstance),
	onRequest: (_, next) => next()
};
// node_modules/astro/dist/assets/utils/getAssetsPrefix.js
function getAssetsPrefix(fileExtension, assetsPrefix) {
	let prefix = "";
	if (!assetsPrefix) prefix = "";
	else if (typeof assetsPrefix === "string") prefix = assetsPrefix;
	else prefix = assetsPrefix[fileExtension.slice(1)] || assetsPrefix.fallback;
	return prefix;
}
// node_modules/@astrojs/internal-helpers/dist/path.js
function appendForwardSlash(path) {
	return path.endsWith("/") ? path : path + "/";
}
function prependForwardSlash(path) {
	return path[0] === "/" ? path : "/" + path;
}
var MANY_LEADING_SLASHES = /^\/{2,}/;
function collapseDuplicateLeadingSlashes(path) {
	if (!path) return path;
	return path.replace(MANY_LEADING_SLASHES, "/");
}
var MANY_SLASHES = /\/{2,}/g;
function collapseDuplicateSlashes(path) {
	if (!path) return path;
	return path.replace(MANY_SLASHES, "/");
}
var MANY_TRAILING_SLASHES = /\/{2,}$/g;
function collapseDuplicateTrailingSlashes(path, trailingSlash) {
	if (!path) return path;
	return path.replace(MANY_TRAILING_SLASHES, trailingSlash ? "/" : "") || "/";
}
function removeTrailingForwardSlash(path) {
	return path.endsWith("/") ? path.slice(0, path.length - 1) : path;
}
function removeLeadingForwardSlash(path) {
	return path.startsWith("/") ? path.substring(1) : path;
}
function trimSlashes(path) {
	return path.replace(/^\/|\/$/g, "");
}
function isString(path) {
	return typeof path === "string" || path instanceof String;
}
var INTERNAL_PREFIXES = /* @__PURE__ */ new Set([
	"/_",
	"/@",
	"/.",
	"//"
]);
var JUST_SLASHES = /^\/{2,}$/;
function isInternalPath(path) {
	const prefix = path.slice(0, 2).replace(/\\/g, "/");
	return INTERNAL_PREFIXES.has(prefix) && !JUST_SLASHES.test(path);
}
function joinPaths(...paths) {
	return paths.filter(isString).map((path, i) => {
		if (i === 0) return removeTrailingForwardSlash(path);
		else if (i === paths.length - 1) return removeLeadingForwardSlash(path);
		else return trimSlashes(path);
	}).join("/");
}
function slash(path) {
	return path.replace(/\\/g, "/");
}
function fileExtension(path) {
	const ext = path.split(".").pop();
	return ext !== path ? `.${ext}` : "";
}
function stripRequestBase(pathname, base) {
	pathname = collapseDuplicateLeadingSlashes(pathname);
	const baseWithoutTrailingSlash = removeTrailingForwardSlash(base);
	if (pathname === baseWithoutTrailingSlash) return "/";
	if (pathname.startsWith(baseWithoutTrailingSlash + "/")) return pathname.slice(baseWithoutTrailingSlash.length);
	return pathname;
}
var WITH_FILE_EXT = /\/[^/]+\.\w+$/;
function hasFileExtension(path) {
	return WITH_FILE_EXT.test(path);
}
// node_modules/astro/dist/core/render/ssr-element.js
var URL_PARSE_BASE = "https://astro.build";
function splitAssetPath(path) {
	const parsed = new URL(path, URL_PARSE_BASE);
	return {
		pathname: !URL.canParse(path) && !path.startsWith("/") ? parsed.pathname.slice(1) : parsed.pathname,
		suffix: `${parsed.search}${parsed.hash}`
	};
}
function appendQueryParams(path, queryParams) {
	const queryString = queryParams.toString();
	if (!queryString) return path;
	const hashIndex = path.indexOf("#");
	const basePath = hashIndex === -1 ? path : path.slice(0, hashIndex);
	const hash = hashIndex === -1 ? "" : path.slice(hashIndex);
	return `${basePath}${basePath.includes("?") ? "&" : "?"}${queryString}${hash}`;
}
function createAssetLink(href, base, assetsPrefix, queryParams) {
	const { pathname, suffix } = splitAssetPath(href);
	let url = "";
	if (assetsPrefix) url = joinPaths(getAssetsPrefix(fileExtension(pathname), assetsPrefix), slash(pathname)) + suffix;
	else if (base) url = prependForwardSlash(joinPaths(base, slash(pathname))) + suffix;
	else url = href;
	if (queryParams) url = appendQueryParams(url, queryParams);
	return url;
}
function createStylesheetElement(stylesheet, base, assetsPrefix, queryParams) {
	if (stylesheet.type === "inline") return {
		props: {},
		children: stylesheet.content
	};
	else return {
		props: {
			rel: "stylesheet",
			href: createAssetLink(stylesheet.src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
function createStylesheetElementSet(stylesheets, base, assetsPrefix, queryParams) {
	return new Set(stylesheets.map((s) => createStylesheetElement(s, base, assetsPrefix, queryParams)));
}
function createModuleScriptElement(script, base, assetsPrefix, queryParams) {
	if (script.type === "external") return createModuleScriptElementWithSrc(script.value, base, assetsPrefix, queryParams);
	else return {
		props: { type: "module" },
		children: script.value
	};
}
function createModuleScriptElementWithSrc(src, base, assetsPrefix, queryParams) {
	return {
		props: {
			type: "module",
			src: createAssetLink(src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
// node_modules/astro/dist/core/manifest/memo.js
function createManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	return {
		get(manifest) {
			if (cache.has(manifest)) return cache.get(manifest);
			const value = derive(manifest);
			cache.set(manifest, value);
			return value;
		},
		has(manifest) {
			return cache.has(manifest);
		},
		set(manifest, value) {
			cache.set(manifest, value);
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
function createAsyncManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	return {
		get(manifest) {
			let promise = cache.get(manifest);
			if (!promise) {
				promise = derive(manifest);
				cache.set(manifest, promise);
				promise.catch(() => {
					if (cache.get(manifest) === promise) cache.delete(manifest);
				});
			}
			return promise;
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
// node_modules/astro/dist/core/request-body.js
async function readBodyWithLimit(request, limit) {
	const contentLengthHeader = request.headers.get("content-length");
	if (contentLengthHeader) {
		const contentLength = Number.parseInt(contentLengthHeader, 10);
		if (Number.isFinite(contentLength) && contentLength > limit) throw new BodySizeLimitError(limit);
	}
	if (!request.body) return /* @__PURE__ */ new Uint8Array();
	const reader = request.body.getReader();
	const chunks = [];
	let received = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		if (value) {
			received += value.byteLength;
			if (received > limit) throw new BodySizeLimitError(limit);
			chunks.push(value);
		}
	}
	const buffer = new Uint8Array(received);
	let offset = 0;
	for (const chunk of chunks) {
		buffer.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return buffer;
}
var BodySizeLimitError = class extends Error {
	limit;
	constructor(limit) {
		super(`Request body exceeds the configured limit of ${limit} bytes`);
		this.name = "BodySizeLimitError";
		this.limit = limit;
	}
};
// node_modules/astro/dist/core/routing/pattern.js
function getPattern(segments, base, addTrailingSlash) {
	const pathname = segments.map((segment) => {
		if (segment.length === 1 && segment[0].spread) return "(?:\\/(.*?))?";
		else return "\\/" + segment.map((part) => {
			if (part.spread) return "(.*?)";
			else if (part.dynamic) return "([^/]+?)";
			else return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}).join("");
	}).join("");
	const trailing = addTrailingSlash && segments.length ? getTrailingSlashPattern(addTrailingSlash) : "$";
	let initial = "\\/";
	if (addTrailingSlash === "never" && base !== "/" && pathname !== "") initial = "";
	return new RegExp(`^${pathname || initial}${trailing}`);
}
function getTrailingSlashPattern(addTrailingSlash) {
	if (addTrailingSlash === "always") return "\\/$";
	if (addTrailingSlash === "never") return "$";
	return "\\/?$";
}
// node_modules/astro/dist/core/server-islands/endpoint.js
var SERVER_ISLAND_ROUTE = "/_server-islands/[name]";
var SERVER_ISLAND_COMPONENT = "_server-islands.astro";
function badRequest(reason) {
	return new Response(null, {
		status: 400,
		statusText: "Bad request: " + reason
	});
}
var DEFAULT_BODY_SIZE_LIMIT = 1048576;
async function getRequestData(request, bodySizeLimit = DEFAULT_BODY_SIZE_LIMIT) {
	switch (request.method) {
		case "GET": {
			const params = new URL(request.url).searchParams;
			if (!params.has("s") || !params.has("e") || !params.has("p")) return badRequest("Missing required query parameters.");
			const encryptedSlots = params.get("s");
			return {
				encryptedComponentExport: params.get("e"),
				encryptedProps: params.get("p"),
				encryptedSlots
			};
		}
		case "POST": try {
			const body = await readBodyWithLimit(request, bodySizeLimit);
			const raw = new TextDecoder().decode(body);
			const data = JSON.parse(raw);
			if (Object.hasOwn(data, "slots") && typeof data.slots === "object") return badRequest("Plaintext slots are not allowed. Slots must be encrypted.");
			if (Object.hasOwn(data, "componentExport") && typeof data.componentExport === "string") return badRequest("Plaintext componentExport is not allowed. componentExport must be encrypted.");
			return data;
		} catch (e) {
			if (e instanceof BodySizeLimitError) return new Response(null, {
				status: 413,
				statusText: e.message
			});
			if (e instanceof SyntaxError) return badRequest("Request format is invalid.");
			throw e;
		}
		default: return new Response(null, { status: 405 });
	}
}
function createEndpoint(manifest) {
	const page = async (result) => {
		const params = result.params;
		if (!params.name) return new Response(null, {
			status: 400,
			statusText: "Bad request"
		});
		const componentId = params.name;
		const data = await getRequestData(result.request, manifest.serverIslandBodySizeLimit);
		if (data instanceof Response) return data;
		let imp = (await (await manifest.serverIslandMappings?.())?.serverIslandMap)?.get(componentId);
		if (!imp) return new Response(null, {
			status: 404,
			statusText: "Not found"
		});
		const key = await manifest.key;
		let componentExport;
		try {
			componentExport = await decryptString(key, data.encryptedComponentExport, `export:${componentId}`);
		} catch (_e) {
			return badRequest("Encrypted componentExport value is invalid.");
		}
		const encryptedProps = data.encryptedProps;
		let props = {};
		if (encryptedProps !== "") try {
			const propString = await decryptString(key, encryptedProps, `props:${componentId}`);
			props = JSON.parse(propString);
		} catch (_e) {
			return badRequest("Encrypted props value is invalid.");
		}
		let decryptedSlots = {};
		const encryptedSlots = data.encryptedSlots;
		if (encryptedSlots !== "") try {
			const slotsString = await decryptString(key, encryptedSlots, `slots:${componentId}`);
			decryptedSlots = JSON.parse(slotsString);
		} catch (_e) {
			return badRequest("Encrypted slots value is invalid.");
		}
		let Component = (await imp())[componentExport];
		const slots = {};
		for (const prop in decryptedSlots) slots[prop] = createSlotValueFromString(decryptedSlots[prop]);
		result.response.headers.set("X-Robots-Tag", "noindex");
		if (isAstroComponentFactory(Component)) {
			const ServerIsland = Component;
			Component = function(...args) {
				return ServerIsland.apply(this, args);
			};
			Object.assign(Component, ServerIsland);
			Component.propagation = "self";
		}
		result._metadata.routeHasPropagation = true;
		const renderPropagatedHead = () => markHTMLString(result._metadata.extraHead.join(""));
		return renderTemplate`${renderPropagatedHead}${renderComponent(result, "Component", Component, props, slots)}`;
	};
	page.isAstroComponentFactory = true;
	return {
		default: page,
		partial: true
	};
}
// node_modules/astro/dist/template/4xx.js
function template({ title, pathname, statusCode = 404, tabTitle, body }) {
	return `<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8">
		<title>${tabTitle}</title>
		<style>
			:root {
				--gray-10: hsl(258, 7%, 10%);
				--gray-20: hsl(258, 7%, 20%);
				--gray-30: hsl(258, 7%, 30%);
				--gray-40: hsl(258, 7%, 40%);
				--gray-50: hsl(258, 7%, 50%);
				--gray-60: hsl(258, 7%, 60%);
				--gray-70: hsl(258, 7%, 70%);
				--gray-80: hsl(258, 7%, 80%);
				--gray-90: hsl(258, 7%, 90%);
				--black: #13151A;
				--accent-light: #E0CCFA;
			}

			* {
				box-sizing: border-box;
			}

			html {
				background: var(--black);
				color-scheme: dark;
				accent-color: var(--accent-light);
			}

			body {
				background-color: var(--gray-10);
				color: var(--gray-80);
				font-family: ui-monospace, Menlo, Monaco, "Cascadia Mono", "Segoe UI Mono", "Roboto Mono", "Oxygen Mono", "Ubuntu Monospace", "Source Code Pro", "Fira Mono", "Droid Sans Mono", "Courier New", monospace;
				line-height: 1.5;
				margin: 0;
			}

			a {
				color: var(--accent-light);
			}

			.center {
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				height: 100vh;
				width: 100vw;
			}

			h1 {
				margin-bottom: 8px;
				color: white;
				font-family: system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
				font-weight: 700;
				margin-top: 1rem;
				margin-bottom: 0;
			}

			.statusCode {
				color: var(--accent-light);
			}

			.astro-icon {
				height: 124px;
				width: 124px;
			}

			pre, code {
				padding: 2px 8px;
				background: rgba(0,0,0, 0.25);
				border: 1px solid rgba(255,255,255, 0.25);
				border-radius: 4px;
				font-size: 1.2em;
				margin-top: 0;
				max-width: 60em;
			}
		</style>
	</head>
	<body>
		<main class="center">
			<svg class="astro-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="80" viewBox="0 0 64 80" fill="none"> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="white"/> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="url(#paint0_linear_738_686)"/> <path d="M0 51.6401C0 51.6401 10.6488 46.4654 21.3274 46.4654L29.3786 21.6102C29.6801 20.4082 30.5602 19.5913 31.5538 19.5913C32.5474 19.5913 33.4275 20.4082 33.7289 21.6102L41.7802 46.4654C54.4274 46.4654 63.1076 51.6401 63.1076 51.6401C63.1076 51.6401 45.0197 2.48776 44.9843 2.38914C44.4652 0.935933 43.5888 0 42.4073 0H20.7022C19.5206 0 18.6796 0.935933 18.1251 2.38914C18.086 2.4859 0 51.6401 0 51.6401Z" fill="white"/> <defs> <linearGradient id="paint0_linear_738_686" x1="31.554" y1="75.4423" x2="39.7462" y2="48.376" gradientUnits="userSpaceOnUse"> <stop stop-color="#D83333"/> <stop offset="1" stop-color="#F041FF"/> </linearGradient> </defs> </svg>
			<h1>${statusCode ? `<span class="statusCode">${statusCode}: </span> ` : ""}<span class="statusMessage">${title}</span></h1>
			${body || `
				<pre>Path: ${escape(pathname)}</pre>
			`}
			</main>
	</body>
</html>`;
}
// node_modules/astro/dist/core/routing/internal/astro-designed-error-pages.js
var DEFAULT_404_ROUTE = {
	component: DEFAULT_404_COMPONENT,
	params: [],
	pattern: /^\/404\/?$/,
	prerender: false,
	pathname: "/404",
	segments: [[{
		content: "404",
		dynamic: false,
		spread: false
	}]],
	type: "page",
	route: "/404",
	fallbackRoutes: [],
	isIndex: false,
	origin: "internal",
	distURL: []
};
async function default404Page({ pathname }) {
	return new Response(template({
		statusCode: 404,
		title: "Not found",
		tabTitle: "404: Not Found",
		pathname
	}), {
		status: 404,
		headers: { "Content-Type": "text/html" }
	});
}
default404Page.isAstroComponentFactory = true;
var default404Instance = { default: default404Page };
// node_modules/astro/dist/core/routing/default.js
function createDefaultRoutes(manifest) {
	const root = new URL(manifest.rootDir);
	return [{
		instance: default404Instance,
		matchesComponent: (filePath) => filePath.href === new URL(DEFAULT_404_COMPONENT, root).href,
		route: DEFAULT_404_ROUTE.route,
		component: DEFAULT_404_COMPONENT
	}, {
		instance: createEndpoint(manifest),
		matchesComponent: (filePath) => filePath.href === new URL(SERVER_ISLAND_COMPONENT, root).href,
		route: SERVER_ISLAND_ROUTE,
		component: SERVER_ISLAND_COMPONENT
	}];
}
var defaultRoutesMemo = createManifestMemo(createDefaultRoutes);
function getDefaultRoutes(manifest) {
	return defaultRoutesMemo.get(manifest);
}
// node_modules/astro/dist/i18n/path.js
function pathHasLocale(path, locales) {
	const segments = path.split("/").map(normalizeThePath);
	for (const segment of segments) for (const locale of locales) if (typeof locale === "string") {
		if (normalizeTheLocale(segment) === normalizeTheLocale(locale)) return true;
	} else if (segment === locale.path) return true;
	return false;
}
function normalizeTheLocale(locale) {
	return locale.replaceAll("_", "-").toLowerCase();
}
function normalizeThePath(path) {
	return path.endsWith(".html") ? path.slice(0, -5) : path;
}
// node_modules/astro/dist/i18n/error-routes.js
function isLocalizedErrorRoute(route, status, locales) {
	if (!locales) return false;
	const suffix = `/${status}`;
	if (!route.endsWith(suffix)) return false;
	const localeSegment = route.slice(0, -suffix.length);
	if (!localeSegment || localeSegment.includes("/", 1)) return false;
	return pathHasLocale(localeSegment, locales);
}
function getErrorRoutePath(pathname, status, routes, locales, appendTrailingSlash = false) {
	const suffix = appendTrailingSlash ? "/" : "";
	if (locales) {
		const firstSegment = pathname.split("/").find(Boolean);
		if (firstSegment && pathHasLocale(`/${firstSegment}`, locales)) {
			const localized = `/${firstSegment}/${status}`;
			if (routes.some((route) => route.route === localized)) return `${localized}${suffix}`;
		}
	}
	return `/${status}${suffix}`;
}
// node_modules/astro/dist/core/routing/helpers.js
function routeIsRedirect(route) {
	return route?.type === "redirect";
}
function routeIsFallback(route) {
	return route?.type === "fallback";
}
function getFallbackRoute(route, routeList) {
	const fallbackRoute = routeList.find((r) => {
		if (route.route === "/" && r.routeData.route === "/") return true;
		return r.routeData.fallbackRoutes.find((f) => {
			return f.route === route.route;
		});
	});
	if (!fallbackRoute) throw new Error(`No fallback route found for route ${route.route}`);
	return fallbackRoute.routeData;
}
function getCustom404Route(manifestData) {
	return manifestData.routes.find((r) => isRoute404(r.route));
}
function getCustom500Route(manifestData) {
	return manifestData.routes.find((r) => isRoute500(r.route));
}
function getDefaultStatusCode(manifest, routeData, pathname) {
	if (!routeData.pattern.test(pathname)) {
		for (const fallbackRoute of routeData.fallbackRoutes) if (fallbackRoute.pattern.test(pathname)) return 302;
	}
	const route = removeTrailingForwardSlash(routeData.route);
	const locales = manifest.i18n?.locales;
	if (isRoute404(route) || isLocalizedErrorRoute(route, 404, locales)) return 404;
	if (isRoute500(route) || isLocalizedErrorRoute(route, 500, locales)) return 500;
	return 200;
}
function routeHasHtmlExtension(route) {
	return route.segments.some((segment) => segment.some((part) => !part.dynamic && part.content.includes(".html")));
}
// node_modules/astro/dist/core/build/util.js
function shouldAppendForwardSlash(trailingSlash, buildFormat) {
	switch (trailingSlash) {
		case "always": return true;
		case "never": return false;
		case "ignore": switch (buildFormat) {
			case "directory": return true;
			case "preserve":
			case "file": return false;
		}
	}
}
// node_modules/astro/dist/core/request.js
function createRequest({ url, headers, method = "GET", body = void 0, logger, isPrerendered = false, routePattern, init }) {
	const headersObj = isPrerendered ? void 0 : headers instanceof Headers ? headers : new Headers(Object.entries(headers).filter(([name]) => !name.startsWith(":")));
	if (typeof url === "string") url = new URL(url);
	if (isPrerendered) url.search = "";
	const request = new Request(url, {
		method,
		headers: headersObj,
		body: isPrerendered ? null : body,
		...init
	});
	if (isPrerendered) {
		let _headers = request.headers;
		const { value, writable, ...headersDesc } = Object.getOwnPropertyDescriptor(request, "headers") || {};
		Object.defineProperty(request, "headers", {
			...headersDesc,
			get() {
				logger.warn(null, `\`Astro.request.headers\` was used when rendering the route \`${routePattern}'\`. \`Astro.request.headers\` is not available on prerendered pages. If you need access to request headers, make sure that the page is server-rendered using \`export const prerender = false;\` or by setting \`output\` to \`"server"\` in your Astro config to make all your pages server-rendered by default.`);
				return _headers;
			},
			set(newHeaders) {
				_headers = newHeaders;
			}
		});
	}
	return request;
}
// node_modules/astro/dist/core/util/pathname.js
var MultiLevelEncodingError = class extends Error {
	constructor() {
		super("URL encoding depth exceeded the maximum number of decode iterations");
		this.name = "MultiLevelEncodingError";
	}
};
var MAX_DECODE_ITERATIONS = 10;
function validateAndDecodePathname(pathname) {
	let decoded;
	try {
		decoded = decodeURI(pathname);
	} catch (_e) {
		throw new Error("Invalid URL encoding");
	}
	let iterations = 0;
	while (decoded !== pathname) {
		if (iterations >= MAX_DECODE_ITERATIONS) throw new MultiLevelEncodingError();
		pathname = decoded;
		try {
			decoded = decodeURI(pathname);
		} catch {
			break;
		}
		iterations++;
	}
	return decoded;
}
// node_modules/astro/dist/core/routing/rewrite.js
function findRouteToRewrite({ payload, routes, request, trailingSlash, buildFormat, base, outDir }) {
	let newUrl = void 0;
	if (payload instanceof URL) newUrl = payload;
	else if (payload instanceof Request) newUrl = new URL(payload.url);
	else newUrl = new URL(collapseDuplicateSlashes(payload), new URL(request.url).origin);
	const { pathname, resolvedUrlPathname } = normalizeRewritePathname(newUrl.pathname, base, trailingSlash, buildFormat);
	newUrl.pathname = resolvedUrlPathname;
	const decodedPathname = validateAndDecodePathname(pathname);
	if (isRoute404(decodedPathname)) {
		const errorRoute = routes.find((route) => route.route === "/404");
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	if (isRoute500(decodedPathname)) {
		const errorRoute = routes.find((route) => route.route === "/500");
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	let foundRoute;
	for (const route of routes) if (route.pattern.test(decodedPathname)) {
		if (route.params && route.params.length !== 0 && route.distURL && route.distURL.length !== 0) {
			if (!route.distURL.find((url) => url.href.replace(outDir.toString(), "").replace(/(?:\/index\.html|\.html)$/, "") === trimSlashes(pathname))) continue;
		}
		foundRoute = route;
		break;
	}
	if (foundRoute) return {
		routeData: foundRoute,
		newUrl,
		pathname: decodedPathname
	};
	else {
		const custom404 = routes.find((route) => route.route === "/404");
		if (custom404) return {
			routeData: custom404,
			newUrl,
			pathname
		};
		else return {
			routeData: DEFAULT_404_ROUTE,
			newUrl,
			pathname
		};
	}
}
function copyRequest(newUrl, oldRequest, isPrerendered, logger, routePattern) {
	const canHaveBody = oldRequest.method !== "GET" && oldRequest.method !== "HEAD";
	if (canHaveBody && oldRequest.bodyUsed) throw new AstroError(RewriteWithBodyUsed);
	return createRequest({
		url: newUrl,
		method: oldRequest.method,
		body: canHaveBody ? oldRequest.body : void 0,
		isPrerendered,
		logger,
		headers: isPrerendered ? {} : oldRequest.headers,
		routePattern,
		init: {
			referrer: oldRequest.referrer,
			referrerPolicy: oldRequest.referrerPolicy,
			mode: oldRequest.mode,
			credentials: oldRequest.credentials,
			cache: oldRequest.cache,
			redirect: oldRequest.redirect,
			integrity: oldRequest.integrity,
			signal: oldRequest.signal,
			keepalive: oldRequest.keepalive,
			duplex: "half"
		}
	});
}
function setOriginPathname(request, pathname, trailingSlash, buildFormat) {
	if (!pathname) pathname = "/";
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	let finalPathname;
	if (pathname === "/") finalPathname = "/";
	else if (shouldAppendSlash) finalPathname = appendForwardSlash(pathname);
	else finalPathname = removeTrailingForwardSlash(pathname);
	Reflect.set(request, originPathnameSymbol, encodeURIComponent(finalPathname));
}
function getOriginPathname(request) {
	const origin = Reflect.get(request, originPathnameSymbol);
	if (origin) return decodeURIComponent(origin);
	return new URL(request.url).pathname;
}
function normalizeRewritePathname(urlPathname, base, trailingSlash, buildFormat) {
	let pathname = collapseDuplicateSlashes(urlPathname);
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	if (base !== "/") {
		if (urlPathname === base || urlPathname === removeTrailingForwardSlash(base)) pathname = "/";
		else if (urlPathname.startsWith(base)) {
			pathname = shouldAppendSlash ? appendForwardSlash(urlPathname) : removeTrailingForwardSlash(urlPathname);
			pathname = pathname.slice(base.length);
		}
	}
	if (!pathname.startsWith("/") && shouldAppendSlash && urlPathname.endsWith("/")) pathname = prependForwardSlash(pathname);
	if (buildFormat === "file") pathname = pathname.replace(/\.html$/, "");
	let resolvedUrlPathname;
	if (base !== "/" && (pathname === "" || pathname === "/") && !shouldAppendSlash) resolvedUrlPathname = removeTrailingForwardSlash(base);
	else resolvedUrlPathname = joinPaths(...[base, pathname].filter(Boolean));
	return {
		pathname,
		resolvedUrlPathname
	};
}
// node_modules/astro/dist/core/build/plugins/util.js
var ASTRO_PAGE_KEY_SEPARATOR = "&";
function makePageDataKey(route, componentPath) {
	return route + ASTRO_PAGE_KEY_SEPARATOR + componentPath;
}
// node_modules/astro/dist/core/build/runtime.js
function getPageData(internals, route, component) {
	let pageData = internals.pagesByKeys.get(makePageDataKey(route, component));
	if (pageData) return pageData;
}
function cssOrder(a, b) {
	let depthA = a.depth, depthB = b.depth, orderA = a.order, orderB = b.order;
	if (orderA === -1 && orderB >= 0) return 1;
	else if (orderB === -1 && orderA >= 0) return -1;
	else if (orderA > orderB) return 1;
	else if (orderA < orderB) return -1;
	else if (depthA === -1) return -1;
	else if (depthB === -1) return 1;
	else return depthA > depthB ? -1 : 1;
}
function mergeInlineCss(acc, current) {
	const lastAdded = acc.at(acc.length - 1);
	const lastWasInline = lastAdded?.type === "inline";
	const currentIsInline = current?.type === "inline";
	if (lastWasInline && currentIsInline) {
		const currentHasImport = current.content.includes("@import");
		const lastHasImport = lastAdded.content.includes("@import");
		if (!currentHasImport && !lastHasImport) {
			const merged = {
				type: "inline",
				content: lastAdded.content + current.content
			};
			acc[acc.length - 1] = merged;
			return acc;
		}
	}
	acc.push(current);
	return acc;
}
// node_modules/astro/dist/core/build/environment.js
async function getModuleForRoute$1(manifest, route) {
	for (const defaultRoute of getDefaultRoutes(manifest)) if (route.component === defaultRoute.component) return { page: () => Promise.resolve(defaultRoute.instance) };
	let routeToProcess = route;
	if (routeIsRedirect(route)) {
		if (route.redirectRoute) routeToProcess = route.redirectRoute;
		else return RedirectSinglePageBuiltModule;
	} else if (routeIsFallback(route)) routeToProcess = getFallbackRoute(route, manifest.routes);
	if (manifest.pageMap) {
		const importComponentInstance = manifest.pageMap.get(routeToProcess.component);
		if (!importComponentInstance) throw new Error(`Unexpectedly unable to find a component instance for route ${route.route}`);
		return await importComponentInstance();
	} else if (manifest.pageModule) return manifest.pageModule;
	throw new Error("Astro couldn't find the correct page to render, probably because it wasn't correctly mapped for SSR usage. This is an internal error, please file an issue.");
}
async function getComponentByRoute$1(manifest, routeData) {
	return (await getModuleForRoute$1(manifest, routeData)).page();
}
function createBuildEnvironment() {
	let internals;
	let options;
	function getInternals() {
		if (!internals) throw new Error("No internals defined");
		return internals;
	}
	function getOptions() {
		if (!options) throw new Error("No options defined");
		return options;
	}
	function getSettings() {
		return getOptions().settings;
	}
	const resolveCache = /* @__PURE__ */ new Map();
	return {
		env: {
			name: "build",
			runtimeMode: "production",
			defaultStreaming: (manifest) => manifest.serverLike,
			async resolve(manifest, specifier) {
				if (resolveCache.has(specifier)) return resolveCache.get(specifier);
				const hashedFilePath = manifest.entryModules[specifier];
				if (typeof hashedFilePath !== "string" || hashedFilePath === "") {
					if (specifier === "astro:scripts/before-hydration.js") {
						resolveCache.set(specifier, "");
						return "";
					}
					throw new Error(`Cannot find the built path for ${specifier}`);
				}
				const assetLink = createAssetLink(hashedFilePath, manifest.base, manifest.assetsPrefix);
				resolveCache.set(specifier, assetLink);
				return assetLink;
			},
			headElements(manifest, routeData) {
				const { assetsPrefix, base } = manifest;
				const settings = getSettings();
				const buildInternals = getInternals();
				const links = /* @__PURE__ */ new Set();
				const pageBuildData = getPageData(buildInternals, routeData.route, routeData.component);
				const scripts = /* @__PURE__ */ new Set();
				const sortedCssAssets = pageBuildData?.styles.sort(cssOrder).map(({ sheet }) => sheet).reduce(mergeInlineCss, []);
				const styles = createStylesheetElementSet(sortedCssAssets ?? [], base, assetsPrefix);
				if (settings.scripts.some((script) => script.stage === "page")) {
					const hashedFilePath = buildInternals.entrySpecifierToBundleMap.get(PAGE_SCRIPT_ID);
					if (typeof hashedFilePath !== "string") throw new Error(`Cannot find the built path for ${PAGE_SCRIPT_ID}`);
					const src = createAssetLink(hashedFilePath, base, assetsPrefix);
					scripts.add({
						props: {
							type: "module",
							src
						},
						children: ""
					});
				}
				for (const script of settings.scripts) if (script.stage === "head-inline") scripts.add({
					props: {},
					children: script.content
				});
				return {
					scripts,
					styles,
					links
				};
			},
			componentMetadata() {},
			getComponentByRoute: getComponentByRoute$1,
			getModuleForRoute: getModuleForRoute$1,
			async tryRewrite(manifest, payload, request) {
				const { routeData, pathname, newUrl } = findRouteToRewrite({
					payload,
					request,
					routes: manifest.routes.map((r) => r.routeData),
					trailingSlash: manifest.trailingSlash,
					buildFormat: manifest.buildFormat,
					base: manifest.base,
					outDir: manifest.serverLike ? manifest.buildClientDir : manifest.outDir
				});
				return {
					routeData,
					componentInstance: await getComponentByRoute$1(manifest, routeData),
					newUrl,
					pathname
				};
			},
			getRenderers(manifest) {
				return manifest.renderers;
			},
			errorStrategy: "build",
			injectCspMetaTagsOnErrorPages: false,
			logRequest() {}
		},
		setInternals(value) {
			internals = value;
		},
		setOptions(value) {
			options = value;
		},
		getInternals,
		getOptions,
		getSettings
	};
}
// node_modules/@astrojs/internal-helpers/dist/remote.js
function matchPattern(url, remotePattern) {
	return matchProtocol(url, remotePattern.protocol) && matchHostname(url, remotePattern.hostname, true) && matchPort(url, remotePattern.port) && matchPathname(url, remotePattern.pathname, true);
}
function matchPort(url, port) {
	return !port || port === url.port;
}
function matchProtocol(url, protocol) {
	return !protocol || protocol === url.protocol.slice(0, -1);
}
function matchHostname(url, hostname, allowWildcard = false) {
	if (!hostname) return true;
	else if (!allowWildcard || !hostname.startsWith("*")) return hostname === url.hostname;
	else if (hostname.startsWith("**.")) {
		const slicedHostname = hostname.slice(2);
		return slicedHostname !== url.hostname && url.hostname.endsWith(slicedHostname);
	} else if (hostname.startsWith("*.")) {
		const slicedHostname = hostname.slice(1);
		if (!url.hostname.endsWith(slicedHostname)) return false;
		const subdomainWithDot = url.hostname.slice(0, -(slicedHostname.length - 1));
		return subdomainWithDot.endsWith(".") && !subdomainWithDot.slice(0, -1).includes(".");
	}
	return false;
}
function matchPathname(url, pathname, allowWildcard = false) {
	if (!pathname) return true;
	else if (!allowWildcard || !pathname.endsWith("*")) return pathname === url.pathname;
	else if (pathname.endsWith("/**")) {
		const slicedPathname = pathname.slice(0, -2);
		return slicedPathname !== url.pathname && url.pathname.startsWith(slicedPathname);
	} else if (pathname.endsWith("/*")) {
		const slicedPathname = pathname.slice(0, -1);
		if (!url.pathname.startsWith(slicedPathname)) return false;
		return url.pathname.slice(slicedPathname.length).split("/").filter(Boolean).length === 1;
	}
	return false;
}
// node_modules/astro/dist/core/app/validate-headers.js
function getFirstForwardedValue(multiValueHeader) {
	return multiValueHeader?.toString().split(",").map((e) => e.trim())[0];
}
function sanitizeHost(hostname) {
	if (!hostname) return void 0;
	if (/[/\\]/.test(hostname)) return void 0;
	return hostname;
}
function parseHost(host) {
	const parts = host.split(":");
	if (parts.length > 2) return void 0;
	return {
		hostname: parts[0],
		port: parts[1]
	};
}
function matchesAllowedDomains(hostname, protocol, port, allowedDomains) {
	const urlString = `${protocol}://${port ? `${hostname}:${port}` : hostname}`;
	if (!URL.canParse(urlString)) return false;
	const testUrl = new URL(urlString);
	return allowedDomains.some((pattern) => matchPattern(testUrl, pattern));
}
function validateHost(host, protocol, allowedDomains) {
	if (!host || host.length === 0) return void 0;
	if (!allowedDomains || allowedDomains.length === 0) return void 0;
	const sanitized = sanitizeHost(host);
	if (!sanitized) return void 0;
	const parsed = parseHost(sanitized);
	if (!parsed) return void 0;
	const { hostname, port } = parsed;
	if (matchesAllowedDomains(hostname, protocol, port, allowedDomains)) return sanitized;
}
function validateForwardedHeaders(forwardedProtocol, forwardedHost, forwardedPort, allowedDomains) {
	const result = {};
	if (forwardedProtocol) {
		if (allowedDomains && allowedDomains.length > 0) {
			if (allowedDomains.some((pattern) => pattern.protocol !== void 0)) try {
				const testUrl = new URL(`${forwardedProtocol}://example.com`);
				if (allowedDomains.some((pattern) => matchPattern(testUrl, { protocol: pattern.protocol }))) result.protocol = forwardedProtocol;
			} catch {}
			else if (/^https?$/.test(forwardedProtocol)) result.protocol = forwardedProtocol;
		}
	}
	if (forwardedPort && allowedDomains && allowedDomains.length > 0) {
		if (allowedDomains.some((pattern) => pattern.port !== void 0)) {
			if (allowedDomains.some((pattern) => pattern.port === forwardedPort)) result.port = forwardedPort;
		}
	}
	if (forwardedHost && forwardedHost.length > 0 && allowedDomains && allowedDomains.length > 0) {
		const protoForValidation = result.protocol || "https";
		const sanitized = sanitizeHost(forwardedHost);
		const parsed = sanitized ? parseHost(sanitized) : void 0;
		if (sanitized && parsed) {
			const { hostname, port: portFromHost } = parsed;
			if (matchesAllowedDomains(hostname, protoForValidation, result.port || portFromHost, allowedDomains)) result.host = sanitized;
		}
	}
	return result;
}
// node_modules/astro/dist/core/i18n/domain.js
function computePathnameFromDomain(request, url, i18n, base, trailingSlash, allowedDomains, logger, pathnameFromRequest) {
	let pathname = void 0;
	if (i18n && (i18n.strategy === "domains-prefix-always" || i18n.strategy === "domains-prefix-other-locales" || i18n.strategy === "domains-prefix-always-no-redirect")) {
		const validated = validateForwardedHeaders(getFirstForwardedValue(request.headers.get("X-Forwarded-Proto") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Host") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Port") ?? void 0), allowedDomains);
		const protocol = validated.protocol ? `${validated.protocol}:` : url.protocol;
		const requestHost = request.headers.get("Host") ?? void 0;
		const validatedRequestHost = allowedDomains?.length ? validateHost(requestHost, protocol.slice(0, -1), allowedDomains) : requestHost;
		let host = validated.host ?? validatedRequestHost;
		if (host && protocol) {
			host = host.split(":")[0];
			try {
				let locale;
				const hostAsUrl = new URL(`${protocol}//${host}`);
				for (const [domainKey, localeValue] of Object.entries(i18n.domainLookupTable)) {
					const domainKeyAsUrl = new URL(domainKey);
					if (hostAsUrl.host === domainKeyAsUrl.host && hostAsUrl.protocol === domainKeyAsUrl.protocol) {
						locale = localeValue;
						break;
					}
				}
				if (locale) {
					const requestPathname = pathnameFromRequest ?? stripRequestBase(url.pathname, base);
					pathname = prependForwardSlash(joinPaths(normalizeTheLocale(locale), requestPathname));
					if (trailingSlash === "always") pathname = appendForwardSlash(pathname);
					else if (trailingSlash === "never") pathname = removeTrailingForwardSlash(pathname);
					else if (url.pathname.endsWith("/")) pathname = appendForwardSlash(pathname);
				}
			} catch (e) {
				logger.error("router", `Astro tried to parse ${protocol}//${host} as an URL, but it threw a parsing error. Check the X-Forwarded-Host and X-Forwarded-Proto headers.`);
				logger.error("router", `Error: ${e}`);
			}
		}
	}
	return pathname;
}
// node_modules/astro/dist/core/cookies/cookies.js
var DELETED_EXPIRATION = /* @__PURE__ */ new Date(0);
var DELETED_VALUE = "deleted";
var responseSentSymbol = /* @__PURE__ */ Symbol.for("astro.responseSent");
var identity = (value) => value;
var AstroCookie = class {
	value;
	constructor(value) {
		this.value = value;
	}
	json() {
		if (this.value === void 0) throw new Error(`Cannot convert undefined to an object.`);
		return JSON.parse(this.value);
	}
	number() {
		return Number(this.value);
	}
	boolean() {
		if (this.value === "false") return false;
		if (this.value === "0") return false;
		return Boolean(this.value);
	}
};
var AstroCookies = class {
	#request;
	#requestValues;
	#outgoing;
	#consumed;
	#logger;
	constructor(request, logger) {
		this.#request = request;
		this.#requestValues = null;
		this.#outgoing = null;
		this.#consumed = false;
		this.#logger = logger;
	}
	/**
	* Astro.cookies.delete(key) is used to delete a cookie. Using this method will result
	* in a Set-Cookie header added to the response.
	* @param key The cookie to delete
	* @param options Options related to this deletion, such as the path of the cookie.
	*/
	delete(key, options) {
		this.#ensureOutgoingMap().set(key, [
			DELETED_VALUE,
			stringifySetCookie({
				...options,
				name: key,
				value: DELETED_VALUE,
				expires: DELETED_EXPIRATION,
				maxAge: void 0
			}),
			false
		]);
	}
	/**
	* Astro.cookies.get(key) is used to get a cookie value. The cookie value is read from the
	* request. If you have set a cookie via Astro.cookies.set(key, value), the value will be taken
	* from that set call, overriding any values already part of the request.
	* @param key The cookie to get.
	* @returns An object containing the cookie value as well as convenience methods for converting its value.
	*/
	get(key, options = void 0) {
		if (this.#outgoing?.has(key)) {
			let [serializedValue, , isSetValue] = this.#outgoing.get(key);
			if (isSetValue) return new AstroCookie(serializedValue);
			else return;
		}
		const decode = options?.decode ?? decodeURIComponent;
		const values = this.#ensureParsed();
		if (key in values) {
			const value = values[key];
			if (value) {
				let decodedValue;
				try {
					decodedValue = decode(value);
				} catch (_error) {
					decodedValue = value;
				}
				return new AstroCookie(decodedValue);
			}
		}
	}
	/**
	* Astro.cookies.has(key) returns a boolean indicating whether this cookie is either
	* part of the initial request or set via Astro.cookies.set(key)
	* @param key The cookie to check for.
	* @param _options This parameter is no longer used.
	* @returns
	*/
	has(key, _options) {
		if (this.#outgoing?.has(key)) {
			let [, , isSetValue] = this.#outgoing.get(key);
			return isSetValue;
		}
		return this.#ensureParsed()[key] !== void 0;
	}
	/**
	* Astro.cookies.set(key, value) is used to set a cookie's value. If provided
	* an object it will be stringified via JSON.stringify(value). Additionally you
	* can provide options customizing how this cookie will be set, such as setting httpOnly
	* in order to prevent the cookie from being read in client-side JavaScript.
	* @param key The name of the cookie to set.
	* @param value A value, either a string or other primitive or an object.
	* @param options Options for the cookie, such as the path and security settings.
	*/
	set(key, value, options) {
		if (this.#consumed) this.#logger.warn("SKIP_FORMAT", "Astro.cookies.set() was called after the cookies had already been sent to the browser.\nThis may have happened if this method was called in an imported component.\nPlease make sure that Astro.cookies.set() is only called in the frontmatter of the main page.");
		let serializedValue;
		if (typeof value === "string") serializedValue = value;
		else {
			let toStringValue = value.toString();
			if (toStringValue === Object.prototype.toString.call(value)) serializedValue = JSON.stringify(value);
			else serializedValue = toStringValue;
		}
		const { encode, ...attributes } = options ?? {};
		this.#ensureOutgoingMap().set(key, [
			serializedValue,
			stringifySetCookie({
				...attributes,
				name: key,
				value: serializedValue
			}, { encode }),
			true
		]);
		if (this.#request[responseSentSymbol]) throw new AstroError({ ...ResponseSentError });
	}
	/**
	* Merges a new AstroCookies instance into the current instance. Any new cookies
	* will be added to the current instance, overwriting any existing cookies with the same name.
	*/
	merge(cookies) {
		const outgoing = cookies.#outgoing;
		if (outgoing) for (const [key, value] of outgoing) this.#ensureOutgoingMap().set(key, value);
	}
	/**
	* Astro.cookies.header() returns an iterator for the cookies that have previously
	* been set by either Astro.cookies.set() or Astro.cookies.delete().
	* This method is primarily used by adapters to set the header on outgoing responses.
	* @returns
	*/
	*headers() {
		if (this.#outgoing == null) return;
		for (const [, value] of this.#outgoing) yield value[1];
	}
	/**
	* Marks the cookies as consumed and returns the header values.
	* After consumption, any subsequent `set()` calls will warn.
	*/
	consume() {
		this.#consumed = true;
		return this.headers();
	}
	/**
	* @deprecated Use the instance method `cookies.consume()` instead.
	* Kept for backward compatibility with adapters.
	*/
	static consume(cookies) {
		return cookies.consume();
	}
	#ensureParsed() {
		if (!this.#requestValues) this.#parse();
		if (!this.#requestValues) this.#requestValues = /* @__PURE__ */ Object.create(null);
		return this.#requestValues;
	}
	#ensureOutgoingMap() {
		if (!this.#outgoing) this.#outgoing = /* @__PURE__ */ new Map();
		return this.#outgoing;
	}
	#parse() {
		const raw = this.#request.headers.get("cookie");
		if (!raw) return;
		this.#requestValues = parseCookie(raw, { decode: identity });
	}
};
// node_modules/astro/dist/core/cookies/response.js
var astroCookiesSymbol = /* @__PURE__ */ Symbol.for("astro.cookies");
function attachCookiesToResponse(response, cookies) {
	Reflect.set(response, astroCookiesSymbol, cookies);
}
function getCookiesFromResponse(response) {
	let cookies = Reflect.get(response, astroCookiesSymbol);
	if (cookies != null) return cookies;
	else return;
}
function* getSetCookiesFromResponse(response) {
	const cookies = getCookiesFromResponse(response);
	if (!cookies) return [];
	for (const headerValue of cookies.consume()) yield headerValue;
	return [];
}
// node_modules/astro/dist/core/logger/core.js
var dateTimeFormat = new Intl.DateTimeFormat([], {
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit",
	hour12: false
});
var levels = {
	debug: 20,
	info: 30,
	warn: 40,
	error: 50,
	silent: 90
};
function log(opts, level, label, message, newLine = true) {
	const logLevel = opts.level;
	const dest = opts.destination;
	const event = {
		label,
		level,
		message,
		newLine
	};
	if (!isLogLevelEnabled(logLevel, level)) return;
	dest.write(event);
}
function isLogLevelEnabled(configuredLogLevel, level) {
	return levels[configuredLogLevel] <= levels[level];
}
function info(opts, label, message, newLine = true) {
	return log(opts, "info", label, message, newLine);
}
function warn(opts, label, message, newLine = true) {
	return log(opts, "warn", label, message, newLine);
}
function error(opts, label, message, newLine = true) {
	return log(opts, "error", label, message, newLine);
}
function debug(...args) {
	if ("_astroGlobalDebug" in globalThis) globalThis._astroGlobalDebug(...args);
}
function getEventPrefix({ level, label }) {
	const timestamp = `${dateTimeFormat.format(/* @__PURE__ */ new Date())}`;
	const prefix = [];
	if (level === "error" || level === "warn") {
		prefix.push(colors.bold(timestamp));
		prefix.push(`[${level.toUpperCase()}]`);
	} else prefix.push(timestamp);
	if (label) prefix.push(`[${label}]`);
	if (level === "error") return colors.red(prefix.join(" "));
	if (level === "warn") return colors.yellow(prefix.join(" "));
	if (prefix.length === 1) return colors.dim(prefix[0]);
	return colors.dim(prefix[0]) + " " + colors.blue(prefix.splice(1).join(" "));
}
var AstroLogger = class {
	options;
	constructor(options) {
		this.options = options;
	}
	info(label, message, newLine = true) {
		info(this.options, label, message, newLine);
	}
	warn(label, message, newLine = true) {
		warn(this.options, label, message, newLine);
	}
	error(label, message, newLine = true) {
		error(this.options, label, message, newLine);
	}
	debug(label, ...messages) {
		debug(label, ...messages);
	}
	level() {
		return this.options.level;
	}
	forkIntegrationLogger(label) {
		return new AstroIntegrationLogger(this.options, label);
	}
	setDestination(destination) {
		this.options.destination = destination;
	}
	/**
	* It calls the `close` function of the provided destination, if it exists.
	*/
	close() {
		if (this.options.destination.close) this.options.destination.close();
	}
	/**
	* It calls the `flush` function of the provided destination, if it exists.
	*/
	flush() {
		if (this.options.destination.flush) this.options.destination.flush();
	}
};
var AstroIntegrationLogger = class AstroIntegrationLogger {
	options;
	label;
	constructor(logging, label) {
		this.options = logging;
		this.label = label;
	}
	/**
	* Creates a new logger instance with a new label, but the same log options.
	*/
	fork(label) {
		return new AstroIntegrationLogger(this.options, label);
	}
	info(message) {
		info(this.options, this.label, message);
	}
	warn(message) {
		warn(this.options, this.label, message);
	}
	error(message) {
		error(this.options, this.label, message);
	}
	debug(message) {
		debug(this.label, message);
	}
	/**
	* It calls the `flush` function of the provided destination, if it exists.
	*/
	flush() {
		if (this.options.destination.flush) this.options.destination.flush();
	}
	/**
	* It calls the `close` function of the provided destination, if it exists.
	*/
	close() {
		if (this.options.destination.close) this.options.destination.close();
	}
};
function astroToRuntimeLogger(logger) {
	return {
		info(msg) {
			logger.info(null, msg);
		},
		warn(msg) {
			logger.warn(null, msg);
		},
		error(msg) {
			logger.error(null, msg);
		}
	};
}
function getAmbientManifest() {
	const manifest$1 = manifest;
	if (!manifest$1) throw new AstroError(NoManifestAvailable);
	return manifest$1;
}
// node_modules/astro/dist/core/app/render-options.js
var renderOptionsSymbol = /* @__PURE__ */ Symbol.for("astro.renderOptions");
function getRenderOptions(request) {
	return Reflect.get(request, renderOptionsSymbol);
}
function setRenderOptions(request, options) {
	Reflect.set(request, renderOptionsSymbol, options);
}
// node_modules/astro/dist/core/middleware/defineMiddleware.js
function defineMiddleware(fn) {
	return fn;
}
// node_modules/astro/dist/core/app/origin-check.js
var FORM_CONTENT_TYPES = [
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
];
var SAFE_METHODS = [
	"GET",
	"HEAD",
	"OPTIONS"
];
function isForbiddenCrossOriginRequest(request, url, isPrerendered) {
	if (isPrerendered) return false;
	if (SAFE_METHODS.includes(request.method)) return false;
	const isSameOrigin = request.headers.get("origin") === url.origin;
	if (request.headers.has("content-type")) return hasFormLikeHeader(request.headers.get("content-type")) && !isSameOrigin;
	return !isSameOrigin;
}
function createCrossOriginForbiddenResponse(request) {
	return new Response(`Cross-site ${request.method} form submissions are forbidden`, { status: 403 });
}
function createOriginCheckMiddleware() {
	return defineMiddleware((context, next) => {
		const { request, url, isPrerendered } = context;
		if (isForbiddenCrossOriginRequest(request, url, isPrerendered)) return createCrossOriginForbiddenResponse(request);
		return next();
	});
}
function hasFormLikeHeader(contentType) {
	if (contentType) {
		for (const FORM_CONTENT_TYPE of FORM_CONTENT_TYPES) if (contentType.toLowerCase().includes(FORM_CONTENT_TYPE)) return true;
	}
	return false;
}
// node_modules/astro/dist/core/fetch/features.js
var FetchFeatures = {
	redirects: 1,
	sessions: 2,
	actions: 4,
	middleware: 8,
	i18n: 16,
	cache: 32
};
var ALL_FETCH_FEATURES = FetchFeatures.redirects | FetchFeatures.sessions | FetchFeatures.actions | FetchFeatures.middleware | FetchFeatures.i18n | FetchFeatures.cache;
var usedFeatures = /* @__PURE__ */ new WeakMap();
function markFeatureUsed(manifest, feature) {
	const entry = usedFeatures.get(manifest);
	if (entry) entry.bits |= feature;
	else usedFeatures.set(manifest, { bits: feature });
}
function getUsedFeatures(manifest) {
	return usedFeatures.get(manifest)?.bits ?? 0;
}
// node_modules/astro/dist/actions/consts.js
var ACTION_QUERY_PARAMS = {
	actionName: "_action",
	actionPayload: "_astroActionPayload"
};
// node_modules/astro/dist/actions/runtime/client.js
var codeToStatusMap = {
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	PAYMENT_REQUIRED: 402,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	METHOD_NOT_ALLOWED: 405,
	NOT_ACCEPTABLE: 406,
	PROXY_AUTHENTICATION_REQUIRED: 407,
	REQUEST_TIMEOUT: 408,
	CONFLICT: 409,
	GONE: 410,
	LENGTH_REQUIRED: 411,
	PRECONDITION_FAILED: 412,
	CONTENT_TOO_LARGE: 413,
	URI_TOO_LONG: 414,
	UNSUPPORTED_MEDIA_TYPE: 415,
	RANGE_NOT_SATISFIABLE: 416,
	EXPECTATION_FAILED: 417,
	MISDIRECTED_REQUEST: 421,
	UNPROCESSABLE_CONTENT: 422,
	LOCKED: 423,
	FAILED_DEPENDENCY: 424,
	TOO_EARLY: 425,
	UPGRADE_REQUIRED: 426,
	PRECONDITION_REQUIRED: 428,
	TOO_MANY_REQUESTS: 429,
	REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
	UNAVAILABLE_FOR_LEGAL_REASONS: 451,
	INTERNAL_SERVER_ERROR: 500,
	NOT_IMPLEMENTED: 501,
	BAD_GATEWAY: 502,
	SERVICE_UNAVAILABLE: 503,
	GATEWAY_TIMEOUT: 504,
	HTTP_VERSION_NOT_SUPPORTED: 505,
	VARIANT_ALSO_NEGOTIATES: 506,
	INSUFFICIENT_STORAGE: 507,
	LOOP_DETECTED: 508,
	NETWORK_AUTHENTICATION_REQUIRED: 511
};
var statusToCodeMap = Object.fromEntries(Object.entries(codeToStatusMap).map(([key, value]) => [value, key]));
var ActionError = class ActionError extends Error {
	type = "AstroActionError";
	code = "INTERNAL_SERVER_ERROR";
	status = 500;
	constructor(params) {
		super(params.message);
		this.code = params.code;
		this.status = ActionError.codeToStatus(params.code);
		if (params.stack) this.stack = params.stack;
	}
	static codeToStatus(code) {
		return codeToStatusMap[code];
	}
	static statusToCode(status) {
		return statusToCodeMap[status] ?? "INTERNAL_SERVER_ERROR";
	}
	static fromJson(body) {
		if (isInputError(body)) return new ActionInputError(body.issues);
		if (isActionError(body)) return new ActionError(body);
		return new ActionError({ code: "INTERNAL_SERVER_ERROR" });
	}
};
function isActionError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionError";
}
function isInputError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionInputError" && "issues" in error && Array.isArray(error.issues);
}
var ActionInputError = class extends ActionError {
	type = "AstroActionInputError";
	issues;
	fields;
	constructor(issues) {
		super({
			message: `Failed to validate: ${JSON.stringify(issues, null, 2)}`,
			code: "BAD_REQUEST"
		});
		this.issues = issues;
		this.fields = {};
		for (const issue of issues) if (issue.path.length > 0) {
			const key = issue.path[0].toString();
			this.fields[key] ??= [];
			this.fields[key]?.push(issue.message);
		}
	}
};
function deserializeActionResult(res) {
	if (res.type === "error") {
		let json;
		try {
			json = JSON.parse(res.body);
		} catch {
			return {
				data: void 0,
				error: new ActionError({
					message: res.body,
					code: "INTERNAL_SERVER_ERROR"
				})
			};
		}
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/sm-look-d8b66ef9/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SITE": "https://irving1211.github.io",
			"SSR": true
		}, {
			OS: "Windows_NT",
			_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
		})?.PROD) return {
			error: ActionError.fromJson(json),
			data: void 0
		};
		else {
			const error = ActionError.fromJson(json);
			error.stack = actionResultErrorStack.get();
			return {
				error,
				data: void 0
			};
		}
	}
	if (res.type === "empty") return {
		data: void 0,
		error: void 0
	};
	return {
		data: parse(res.body, { URL: (href) => new URL(href) }),
		error: void 0
	};
}
var actionResultErrorStack = /* @__PURE__ */ (function actionResultErrorStackFn() {
	let errorStack;
	return {
		set(stack) {
			errorStack = stack;
		},
		get() {
			return errorStack;
		}
	};
})();
function getActionQueryString(name) {
	return `?${new URLSearchParams({ [ACTION_QUERY_PARAMS.actionName]: name }).toString()}`;
}
// node_modules/astro/dist/actions/utils.js
function hasActionPayload(locals) {
	return "_actionPayload" in locals;
}
function createGetActionResult(locals) {
	return (actionFn) => {
		if (!hasActionPayload(locals) || actionFn.toString() !== getActionQueryString(locals._actionPayload.actionName)) return;
		return deserializeActionResult(locals._actionPayload.actionResult);
	};
}
function createCallAction(context) {
	return (baseAction, input) => {
		Reflect.set(context, ACTION_API_CONTEXT_SYMBOL, true);
		return baseAction.bind(context)(input);
	};
}
// node_modules/astro/dist/core/environment/production.js
async function getModuleForRoute(manifest, route) {
	for (const defaultRoute of getDefaultRoutes(manifest)) if (route.component === defaultRoute.component) return { page: () => Promise.resolve(defaultRoute.instance) };
	let routeToProcess = route;
	if (routeIsRedirect(route)) {
		if (route.redirectRoute) routeToProcess = route.redirectRoute;
		else return RedirectSinglePageBuiltModule;
	} else if (routeIsFallback(route)) routeToProcess = getFallbackRoute(route, manifest.routes);
	if (manifest.pageMap) {
		const importComponentInstance = manifest.pageMap.get(routeToProcess.component);
		if (!importComponentInstance) throw new Error(`Unexpectedly unable to find a component instance for route ${route.route}`);
		return await importComponentInstance();
	} else if (manifest.pageModule) return manifest.pageModule;
	throw new Error("Astro couldn't find the correct page to render, probably because it wasn't correctly mapped for SSR usage. This is an internal error, please file an issue.");
}
async function getComponentByRoute(manifest, routeData) {
	return (await getModuleForRoute(manifest, routeData)).page();
}
var productionEnvironment = {
	name: "production",
	runtimeMode: "production",
	defaultStreaming: () => true,
	async resolve(manifest, specifier) {
		if (!(specifier in manifest.entryModules)) throw new Error(`Unable to resolve [${specifier}]`);
		const bundlePath = manifest.entryModules[specifier];
		if (bundlePath.startsWith("data:") || bundlePath.length === 0) return bundlePath;
		else return createAssetLink(bundlePath, manifest.base, manifest.assetsPrefix);
	},
	async headElements(manifest, routeData) {
		const { assetsPrefix, base } = manifest;
		const routeInfo = manifest.routes.find((route) => route.routeData.route === routeData.route);
		const links = /* @__PURE__ */ new Set();
		const scripts = /* @__PURE__ */ new Set();
		const styles = createStylesheetElementSet(routeInfo?.styles ?? [], base, assetsPrefix);
		for (const script of routeInfo?.scripts ?? []) if ("stage" in script) {
			if (script.stage === "head-inline") scripts.add({
				props: {},
				children: script.children
			});
		} else scripts.add(createModuleScriptElement(script, base, assetsPrefix));
		return {
			links,
			styles,
			scripts
		};
	},
	componentMetadata() {},
	getComponentByRoute,
	getModuleForRoute,
	async tryRewrite(manifest, payload, request) {
		const { newUrl, pathname, routeData } = findRouteToRewrite({
			payload,
			request,
			routes: manifest.routes.map((r) => r.routeData),
			trailingSlash: manifest.trailingSlash,
			buildFormat: manifest.buildFormat,
			base: manifest.base,
			outDir: manifest.serverLike ? manifest.buildClientDir : manifest.outDir
		});
		return {
			newUrl,
			pathname,
			componentInstance: await getComponentByRoute(manifest, routeData),
			routeData
		};
	},
	getRenderers(manifest) {
		return manifest.renderers;
	},
	errorStrategy: "default",
	injectCspMetaTagsOnErrorPages: false,
	logRequest() {}
};
// node_modules/astro/dist/core/environment/index.js
var environments = /* @__PURE__ */ new WeakMap();
function setEnvironment(manifest, env) {
	environments.set(manifest, env);
}
function getEnvironment(manifest) {
	return environments.get(manifest) ?? productionEnvironment;
}
// node_modules/astro/dist/core/logger/public.js
function matchesLevel(messageLevel, configuredLevel) {
	return levels[messageLevel] >= levels[configuredLevel];
}
// node_modules/astro/dist/core/logger/impls/console.js
function consoleLogDestination(config = {}) {
	const { level = "info" } = config;
	return { write(event) {
		let dest = console.error;
		if (levels[event.level] < levels["error"]) dest = console.info;
		if (!matchesLevel(event.level, level)) return;
		if (event.label === "SKIP_FORMAT") dest(event.message);
		else dest(getEventPrefix(event) + " " + event.message);
	} };
}
function createConsoleLogger({ level }) {
	return new AstroLogger({
		level,
		destination: consoleLogDestination()
	});
}
// node_modules/astro/dist/core/logger/manifest-logger.js
var loggers = /* @__PURE__ */ new WeakMap();
function getLogger(manifest) {
	let logger = loggers.get(manifest);
	if (!logger) {
		logger = createConsoleLogger({ level: manifest.logLevel });
		loggers.set(manifest, logger);
	}
	return logger;
}
var resolvedLogger = createAsyncManifestMemo(async (manifest) => {
	const logger = getLogger(manifest);
	try {
		const destination = (await manifest.logger?.())?.default;
		if (destination) logger.setDestination(destination);
	} catch (error) {
		logger.error("config", "Failed to load the configured logger destination; continuing with the console logger.\n" + (error instanceof Error ? error.stack ?? error.message : String(error)));
	}
	return logger;
});
function getResolvedLogger(manifest) {
	return resolvedLogger.get(manifest);
}
// node_modules/astro/dist/core/routing/generator.js
function sanitizeParams(params) {
	return Object.fromEntries(Object.entries(params).map(([key, value]) => {
		if (typeof value === "string") return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
		return [key, value];
	}));
}
function getParameter(part, params) {
	if (part.spread) return params[part.content.slice(3)] ?? "";
	if (part.dynamic) {
		if (params[part.content] === void 0) throw new TypeError(`Missing parameter: ${part.content}`);
		return params[part.content];
	}
	return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
	const segmentPath = segment.map((part) => getParameter(part, params)).join("");
	return segmentPath ? collapseDuplicateLeadingSlashes("/" + segmentPath) : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
	return (params) => {
		const sanitizedParams = sanitizeParams(params);
		let trailing = "";
		if (addTrailingSlash === "always" && segments.length) trailing = "/";
		return segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing || "/";
	};
}
// node_modules/astro/dist/core/routing/internal/validation.js
var VALID_PARAM_TYPES = ["string", "undefined"];
function validateGetStaticPathsParameter([key, value], route) {
	if (!VALID_PARAM_TYPES.includes(typeof value)) throw new AstroError({
		...GetStaticPathsInvalidRouteParam,
		message: GetStaticPathsInvalidRouteParam.message(key, value, typeof value),
		location: { file: route }
	});
}
// node_modules/astro/dist/core/routing/params.js
function stringifyParams(params, route, trailingSlash) {
	if (route.type === "endpoint" && hasFileExtension(route.route)) trailingSlash = "never";
	const validatedParams = {};
	for (const [key, value] of Object.entries(params)) {
		validateGetStaticPathsParameter([key, value], route.component);
		if (value !== void 0) validatedParams[key] = trimSlashes(value);
	}
	return getRouteGenerator(route.segments, trailingSlash)(validatedParams);
}
// node_modules/astro/dist/core/routing/validation.js
function validateDynamicRouteModule(mod, { ssr, route }) {
	if ((!ssr || route.prerender) && route.origin !== "internal" && !mod.getStaticPaths) throw new AstroError({
		...GetStaticPathsRequired,
		location: { file: route.component }
	});
}
function validateGetStaticPathsResult(result, route) {
	if (!Array.isArray(result)) throw new AstroError({
		...InvalidGetStaticPathsReturn,
		message: InvalidGetStaticPathsReturn.message(typeof result),
		location: { file: route.component }
	});
	result.forEach((pathObject) => {
		if (typeof pathObject === "object" && Array.isArray(pathObject) || pathObject === null) throw new AstroError({
			...InvalidGetStaticPathsEntry,
			message: InvalidGetStaticPathsEntry.message(Array.isArray(pathObject) ? "array" : typeof pathObject)
		});
		if (pathObject.params === void 0 || pathObject.params === null || pathObject.params && Object.keys(pathObject.params).length === 0) throw new AstroError({
			...GetStaticPathsExpectedParams,
			location: { file: route.component }
		});
	});
}
// node_modules/astro/dist/core/render/paginate.js
function generatePaginateFunction(routeMatch, base, trailingSlash) {
	return function paginateUtility(data, args = {}) {
		const generate = getRouteGenerator(routeMatch.segments, trailingSlash);
		let { pageSize: _pageSize, params: _params, props: _props, format: _format } = args;
		const pageSize = _pageSize || 10;
		const paramName = "page";
		const additionalParams = _params || {};
		const additionalProps = _props || {};
		const formatUrl = _format || ((url) => url);
		let includesFirstPageNumber;
		if (routeMatch.params.includes(`...${paramName}`)) includesFirstPageNumber = false;
		else if (routeMatch.params.includes(`${paramName}`)) includesFirstPageNumber = true;
		else throw new AstroError({
			...PageNumberParamNotFound,
			message: PageNumberParamNotFound.message(paramName)
		});
		const lastPage = Math.max(1, Math.ceil(data.length / pageSize));
		return [...Array(lastPage).keys()].map((num) => {
			const pageNum = num + 1;
			const start = pageSize === Number.POSITIVE_INFINITY ? 0 : (pageNum - 1) * pageSize;
			const end = Math.min(start + pageSize, data.length);
			const params = {
				...additionalParams,
				[paramName]: includesFirstPageNumber || pageNum > 1 ? String(pageNum) : void 0
			};
			const current = formatUrl(addRouteBase(generate({ ...params }), base));
			const next = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(pageNum + 1)
			}), base));
			const prev = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: !includesFirstPageNumber && pageNum - 1 === 1 ? void 0 : String(pageNum - 1)
			}), base));
			const first = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: includesFirstPageNumber ? "1" : void 0
			}), base));
			const last = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(lastPage)
			}), base));
			return {
				params,
				props: {
					...additionalProps,
					page: {
						data: data.slice(start, end),
						start,
						end: end - 1,
						size: pageSize,
						total: data.length,
						currentPage: pageNum,
						lastPage,
						url: {
							current,
							next,
							prev,
							first,
							last
						}
					}
				}
			};
		});
	};
}
function addRouteBase(route, base) {
	let routeWithBase = joinPaths(base, route);
	if (routeWithBase === "") routeWithBase = "/";
	return routeWithBase;
}
// node_modules/astro/dist/core/render/route-cache.js
async function callGetStaticPaths({ mod, route, routeCache, ssr, base, trailingSlash }) {
	const cached = routeCache.get(route);
	if (!mod) throw new Error("This is an error caused by Astro and not your code. Please file an issue.");
	if (cached?.staticPaths && cached.mod === mod) return cached.staticPaths;
	validateDynamicRouteModule(mod, {
		ssr,
		route
	});
	if (ssr && !route.prerender || route.origin === "internal") {
		const entry = Object.assign([], { keyed: /* @__PURE__ */ new Map() });
		routeCache.set(route, {
			...cached,
			mod,
			staticPaths: entry
		});
		return entry;
	}
	let staticPaths = [];
	if (!mod.getStaticPaths) throw new Error("Unexpected Error.");
	staticPaths = await mod.getStaticPaths({
		paginate: generatePaginateFunction(route, base, trailingSlash),
		routePattern: route.route
	});
	validateGetStaticPathsResult(staticPaths, route);
	const keyedStaticPaths = staticPaths;
	keyedStaticPaths.keyed = /* @__PURE__ */ new Map();
	for (const sp of keyedStaticPaths) {
		const paramsKey = stringifyParams(sp.params, route, trailingSlash);
		keyedStaticPaths.keyed.set(paramsKey, sp);
	}
	routeCache.set(route, {
		...cached,
		mod,
		staticPaths: keyedStaticPaths
	});
	return keyedStaticPaths;
}
var RouteCache = class {
	logger;
	cache = {};
	runtimeMode;
	constructor(logger, runtimeMode = "production") {
		this.logger = logger;
		this.runtimeMode = runtimeMode;
	}
	/** Clear the cache. */
	clearAll() {
		this.cache = {};
	}
	set(route, entry) {
		const key = this.key(route);
		if (this.runtimeMode === "production" && this.cache[key]?.staticPaths) this.logger.warn(null, `Internal Warning: route cache overwritten. (${key})`);
		this.cache[key] = entry;
	}
	get(route) {
		return this.cache[this.key(route)];
	}
	key(route) {
		return `${route.route}_${route.component}`;
	}
};
var routeCaches = createManifestMemo((manifest) => new RouteCache(getLogger(manifest), getEnvironment(manifest).runtimeMode));
function getRouteCache(manifest) {
	return routeCaches.get(manifest);
}
function findPathItemByKey(staticPaths, params, route, logger, trailingSlash) {
	const paramsKey = stringifyParams(params, route, trailingSlash);
	const matchedStaticPath = staticPaths.keyed.get(paramsKey);
	if (matchedStaticPath) return matchedStaticPath;
	logger.debug("router", `findPathItemByKey() - Unexpected cache miss looking for ${paramsKey}`);
}
// node_modules/astro/dist/core/render/params-and-props.js
async function getProps(opts) {
	const { logger, mod, routeData: route, routeCache, pathname, serverLike, base, trailingSlash } = opts;
	if (!route || route.pathname) return {};
	if (routeIsRedirect(route) || routeIsFallback(route) || route.component === "astro-default-404.astro") return {};
	const staticPaths = await callGetStaticPaths({
		mod,
		route,
		routeCache,
		ssr: serverLike,
		base,
		trailingSlash
	});
	const params = getParams(route, pathname);
	const matchedStaticPath = findPathItemByKey(staticPaths, params, route, logger, trailingSlash);
	if (!matchedStaticPath && route.origin !== "internal" && (serverLike ? route.prerender : true)) throw new AstroError({
		...NoMatchingStaticPathFound,
		message: NoMatchingStaticPathFound.message(pathname),
		hint: NoMatchingStaticPathFound.hint([route.component])
	});
	if (mod) validatePrerenderEndpointCollision(route, mod, params);
	return matchedStaticPath?.props ? { ...matchedStaticPath.props } : {};
}
function getParams(route, pathname) {
	if (!route.params.length) return {};
	const hasHtmlSuffix = pathname.endsWith(".html") && !routeHasHtmlExtension(route);
	const path = hasHtmlSuffix && route.type === "page" ? pathname.slice(0, -5) : pathname;
	const allPatterns = [route, ...route.fallbackRoutes].map((r) => r.pattern);
	let paramsMatch = allPatterns.map((pattern) => pattern.exec(path)).find((x) => x);
	if (!paramsMatch && hasHtmlSuffix && route.type !== "page") {
		const strippedPath = pathname.endsWith("/index.html") ? pathname.slice(0, -11) || "/" : pathname.slice(0, -5);
		paramsMatch = allPatterns.map((pattern) => pattern.exec(strippedPath)).find((x) => x);
	}
	if (!paramsMatch) return {};
	const params = {};
	route.params.forEach((key, i) => {
		if (key.startsWith("...")) params[key.slice(3)] = paramsMatch[i + 1] ? paramsMatch[i + 1] : void 0;
		else params[key] = paramsMatch[i + 1];
	});
	return params;
}
function validatePrerenderEndpointCollision(route, mod, params) {
	if (route.type === "endpoint" && mod.getStaticPaths) {
		const lastSegment = route.segments[route.segments.length - 1];
		const paramValues = Object.values(params);
		const lastParam = paramValues[paramValues.length - 1];
		if (lastSegment.length === 1 && lastSegment[0].dynamic && lastParam === void 0) throw new AstroError({
			...PrerenderDynamicEndpointPathCollide,
			message: PrerenderDynamicEndpointPathCollide.message(route.route),
			hint: PrerenderDynamicEndpointPathCollide.hint(route.component),
			location: { file: route.component }
		});
	}
}
// node_modules/astro/dist/core/render/slots.js
function getFunctionExpression(slot) {
	if (!slot) return;
	const expressions = slot?.expressions?.filter((e) => isRenderInstruction(e) === false || isRenderTemplateResult(e));
	if (expressions?.length !== 1) return;
	const expression = expressions[0];
	if (isRenderTemplateResult(expression)) return getFunctionExpression(expression);
	return expression;
}
var Slots = class {
	#result;
	#slots;
	#logger;
	constructor(result, slots, logger) {
		this.#result = result;
		this.#slots = slots;
		this.#logger = logger;
		if (slots) for (const key of Object.keys(slots)) {
			if (this[key] !== void 0) throw new AstroError({
				...ReservedSlotName,
				message: ReservedSlotName.message(key)
			});
			Object.defineProperty(this, key, {
				get() {
					return true;
				},
				enumerable: true
			});
		}
	}
	has(name) {
		if (!this.#slots) return false;
		return Boolean(this.#slots[name]);
	}
	async render(name, args = []) {
		if (!this.#slots || !this.has(name)) return;
		const result = this.#result;
		if (!Array.isArray(args)) this.#logger.warn(null, `Expected second parameter to be an array, received a ${typeof args}. If you're trying to pass an array as a single argument and getting unexpected results, make sure you're passing your array as an item of an array. Ex: Astro.slots.render('default', [["Hello", "World"]])`);
		else if (args.length > 0) {
			const slotValue = this.#slots[name];
			const component = typeof slotValue === "function" ? await slotValue(result) : await slotValue;
			const expression = getFunctionExpression(component);
			if (expression) {
				const slot = async () => typeof expression === "function" ? expression(...args) : expression;
				return await renderSlotToString(result, slot).then((res) => {
					return res;
				});
			}
			if (typeof component === "function") return await renderJSX(result, component(...args)).then((res) => res != null ? String(res) : res);
		}
		const content = await renderSlotToString(result, this.#slots[name]);
		return chunkToString(result, content);
	}
};
// node_modules/astro/dist/i18n/fallback.js
function computeFallbackRoute(options) {
	const { pathname, responseStatus, fallback, fallbackType, locales, defaultLocale, strategy } = options;
	if (responseStatus !== 404) return { type: "none" };
	if (!fallback || Object.keys(fallback).length === 0) return { type: "none" };
	const segments = pathname.split("/");
	const urlLocale = segments.find((segment) => {
		for (const locale of locales) if (typeof locale === "string") {
			if (locale === segment) return true;
		} else if (locale.path === segment) return true;
		return false;
	});
	if (!urlLocale) return { type: "none" };
	if (!Object.keys(fallback).includes(urlLocale)) return { type: "none" };
	const fallbackLocale = fallback[urlLocale];
	const pathFallbackLocale = getPathByLocale(fallbackLocale, locales);
	const localeIndex = segments.indexOf(urlLocale);
	let newPathname;
	if (pathFallbackLocale === defaultLocale && strategy === "pathname-prefix-other-locales") {
		segments.splice(localeIndex, 1);
		newPathname = segments.join("/") || "/";
	} else {
		segments[localeIndex] = pathFallbackLocale;
		newPathname = segments.join("/");
	}
	return {
		type: fallbackType,
		pathname: newPathname
	};
}
// node_modules/astro/dist/i18n/router.js
var I18nRouter = class {
	#strategy;
	#defaultLocale;
	#locales;
	#base;
	#domains;
	constructor(options) {
		this.#strategy = options.strategy;
		this.#defaultLocale = options.defaultLocale;
		this.#locales = options.locales;
		this.#base = options.base === "/" ? "/" : removeTrailingForwardSlash(options.base || "");
		this.#domains = options.domains;
	}
	/**
	* Evaluate routing strategy for a pathname.
	* Returns decision object (not HTTP Response).
	*/
	match(pathname, context) {
		if (this.shouldSkipProcessing(pathname, context)) return { type: "continue" };
		switch (this.#strategy) {
			case "manual": return { type: "continue" };
			case "pathname-prefix-always": return this.matchPrefixAlways(pathname, context);
			case "domains-prefix-always":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlways(pathname, context);
			case "pathname-prefix-other-locales": return this.matchPrefixOtherLocales(pathname, context);
			case "domains-prefix-other-locales":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixOtherLocales(pathname, context);
			case "pathname-prefix-always-no-redirect": return this.matchPrefixAlwaysNoRedirect(pathname, context);
			case "domains-prefix-always-no-redirect":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlwaysNoRedirect(pathname, context);
			default: return { type: "continue" };
		}
	}
	/**
	* Check if i18n processing should be skipped for this request
	*/
	shouldSkipProcessing(pathname, context) {
		if (pathname.includes("/404") || pathname.includes("/500")) return true;
		if (pathname.includes("/_server-islands/")) return true;
		if (context.isReroute) return true;
		if (context.routeType && context.routeType !== "page" && context.routeType !== "fallback") return true;
		return false;
	}
	/**
	* Strategy: pathname-prefix-always
	* All locales must have a prefix, including the default locale.
	*/
	matchPrefixAlways(pathname, _context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return {
			type: "redirect",
			location: `${this.#base === "/" ? "" : this.#base}/${this.#defaultLocale}`
		};
		if (!pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-other-locales
	* Default locale has no prefix, other locales must have a prefix.
	*/
	matchPrefixOtherLocales(pathname, _context) {
		let pathnameContainsDefaultLocale = false;
		for (const segment of pathname.split("/")) if (normalizeTheLocale(segment) === normalizeTheLocale(this.#defaultLocale)) {
			pathnameContainsDefaultLocale = true;
			break;
		}
		if (pathnameContainsDefaultLocale) return {
			type: "notFound",
			location: pathname.replace(`/${this.#defaultLocale}`, "")
		};
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-always-no-redirect
	* Like prefix-always but allows root to serve instead of redirecting
	*/
	matchPrefixAlwaysNoRedirect(pathname, _context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return { type: "continue" };
		if (!pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Check if the current locale doesn't belong to the configured domain.
	* Used for domain-based routing strategies.
	*/
	localeHasntDomain(currentLocale, currentDomain) {
		if (!this.#domains || !currentDomain) return false;
		if (!currentLocale) return false;
		const localesForDomain = this.#domains[currentDomain];
		if (!localesForDomain) return true;
		return !localesForDomain.includes(currentLocale);
	}
};
// node_modules/astro/dist/core/i18n/handler.js
function compileI18n(i18n, base, trailingSlash, format) {
	return {
		config: i18n,
		base,
		trailingSlash,
		format,
		router: new I18nRouter({
			strategy: i18n.strategy,
			defaultLocale: i18n.defaultLocale,
			locales: i18n.locales,
			base,
			domains: i18n.domainLookupTable ? Object.keys(i18n.domainLookupTable).reduce((acc, domain) => {
				const locale = i18n.domainLookupTable[domain];
				if (!acc[domain]) acc[domain] = [];
				acc[domain].push(locale);
				return acc;
			}, {}) : void 0
		})
	};
}
var i18nMemo = createManifestMemo((manifest) => {
	const config = manifest.i18n;
	return config && config.strategy !== "manual" ? compileI18n(config, manifest.base, manifest.trailingSlash, manifest.buildFormat) : null;
});
function getI18n(manifest) {
	return i18nMemo.get(manifest);
}
async function finalizeI18n(compiled, state, response) {
	markFeatureUsed(state.manifest, FetchFeatures.i18n);
	const i18n = compiled.config;
	if (state.skipErrorReroute && typeof i18n.fallback === "undefined") return response;
	if (state.responseRouteType !== "page" && state.responseRouteType !== "fallback") return response;
	const url = state.url;
	const currentLocale = state.computeCurrentLocale();
	const isPrerendered = state.routeData.prerender;
	const routerContext = {
		currentLocale,
		currentDomain: url.hostname,
		routeType: state.responseRouteType,
		isReroute: false
	};
	const routeDecision = compiled.router.match(url.pathname, routerContext);
	switch (routeDecision.type) {
		case "redirect": {
			let location = routeDecision.location;
			if (shouldAppendForwardSlash(compiled.trailingSlash, compiled.format)) location = appendForwardSlash(location);
			return new Response(null, {
				status: routeDecision.status ?? 302,
				headers: { Location: location }
			});
		}
		case "notFound": {
			if (isPrerendered) {
				const prerenderedRes = new Response(response.body, {
					status: 404,
					headers: response.headers
				});
				state.skipErrorReroute = true;
				if (routeDecision.location) prerenderedRes.headers.set("Location", routeDecision.location);
				return prerenderedRes;
			}
			const headers = new Headers();
			if (routeDecision.location) headers.set("Location", routeDecision.location);
			return new Response(null, {
				status: 404,
				headers
			});
		}
	}
	if (i18n.fallback && i18n.fallbackType) {
		const effectiveStatus = state.responseRouteType === "fallback" ? 404 : response.status;
		const fallbackDecision = computeFallbackRoute({
			pathname: url.pathname,
			responseStatus: effectiveStatus,
			currentLocale,
			fallback: i18n.fallback,
			fallbackType: i18n.fallbackType,
			locales: i18n.locales,
			defaultLocale: i18n.defaultLocale,
			strategy: i18n.strategy,
			base: compiled.base
		});
		switch (fallbackDecision.type) {
			case "redirect": return new Response(null, {
				status: 302,
				headers: { Location: fallbackDecision.pathname + url.search }
			});
			case "rewrite": try {
				return await state.rewrite(fallbackDecision.pathname + url.search);
			} catch {
				break;
			}
		}
	}
	return response;
}
// node_modules/astro/dist/i18n/index.js
function getPathByLocale(locale, locales) {
	for (const loopLocale of locales) if (typeof loopLocale === "string") {
		if (loopLocale === locale) return loopLocale;
	} else for (const code of loopLocale.codes) if (code === locale) return loopLocale.path;
	throw new AstroError(i18nNoLocaleFoundInPath);
}
function getAllCodes(locales) {
	const result = [];
	for (const loopLocale of locales) if (typeof loopLocale === "string") result.push(loopLocale);
	else result.push(...loopLocale.codes);
	return result;
}
// node_modules/astro/dist/i18n/utils.js
function parseLocale(header) {
	if (header === "*") return [{
		locale: header,
		qualityValue: void 0
	}];
	const result = [];
	const localeValues = header.split(",").map((str) => str.trim());
	for (const localeValue of localeValues) {
		const split = localeValue.split(";").map((str) => str.trim());
		const localeName = split[0];
		const qualityValue = split[1];
		if (!split) continue;
		if (qualityValue && qualityValue.startsWith("q=")) {
			const qualityValueAsFloat = Number.parseFloat(qualityValue.slice(2));
			if (Number.isNaN(qualityValueAsFloat) || qualityValueAsFloat > 1) result.push({
				locale: localeName,
				qualityValue: void 0
			});
			else result.push({
				locale: localeName,
				qualityValue: qualityValueAsFloat
			});
		} else result.push({
			locale: localeName,
			qualityValue: void 0
		});
	}
	return result;
}
function sortAndFilterLocales(browserLocaleList, locales) {
	const normalizedLocales = getAllCodes(locales).map(normalizeTheLocale);
	return browserLocaleList.filter((browserLocale) => {
		if (browserLocale.locale !== "*") return normalizedLocales.includes(normalizeTheLocale(browserLocale.locale));
		return true;
	}).sort((a, b) => {
		const qa = a.locale === "*" ? a.qualityValue ?? 0 : a.qualityValue ?? 1;
		return (b.locale === "*" ? b.qualityValue ?? 0 : b.qualityValue ?? 1) - qa;
	});
}
function computePreferredLocale(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = void 0;
	if (acceptHeader) {
		const firstResult = sortAndFilterLocales(parseLocale(acceptHeader), locales).at(0);
		if (firstResult && firstResult.locale !== "*") {
			outer: for (const currentLocale of locales) if (typeof currentLocale === "string") {
				if (normalizeTheLocale(currentLocale) === normalizeTheLocale(firstResult.locale)) {
					result = currentLocale;
					break;
				}
			} else for (const currentCode of currentLocale.codes) if (normalizeTheLocale(currentCode) === normalizeTheLocale(firstResult.locale)) {
				result = currentCode;
				break outer;
			}
		}
	}
	return result;
}
function computePreferredLocaleList(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = [];
	if (acceptHeader) {
		const browserLocaleList = sortAndFilterLocales(parseLocale(acceptHeader), locales);
		if (browserLocaleList.length === 1 && browserLocaleList.at(0).locale === "*") return getAllCodes(locales);
		else if (browserLocaleList.length > 0) {
			for (const browserLocale of browserLocaleList) for (const loopLocale of locales) if (typeof loopLocale === "string") {
				if (normalizeTheLocale(loopLocale) === normalizeTheLocale(browserLocale.locale)) result.push(loopLocale);
			} else for (const code of loopLocale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(browserLocale.locale)) result.push(code);
		}
	}
	return result;
}
function computeCurrentLocale(pathname, locales, defaultLocale) {
	for (const segment of pathname.split("/").map(normalizeThePath)) for (const locale of locales) if (typeof locale === "string") {
		if (!segment.includes(locale)) continue;
		if (normalizeTheLocale(locale) === normalizeTheLocale(segment)) return locale;
	} else if (locale.path === segment) return locale.codes.at(0);
	else for (const code of locale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(segment)) return code;
	for (const locale of locales) if (typeof locale === "string") {
		if (locale === defaultLocale) return locale;
	} else if (locale.path === defaultLocale) return locale.codes.at(0);
}
function computeCurrentLocaleFromParams(params, locales) {
	const byNormalizedCode = /* @__PURE__ */ new Map();
	const byPath = /* @__PURE__ */ new Map();
	for (const locale of locales) if (typeof locale === "string") byNormalizedCode.set(normalizeTheLocale(locale), locale);
	else {
		byPath.set(locale.path, locale.codes[0]);
		for (const code of locale.codes) byNormalizedCode.set(normalizeTheLocale(code), code);
	}
	for (const value of Object.values(params)) {
		if (!value) continue;
		const pathMatch = byPath.get(value);
		if (pathMatch) return pathMatch;
		const codeMatch = byNormalizedCode.get(normalizeTheLocale(value));
		if (codeMatch) return codeMatch;
	}
}
// node_modules/astro/dist/core/app/prepare-response.js
function prepareResponse(response, { addCookieHeader }) {
	if (addCookieHeader) for (const setCookieHeaderValue of getSetCookiesFromResponse(response)) response.headers.append("set-cookie", setCookieHeaderValue);
	Reflect.set(response, responseSentSymbol$1, true);
}
// node_modules/astro/dist/core/pages/handler.js
var EMPTY_SLOTS = Object.freeze({});
async function handlePages(state, ctx) {
	const { logger, streaming } = state;
	state.resetResponseMetadata();
	let response;
	const componentInstance = await state.loadComponentInstance();
	switch (state.routeData.type) {
		case "endpoint":
			response = await renderEndpoint(componentInstance, ctx, state.routeData.prerender, logger, state);
			break;
		case "page": {
			const props = await state.getProps();
			const actionApiContext = state.getActionAPIContext();
			const result = await state.createResult(componentInstance, actionApiContext);
			try {
				response = await renderPage(result, componentInstance?.default, props, state.slots ?? EMPTY_SLOTS, streaming, state.routeData);
			} catch (e) {
				result.cancelled = true;
				throw e;
			}
			state.responseRouteType = "page";
			if (state.routeData.route === "/404" || state.routeData.route === "/500") state.skipErrorReroute = true;
			break;
		}
		case "redirect": return new Response(null, {
			status: 404,
			headers: { [ASTRO_ERROR_HEADER]: "true" }
		});
		case "fallback":
			state.responseRouteType = "fallback";
			return new Response(null, { status: 500 });
	}
	const responseCookies = getCookiesFromResponse(response);
	if (responseCookies) state.cookies.merge(responseCookies);
	state.response = response;
	return response;
}
// node_modules/astro/dist/core/routing/match.js
function matchRoute$1(pathname, manifest) {
	if (isRoute404(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute404(route.route));
		if (errorRoute) return errorRoute;
	}
	if (isRoute500(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute500(route.route));
		if (errorRoute) return errorRoute;
	}
	return manifest.routes.find((route) => {
		return route.pattern.test(pathname) || route.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
	});
}
function isRoute404or500(route) {
	return isRoute404(route.route) || isRoute500(route.route);
}
function isRouteServerIsland(route) {
	return route.component === SERVER_ISLAND_COMPONENT;
}
// node_modules/astro/dist/core/routing/astro-designed-error-pages.js
function ensure404Route(manifest) {
	if (!manifest.routes.some((route) => route.route === "/404")) manifest.routes.push(DEFAULT_404_ROUTE);
	return manifest;
}
// node_modules/astro/dist/core/routing/priority.js
function routeComparator(a, b) {
	const commonLength = Math.min(a.segments.length, b.segments.length);
	for (let index = 0; index < commonLength; index++) {
		const aSegment = a.segments[index];
		const bSegment = b.segments[index];
		const aIsStatic = aSegment.every((part) => !part.dynamic && !part.spread);
		const bIsStatic = bSegment.every((part) => !part.dynamic && !part.spread);
		if (aIsStatic && bIsStatic) {
			const aContent = aSegment.map((part) => part.content).join("");
			const bContent = bSegment.map((part) => part.content).join("");
			if (aContent !== bContent) return aContent.localeCompare(bContent);
		}
		if (aIsStatic !== bIsStatic) return aIsStatic ? -1 : 1;
		const aAllDynamic = aSegment.every((part) => part.dynamic);
		if (aAllDynamic !== bSegment.every((part) => part.dynamic)) return aAllDynamic ? 1 : -1;
		const aHasSpread = aSegment.some((part) => part.spread);
		if (aHasSpread !== bSegment.some((part) => part.spread)) return aHasSpread ? 1 : -1;
	}
	const aLength = a.segments.length;
	const bLength = b.segments.length;
	if (aLength !== bLength) {
		const aEndsInRest = a.segments.at(-1)?.some((part) => part.spread);
		const bEndsInRest = b.segments.at(-1)?.some((part) => part.spread);
		if (aEndsInRest !== bEndsInRest && Math.abs(aLength - bLength) === 1) {
			if (aLength > bLength && aEndsInRest) return 1;
			if (bLength > aLength && bEndsInRest) return -1;
		}
		return aLength > bLength ? -1 : 1;
	}
	if (a.type === "endpoint" !== (b.type === "endpoint")) return a.type === "endpoint" ? -1 : 1;
	return a.route.localeCompare(b.route);
}
// node_modules/astro/dist/core/routing/router.js
var Router = class {
	#routes;
	#base;
	#baseWithoutTrailingSlash;
	#buildFormat;
	#trailingSlash;
	constructor(routes, options) {
		this.#routes = [...routes].sort(routeComparator);
		this.#base = normalizeBase(options.base);
		this.#baseWithoutTrailingSlash = removeTrailingForwardSlash(this.#base);
		this.#buildFormat = options.buildFormat;
		this.#trailingSlash = options.trailingSlash;
	}
	/**
	* Match an input pathname against the route list.
	* If allowWithoutBase is true, a non-base-prefixed path is still considered.
	*/
	match(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return {
			type: "redirect",
			location: normalized.redirect,
			status: 301
		};
		if (this.#base !== "/") {
			const baseWithSlash = `${this.#baseWithoutTrailingSlash}/`;
			if (this.#trailingSlash === "always" && (normalized.pathname === this.#baseWithoutTrailingSlash || normalized.pathname === this.#base)) return {
				type: "redirect",
				location: baseWithSlash,
				status: 301
			};
			if (this.#trailingSlash === "never" && normalized.pathname === baseWithSlash) return {
				type: "redirect",
				location: this.#baseWithoutTrailingSlash,
				status: 301
			};
		}
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult) {
			if (!allowWithoutBase) return {
				type: "none",
				reason: "outside-base"
			};
		}
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		const route = this.#routes.find((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
		if (!route) return {
			type: "none",
			reason: "no-match"
		};
		return {
			type: "match",
			route,
			params: getParams(route, pathname),
			pathname
		};
	}
	/**
	* Returns all routes that match the given pathname, in priority order.
	* Used when the first match (e.g. a prerendered route) cannot serve
	* the request and subsequent matches need to be tried.
	*/
	matchAll(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return [];
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult && !allowWithoutBase) return [];
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		return this.#routes.filter((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
	}
};
function normalizeBase(base) {
	if (!base) return "/";
	if (base === "/") return base;
	return prependForwardSlash(base);
}
function getRedirectForPathname(pathname) {
	let value = prependForwardSlash(pathname);
	if (value.startsWith("//")) return {
		pathname: value,
		redirect: `/${value.replace(/^\/+/, "")}`
	};
	return { pathname: value };
}
function stripBase(pathname, base, baseWithoutTrailingSlash, trailingSlash) {
	if (base === "/") return pathname;
	const baseWithSlash = `${baseWithoutTrailingSlash}/`;
	if (pathname === baseWithoutTrailingSlash || pathname === base) return trailingSlash === "always" ? null : "/";
	if (pathname === baseWithSlash) return trailingSlash === "never" ? null : "/";
	if (pathname.startsWith(baseWithSlash)) return pathname.slice(baseWithoutTrailingSlash.length);
	return null;
}
function normalizeFileFormatPathname(pathname) {
	if (pathname.endsWith("/index.html")) {
		const trimmed = pathname.slice(0, -11);
		return trimmed === "" ? "/" : trimmed;
	}
	if (pathname.endsWith(".html")) {
		const trimmed = pathname.slice(0, -5);
		return trimmed === "" ? "/" : trimmed;
	}
	return pathname;
}
// node_modules/astro/dist/core/routing/route-table.js
function compileRouteTable(manifest, routes) {
	const routesList = ensure404Route({ routes });
	const router = new Router(routesList.routes, {
		base: manifest.base,
		trailingSlash: manifest.trailingSlash,
		buildFormat: manifest.buildFormat
	});
	return {
		routes: routesList.routes,
		router
	};
}
var routeTables = createManifestMemo((manifest) => compileRouteTable(manifest, (manifest.routes ?? []).map((route) => route.routeData)));
function getRouteTable(manifest) {
	return routeTables.get(manifest);
}
function updateRouteTable(manifest, routes) {
	routeTables.set(manifest, compileRouteTable(manifest, [...routes]));
}
function matchRoute(manifest, pathname) {
	const match = getRouteTable(manifest).router.match(pathname, { allowWithoutBase: true });
	if (match.type !== "match") return void 0;
	return match.route;
}
function matchAllRoutes(manifest, pathname) {
	return getRouteTable(manifest).router.matchAll(pathname, { allowWithoutBase: true });
}
// node_modules/astro/dist/core/session/provider-disabled.js
function provideSession(state) {
	markFeatureUsed(state.manifest, FetchFeatures.sessions);
}
// node_modules/astro/dist/core/output-filename.js
var STATUS_CODE_PAGES = /* @__PURE__ */ new Set(["/404", "/500"]);
function getOutputFilename(buildFormat, name, routeData) {
	if (routeData.type === "endpoint") return name;
	if (name === "/" || name === "") return name === "" ? "index.html" : "/index.html";
	if (buildFormat === "file" || STATUS_CODE_PAGES.has(name)) return `${removeTrailingForwardSlash(name || "index")}.html`;
	if (buildFormat === "preserve" && !routeData.isIndex) return `${removeTrailingForwardSlash(name || "index")}.html`;
	return `${removeTrailingForwardSlash(name)}/index.html`;
}
// node_modules/astro/dist/core/errors/default-handler.js
async function renderDefaultError(manifest, request, { status, response: originalResponse, skipMiddleware = false, error, pathname, ...resolvedRenderOptions }) {
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const routeTable = getRouteTable(manifest);
	const errorRouteData = matchRoute$1(getErrorRoutePath(resolvedPathname, status, routeTable.routes, manifest.i18n?.locales, manifest.trailingSlash === "always"), routeTable);
	const url = new URL(request.url);
	if (errorRouteData) {
		if (errorRouteData.prerender) {
			const allowedDomains = manifest.allowedDomains;
			const safeOrigin = validateHost(url.host, url.protocol.replace(":", ""), allowedDomains) ? url.origin : `${url.protocol}//localhost`;
			const statusURL = new URL(`${removeTrailingForwardSlash(manifest.base)}${getOutputFilename(manifest.buildFormat, errorRouteData.route, errorRouteData)}`, safeOrigin);
			if (statusURL.toString() !== request.url && resolvedRenderOptions.prerenderedErrorPageFetch) try {
				const newResponse = mergeResponses(await resolvedRenderOptions.prerenderedErrorPageFetch(statusURL.toString()), originalResponse, {
					status,
					removeContentEncodingHeaders: true
				});
				prepareResponse(newResponse, resolvedRenderOptions);
				return newResponse;
			} catch {
				const response2 = mergeResponses(new Response(null, { status }), originalResponse);
				prepareResponse(response2, resolvedRenderOptions);
				return response2;
			}
		}
		const mod = await getEnvironment(manifest).getComponentByRoute(manifest, errorRouteData);
		const errorState = new FetchState(manifest, request);
		errorState.skipMiddleware = skipMiddleware;
		errorState.clientAddress = resolvedRenderOptions.clientAddress;
		errorState.routeData = errorRouteData;
		errorState.pathname = resolvedPathname;
		errorState.status = status;
		errorState.componentInstance = mod;
		errorState.locals = resolvedRenderOptions.locals ?? {};
		errorState.initialProps = { error };
		try {
			await provideSession(errorState);
			const response2 = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, errorState.routeData, response2)) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			});
			const newResponse = mergeResponses(response2, originalResponse);
			prepareResponse(newResponse, resolvedRenderOptions);
			return newResponse;
		} catch {
			if (skipMiddleware === false) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			});
		} finally {
			await errorState.finalizeAll();
		}
	}
	const response = mergeResponses(new Response(null, { status }), originalResponse);
	prepareResponse(response, resolvedRenderOptions);
	return response;
}
function mergeResponses(newResponse, originalResponse, override) {
	let newResponseHeaders = newResponse.headers;
	if (override?.removeContentEncodingHeaders) {
		newResponseHeaders = new Headers(newResponseHeaders);
		newResponseHeaders.delete("Content-Encoding");
		newResponseHeaders.delete("Content-Length");
	}
	if (!originalResponse) {
		if (override !== void 0) return new Response(newResponse.body, {
			status: override.status,
			statusText: newResponse.statusText,
			headers: newResponseHeaders
		});
		return newResponse;
	}
	const status = override?.status ? override.status : originalResponse.status === 200 ? newResponse.status : originalResponse.status;
	try {
		originalResponse.headers.delete("Content-type");
		originalResponse.headers.delete("Content-Length");
		originalResponse.headers.delete("Transfer-Encoding");
	} catch {}
	const newHeaders = new Headers();
	const seen = /* @__PURE__ */ new Set();
	for (const [name, value] of originalResponse.headers) {
		newHeaders.append(name, value);
		seen.add(name.toLowerCase());
	}
	for (const [name, value] of newResponseHeaders) {
		const lower = name.toLowerCase();
		if (!seen.has(lower) || lower === "set-cookie") newHeaders.append(name, value);
	}
	const mergedResponse = new Response(newResponse.body, {
		status,
		statusText: status === 200 ? newResponse.statusText : originalResponse.statusText,
		headers: newHeaders
	});
	const originalCookies = getCookiesFromResponse(originalResponse);
	const newCookies = getCookiesFromResponse(newResponse);
	if (originalCookies) {
		if (newCookies) originalCookies.merge(newCookies);
		attachCookiesToResponse(mergedResponse, originalCookies);
	} else if (newCookies) attachCookiesToResponse(mergedResponse, newCookies);
	return mergedResponse;
}
// node_modules/astro/dist/core/errors/build-handler.js
async function renderBuildError(manifest, request, options) {
	if (options.status === 500) {
		if (options.response) return options.response;
		throw options.error;
	}
	return renderDefaultError(manifest, request, {
		...options,
		prerenderedErrorPageFetch: void 0
	});
}
// node_modules/astro/dist/core/errors/dev-handler.js
async function renderDevError(manifest, request, { skipMiddleware = false, error, status, response: _response, pathname, ...resolvedRenderOptions }, { shouldInjectCspMetaTags }) {
	if (isAstroError(error) && [MiddlewareNoDataOrNextCalled.name, MiddlewareNotAResponse.name].includes(error.name)) throw error;
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const renderRoute = async (routeData) => {
		try {
			const preloadedComponent = await getEnvironment(manifest).getComponentByRoute(manifest, routeData);
			const errorState = new FetchState(manifest, request);
			errorState.skipMiddleware = skipMiddleware;
			errorState.clientAddress = resolvedRenderOptions.clientAddress;
			errorState.shouldInjectCspMetaTags = shouldInjectCspMetaTags ? !!manifest.csp : false;
			errorState.routeData = routeData;
			errorState.pathname = resolvedPathname;
			errorState.status = status;
			errorState.componentInstance = preloadedComponent;
			errorState.locals = resolvedRenderOptions.locals ?? {};
			errorState.initialProps = { error };
			const response = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, routeData, errorState.routeData, response)) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			if (error) getLogger(manifest).error("router", error.stack || error.message);
			return response;
		} catch (_err) {
			if (skipMiddleware === false) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status: 500,
				skipMiddleware: true,
				error: _err,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			throw _err;
		}
	};
	if (status === 404) {
		const custom404 = getCustom404Route(getRouteTable(manifest));
		if (custom404) return renderRoute(custom404);
	}
	const custom500 = getCustom500Route(getRouteTable(manifest));
	if (!custom500) throw error;
	else return renderRoute(custom500);
}
// node_modules/astro/dist/core/errors/handler.js
function renderErrorPage(manifest, request, options) {
	const env = getEnvironment(manifest);
	switch (env.errorStrategy) {
		case "dev": return renderDevError(manifest, request, options, { shouldInjectCspMetaTags: env.injectCspMetaTagsOnErrorPages });
		case "build": return renderBuildError(manifest, request, options);
		case "default": return renderDefaultError(manifest, request, options);
	}
}
function renderErrorFromState(state, request, options) {
	if (state.renderError) return state.renderError(request, options);
	return renderErrorPage(state.manifest, request, options);
}
function rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, renderedRouteData, response) {
	return skipMiddleware === false && renderedRouteData !== errorRouteData && response.body === null && REROUTABLE_STATUS_CODES.includes(response.status);
}
// node_modules/astro/dist/core/middleware/callMiddleware.js
async function callMiddleware(onRequest, apiContext, responseFunction) {
	let nextCalled = false;
	let responseFunctionPromise = void 0;
	const next = async (payload) => {
		nextCalled = true;
		responseFunctionPromise = responseFunction(apiContext, payload);
		return responseFunctionPromise;
	};
	const middlewarePromise = onRequest(apiContext, next);
	return await Promise.resolve(middlewarePromise).then(async (value) => {
		if (nextCalled) {
			if (typeof value !== "undefined") {
				if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
				return value;
			} else if (responseFunctionPromise) return responseFunctionPromise;
			else throw new AstroError(MiddlewareNotAResponse);
		} else if (typeof value === "undefined") throw new AstroError(MiddlewareNoDataOrNextCalled);
		else if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
		else return value;
	});
}
// node_modules/astro/dist/core/middleware/sequence.js
function sequence(...handlers) {
	const filtered = handlers.filter((h) => !!h);
	const length = filtered.length;
	if (!length) return defineMiddleware((_context, next) => {
		return next();
	});
	return defineMiddleware((context, next) => {
		let carriedPayload = void 0;
		return applyHandle(0, context);
		function applyHandle(i, handleContext) {
			const handle = filtered[i];
			return handle(handleContext, async (payload) => {
				if (i < length - 1) {
					if (payload) {
						const oldPathname = handleContext.url.pathname;
						const state = Reflect.get(handleContext, fetchStateSymbol);
						if (!state) throw new Error("FetchState not found on APIContext. `next(payload)` rewrites require a context created through Astro's request pipeline.");
						const manifest = state.manifest;
						const { routeData, pathname } = await getEnvironment(manifest).tryRewrite(manifest, payload, handleContext.request);
						let newRequest;
						if (payload instanceof Request) newRequest = payload;
						else {
							const request = handleContext.request.method === "GET" || handleContext.request.method === "HEAD" ? handleContext.request : handleContext.request.clone();
							newRequest = copyRequest(payload instanceof URL ? payload : new URL(payload, handleContext.url.origin), request, false, state.logger, routeData.route);
						}
						if (manifest.serverLike === true && handleContext.isPrerendered === false && routeData.prerender === true) throw new AstroError({
							...ForbiddenRewrite,
							message: ForbiddenRewrite.message(handleContext.url.pathname, pathname, routeData.component),
							hint: ForbiddenRewrite.hint(routeData.component)
						});
						carriedPayload = payload;
						handleContext.request = newRequest;
						handleContext.url = new URL(newRequest.url);
						handleContext.params = getParams(routeData, pathname);
						handleContext.routePattern = routeData.route;
						setOriginPathname(handleContext.request, oldPathname, manifest.trailingSlash, manifest.buildFormat);
					}
					return applyHandle(i + 1, handleContext);
				} else return next(payload ?? carriedPayload);
			});
		}
	});
}
// node_modules/astro/dist/core/middleware/load.js
var resolvedMiddleware = /* @__PURE__ */ new WeakMap();
var middlewareMemo = createAsyncManifestMemo(async (manifest) => {
	let handler;
	if (manifest.middleware) {
		const internalMiddlewares = [(await manifest.middleware()).onRequest ?? NOOP_MIDDLEWARE_FN];
		if (manifest.checkOrigin) internalMiddlewares.unshift(createOriginCheckMiddleware());
		handler = sequence(...internalMiddlewares);
	} else handler = NOOP_MIDDLEWARE_FN;
	resolvedMiddleware.set(manifest, handler);
	return handler;
});
function getMiddleware(manifest) {
	return middlewareMemo.get(manifest);
}
// node_modules/astro/dist/core/cache/runtime/noop.js
var EMPTY_OPTIONS = Object.freeze({ tags: [] });
var NoopAstroCache = class {
	enabled = false;
	set() {}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {}
};
var hasWarned = false;
var DisabledAstroCache = class {
	enabled = false;
	#logger;
	constructor(logger) {
		this.#logger = logger;
	}
	#warn() {
		if (!hasWarned) {
			hasWarned = true;
			this.#logger?.warn("cache", "`cache.set()` was called but caching is not enabled. Configure a cache provider in your Astro config under `cache` to enable caching.");
		}
	}
	set() {
		this.#warn();
	}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {
		throw new AstroError(CacheNotEnabled);
	}
};
// node_modules/astro/dist/core/middleware/astro-middleware.js
async function handleMiddleware(state, renderRouteCallback) {
	markFeatureUsed(state.manifest, FetchFeatures.middleware);
	await state.getProps();
	const apiContext = state.getAPIContext();
	state.counter++;
	if (state.counter === 4) return new Response("Loop Detected", {
		status: 508,
		statusText: "Astro detected a loop where you tried to call the rewriting logic more than four times."
	});
	const next = async (ctx, payload) => {
		if (payload) {
			state.logger.debug("router", "Called rewriting to:", payload);
			applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request));
		}
		return renderRouteCallback(state, ctx);
	};
	let response;
	if (state.skipMiddleware) response = await next(apiContext);
	else response = await callMiddleware(sequence(await getMiddleware(state.manifest)), apiContext, next);
	attachCookiesToResponse(response, state.cookies);
	state.response = response;
	return response;
}
// node_modules/astro/dist/core/util/normalized-url.js
function createNormalizedUrl(requestUrl) {
	return normalizeUrl(new URL(requestUrl));
}
function setPathname(url, pathname) {
	if (url.pathname !== pathname) url.pathname = pathname;
}
function normalizeUrl(url) {
	try {
		setPathname(url, validateAndDecodePathname(url.pathname));
	} catch {
		try {
			setPathname(url, decodeURI(url.pathname));
		} catch {}
	}
	setPathname(url, collapseDuplicateSlashes(url.pathname));
	return url;
}
// node_modules/astro/dist/core/rewrites/handler.js
function applyRewriteToState(state, payload, { routeData, componentInstance, newUrl, pathname }, { mergeCookies = false } = {}) {
	const oldPathname = state.pathname;
	const isI18nFallback = routeData.fallbackRoutes && routeData.fallbackRoutes.length > 0;
	if (state.manifest.serverLike && !state.routeData.prerender && routeData.prerender && !isI18nFallback) throw new AstroError({
		...ForbiddenRewrite,
		message: ForbiddenRewrite.message(state.pathname, pathname, routeData.component),
		hint: ForbiddenRewrite.hint(routeData.component)
	});
	state.routeData = routeData;
	state.componentInstance = componentInstance;
	if (payload instanceof Request) state.request = payload;
	else state.request = copyRequest(newUrl, state.request, routeData.prerender, state.logger, state.routeData.route);
	state.url = createNormalizedUrl(state.request.url);
	if (mergeCookies) {
		const newCookies = new AstroCookies(state.request, state.logger);
		if (state.cookies) newCookies.merge(state.cookies);
		state.cookies = newCookies;
	}
	state.params = getParams(routeData, pathname);
	state.pathname = pathname;
	state.isRewriting = true;
	state.status = 200;
	setOriginPathname(state.request, oldPathname, state.manifest.trailingSlash, state.manifest.buildFormat);
	state.invalidateContexts();
}
async function executeRewrite(state, payload) {
	state.logger.debug("router", "Calling rewrite: ", payload);
	applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request), { mergeCookies: true });
	return handleMiddleware(state, handlePages);
}
// node_modules/astro/dist/core/manifest/derived.js
var sites = createManifestMemo((manifest) => manifest.site ? new URL(manifest.site) : void 0);
function getSite(manifest) {
	return sites.get(manifest);
}
// node_modules/astro/dist/core/server-islands/mappings.js
async function getServerIslands(manifest) {
	if (manifest.serverIslandMappings) return manifest.serverIslandMappings();
	return {
		serverIslandMap: /* @__PURE__ */ new Map(),
		serverIslandNameMap: /* @__PURE__ */ new Map()
	};
}
// node_modules/astro/dist/core/fetch/fetch-state.js
var slotValuesSymbol = /* @__PURE__ */ Symbol("astro.slotValues");
function getFetchStateFromAPIContext(context) {
	const state = context[fetchStateSymbol];
	if (!state) throw new Error("FetchState not found on APIContext. This is an internal error — the context was not created through Astro's request pipeline.");
	return state;
}
var FetchState = class {
	/** The manifest — the single ambient source of static, build-time data. */
	manifest;
	/** The manifest's identity-stable logger, captured once at construction. */
	logger;
	/**
	* Whether page renders stream. From the facade hooks on the fast path,
	* else the environment's default.
	*/
	streaming;
	/**
	* Internal facade hook: late-bound `app.renderError` dispatch. Undefined on
	* bare and custom-handler paths — those fall through to the environment's
	* error strategy (`renderErrorPage`).
	*/
	renderError;
	/**
	* Internal facade hook: late-bound `app.logThisRequest` dispatch. Undefined
	* on bare and custom-handler paths — those fall through to the
	* environment's `logRequest` behavior.
	*/
	logRequest;
	/**
	* The request to render. Mutated during rewrites so subsequent renders
	* see the rewritten URL.
	*/
	request;
	routeData;
	/**
	* The pathname to use for routing and rendering. Starts out as the raw,
	* base-stripped, decoded pathname from the request. May be further
	* normalized by `handleRequest` after routeData is known (in dev, when
	* the matched route has no `.html` extension, `.html` / `/index.html`
	* suffixes are stripped).
	*/
	pathname;
	/** Resolved render options (addCookieHeader, clientAddress, locals, etc.). */
	renderOptions;
	/** When the request started, used to log duration. */
	timeStart;
	/**
	* The route's loaded component module. Set before middleware runs; may
	* be swapped during in-flight rewrites from inside the middleware chain.
	*/
	componentInstance;
	/**
	* Slot overrides supplied by the container API. `undefined` for HTTP
	* requests — `PagesHandler` coalesces to `{}` on read so we don't
	* allocate an empty object per request.
	*/
	slots;
	/**
	* The `Response` produced by handlers, if any. Set after page
	* rendering or middleware completes.
	*/
	response;
	/**
	* Default HTTP status for the rendered response. Callers override
	* before rendering runs (e.g. `handleRequest` sets this from
	* `BaseApp.getDefaultStatusCode`; error handlers set `404` / `500`).
	*/
	status = 200;
	/** Whether user middleware should be skipped for this request. */
	skipMiddleware = false;
	/**
	* Set to `true` when the request path was encoded too many times to fully
	* decode (see {@link validateAndDecodePathname}). These requests are
	* rejected with a `400` before middleware or routing run.
	*/
	invalidEncoding = false;
	/** A flag that tells the render content if the rewriting was triggered. */
	isRewriting = false;
	/** A safety net in case of loops (rewrite counter). */
	counter = 0;
	/** Cookies for this request. Created lazily on first access. */
	cookies;
	/** Route params derived from routeData + pathname. Computed lazily. */
	#params;
	get params() {
		if (!this.#params && this.routeData) this.#params = getParams(this.routeData, this.pathname);
		return this.#params;
	}
	set params(value) {
		this.#params = value;
	}
	/** Normalized URL for this request. */
	url;
	/** Client address for this request. */
	clientAddress;
	/** Whether this is a partial render (container API). */
	partial;
	/** Internal metadata about the current response route type. */
	responseRouteType;
	/** Internal flag to prevent rerouting this response to an error page. */
	skipErrorReroute = false;
	/** Whether to inject CSP meta tags. */
	shouldInjectCspMetaTags;
	/** Request-scoped locals object, shared with user middleware. */
	locals = {};
	/**
	* Memoized `props` (see `getProps`). `null` means "not yet computed"
	* — using `null` (rather than `undefined`) keeps the hidden class
	* stable and distinct from a valid-but-empty result.
	*/
	props = null;
	/** Memoized `ActionAPIContext` (see `getActionAPIContext`). */
	actionApiContext = null;
	/** Memoized `APIContext` (see `getAPIContext`). */
	apiContext = null;
	/** Registered context providers keyed by name. Lazy-initialized on first provide(). */
	#providers;
	/** Cached values from resolved providers. Lazy-initialized on first resolve(). */
	#providersResolvedValues;
	/** Cached promise for lazy component instance loading. */
	#componentInstancePromise;
	/** SSR result for the current page render. */
	result;
	/** Initial props (from container/error handler). */
	initialProps = {};
	/** Memoized Astro page partial. */
	#astroPagePartial;
	/**
	* Locale-prefixed pathname derived from the Host header for domain-based
	* i18n routing (e.g. `/en/boats/1/foo`), or `undefined` when the request
	* isn't served from a locale-mapped domain. When set, `this.pathname` is
	* derived from it so locale/param resolution match the route pattern.
	*/
	#domainPathname;
	/** Memoized current locale. */
	#currentLocale;
	/** Memoized preferred locale. */
	#preferredLocale;
	/** Memoized preferred locale list. */
	#preferredLocaleList;
	constructor(manifest, request, options, hooks) {
		this.manifest = manifest;
		this.logger = getLogger(manifest);
		this.streaming = hooks?.streaming ?? getEnvironment(manifest).defaultStreaming(manifest);
		this.renderError = hooks?.renderError;
		this.logRequest = hooks?.logRequest;
		this.request = request;
		options ??= getRenderOptions(request);
		this.routeData = options?.routeData;
		const self = this;
		this.renderOptions = {
			...options ?? {
				addCookieHeader: false,
				clientAddress: void 0,
				prerenderedErrorPageFetch: fetch,
				routeData: void 0,
				waitUntil: void 0
			},
			get locals() {
				return self.locals;
			}
		};
		this.componentInstance = void 0;
		this.slots = void 0;
		const url = new URL(request.url);
		const publicPathname = this.#normalizePathname(url.pathname);
		const pathname = this.#computePathname(publicPathname);
		setPathname(url, publicPathname);
		setPathname(url, collapseDuplicateSlashes(url.pathname));
		const domainPathname = computePathnameFromDomain(request, url, manifest.i18n, manifest.base, manifest.trailingSlash, manifest.allowedDomains, this.logger, pathname);
		if (domainPathname) {
			this.#domainPathname = domainPathname;
			this.pathname = domainPathname;
		} else this.pathname = pathname;
		this.timeStart = performance.now();
		this.clientAddress = options?.clientAddress;
		this.locals = options?.locals ?? {};
		this.url = url;
		this.cookies = new AstroCookies(request, this.logger);
		if (manifest.allowedDomains && manifest.allowedDomains.length > 0 && !this.routeData?.prerender) this.#applyForwardedHeaders();
		if (!Reflect.get(this.request, originPathnameSymbol)) setOriginPathname(this.request, this.pathname, manifest.trailingSlash, manifest.buildFormat);
		this.#resolveRouteData();
	}
	/**
	* Triggers a rewrite. Delegates to the rewrites handler module.
	*/
	rewrite(payload) {
		return executeRewrite(this, payload);
	}
	/**
	* Creates the SSR result for the current page render.
	*/
	async createResult(mod, ctx) {
		const manifest = this.manifest;
		const env = getEnvironment(manifest);
		const { clientDirectives, inlinedScripts, compressHTML } = manifest;
		const renderers = env.getRenderers(manifest);
		const resolve = (specifier) => env.resolve(manifest, specifier);
		const routeData = this.routeData;
		const { links, scripts, styles } = await env.headElements(manifest, routeData);
		const extraStyleHashes = [];
		const extraScriptHashes = [];
		const shouldInjectCspMetaTags = this.shouldInjectCspMetaTags ?? manifest.shouldInjectCspMetaTags;
		const cspAlgorithm = manifest.csp?.algorithm ?? "SHA-256";
		if (shouldInjectCspMetaTags) {
			for (const style of styles) extraStyleHashes.push(await generateCspDigest(style.children, cspAlgorithm));
			for (const script of scripts) extraScriptHashes.push(await generateCspDigest(script.children, cspAlgorithm));
		}
		const componentMetadata = await env.componentMetadata(manifest, routeData) ?? manifest.componentMetadata;
		const headers = new Headers({ "Content-Type": "text/html" });
		const partial = typeof this.partial === "boolean" ? this.partial : Boolean(mod.partial);
		const actionResult = hasActionPayload(this.locals) ? deserializeActionResult(this.locals._actionPayload.actionResult) : void 0;
		const status = this.status;
		const response = {
			status: actionResult?.error ? actionResult?.error.status : status,
			statusText: actionResult?.error ? actionResult?.error.type : "OK",
			get headers() {
				return headers;
			},
			set headers(_) {
				throw new AstroError(AstroResponseHeadersReassigned);
			}
		};
		const state = this;
		const result = {
			base: manifest.base,
			userAssetsBase: manifest.userAssetsBase,
			cancelled: false,
			clientDirectives,
			inlinedScripts,
			componentMetadata,
			compressHTML,
			cookies: this.cookies,
			createAstro: (props, slots) => state.createAstro(result, props, slots, ctx),
			links,
			params: this.params,
			partial,
			pathname: this.pathname,
			renderers,
			resolve,
			response,
			request: this.request,
			scripts,
			styles,
			actionResult,
			async getServerIslandNameMap() {
				return (await getServerIslands(manifest)).serverIslandNameMap ?? /* @__PURE__ */ new Map();
			},
			key: manifest.key,
			trailingSlash: manifest.trailingSlash,
			_metadata: {
				hasHydrationScript: false,
				rendererSpecificHydrationScripts: /* @__PURE__ */ new Set(),
				hasRenderedHead: false,
				renderedScripts: /* @__PURE__ */ new Set(),
				hasDirectives: /* @__PURE__ */ new Set(),
				hasRenderedServerIslandRuntime: false,
				headInTree: false,
				extraHead: [],
				extraStyleHashes,
				extraScriptHashes,
				propagators: /* @__PURE__ */ new Set(),
				routeHasPropagation: false,
				pendingSlotEvaluations: [],
				templateDepth: 0
			},
			cspDestination: manifest.csp?.cspDestination ?? (routeData.prerender ? "meta" : "header"),
			shouldInjectCspMetaTags,
			cspAlgorithm,
			directives: manifest.csp?.directives ? [...manifest.csp.directives] : [],
			scriptHashes: manifest.csp?.scriptHashes ? [...manifest.csp.scriptHashes] : [],
			scriptResources: manifest.csp?.scriptResources ? [...manifest.csp.scriptResources] : [],
			styleHashes: manifest.csp?.styleHashes ? [...manifest.csp.styleHashes] : [],
			styleResources: manifest.csp?.styleResources ? [...manifest.csp.styleResources] : [],
			isStrictDynamic: manifest.csp?.isStrictDynamic ?? false,
			scriptDirective: {
				resources: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.resources] : [],
				hashes: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.hashes] : [],
				strictDynamic: manifest.csp?.scriptDirective?.strictDynamic ?? false
			},
			styleDirective: {
				resources: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.resources] : [],
				hashes: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.hashes] : []
			},
			speculationRulesContent: manifest.csp?.speculationRulesContent,
			internalFetchHeaders: manifest.internalFetchHeaders
		};
		this.result = result;
		return result;
	}
	/**
	* Creates the Astro global object for a component render.
	*/
	createAstro(result, props, slotValues, apiContext) {
		let astroPagePartial;
		if (this.isRewriting) this.#astroPagePartial = this.createAstroPagePartial(result, apiContext);
		this.#astroPagePartial ??= this.createAstroPagePartial(result, apiContext);
		astroPagePartial = this.#astroPagePartial;
		const Astro = Object.assign(Object.create(astroPagePartial), {
			props,
			self: null
		});
		Object.defineProperty(Astro, slotValuesSymbol, {
			value: slotValues,
			writable: true,
			configurable: true,
			enumerable: false
		});
		return Astro;
	}
	/**
	* Creates the Astro page-level partial (prototype for Astro global).
	*/
	createAstroPagePartial(result, apiContext) {
		const state = this;
		const { cookies, locals, params, logger, url } = this;
		const { response } = result;
		const redirect = (path, status = 302) => {
			if (state.request[responseSentSymbol$1]) throw new AstroError({ ...ResponseSentError });
			return new Response(null, {
				status,
				headers: { Location: path }
			});
		};
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		const callAction = createCallAction(apiContext);
		const partial = {
			generator: ASTRO_GENERATOR,
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			cookies,
			get slots() {
				const slotsByAstro = result._metadata.slotsByAstro ??= /* @__PURE__ */ new WeakMap();
				let slots = slotsByAstro.get(this);
				if (slots === void 0) {
					slots = new Slots(result, this[slotValuesSymbol] ?? null, logger);
					slotsByAstro.set(this, slots);
				}
				return slots;
			},
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			locals,
			redirect,
			rewrite,
			request: this.request,
			response,
			site: getSite(this.manifest),
			getActionResult: createGetActionResult(locals),
			get callAction() {
				return callAction;
			},
			url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(logger);
			}
		};
		this.defineProviderGetters(partial);
		return partial;
	}
	getClientAddress() {
		const { clientAddress } = this;
		const routeData = this.routeData;
		if (routeData.prerender) throw new AstroError({
			...PrerenderClientAddressNotAvailable,
			message: PrerenderClientAddressNotAvailable.message(routeData.component)
		});
		if (clientAddress) return clientAddress;
		if (this.manifest.adapterName) throw new AstroError({
			...ClientAddressNotAvailable,
			message: ClientAddressNotAvailable.message(this.manifest.adapterName)
		});
		throw new AstroError(StaticClientAddressNotAvailable);
	}
	getCookies() {
		return this.cookies;
	}
	getCsp() {
		const state = this;
		if (!this.manifest.csp) {
			if (getEnvironment(this.manifest).runtimeMode === "production") this.logger.warn("csp", `context.csp was used when rendering the route ${colors.green(state.routeData.route)}, but CSP was not configured. For more information, see https://docs.astro.build/en/reference/configuration-reference/#securitycsp`);
			return;
		}
		const warnedFallback = /* @__PURE__ */ new Set();
		const warnFallback = (family, kind) => {
			if (kind === "default" || !state.result) return;
			const defaultResources = (family === "script" ? state.result.scriptDirective : state.result.styleDirective).resources.map(normalizeCspResourceEntry).filter((entry) => entry.kind === "default").map((entry) => entry.resource);
			if (defaultResources.length === 0) return;
			const key = `${family}:${kind}`;
			if (warnedFallback.has(key)) return;
			warnedFallback.add(key);
			const general = `${family}-src`;
			const specific = `${general}-${kind === "element" ? "elem" : "attr"}`;
			state.logger.warn("csp", `A resource was added to \`${specific}\`, but \`${general}\` also defines custom resources (${defaultResources.join(" ")}). Because \`${specific}\` overrides \`${general}\` for its scope (browsers do not fall back), those resources will not apply there. Add them to \`${specific}\` as well if needed.`);
		};
		return {
			insertDirective(payload) {
				if (state.result) state.result.directives = pushDirective(state.result.directives, payload);
			},
			insertScriptResource(payload) {
				if (!state.result) return;
				warnFallback("script", normalizeCspResourceEntry(payload).kind);
				state.result.scriptDirective.resources.push(payload);
			},
			insertStyleResource(payload) {
				if (!state.result) return;
				warnFallback("style", normalizeCspResourceEntry(payload).kind);
				state.result.styleDirective.resources.push(payload);
			},
			insertStyleHash(payload) {
				state.result?.styleDirective.hashes.push(payload);
			},
			insertScriptHash(payload) {
				state.result?.scriptDirective.hashes.push(payload);
			}
		};
	}
	computeCurrentLocale() {
		const { url, manifest: { i18n }, routeData } = this;
		if (!i18n || !routeData) return;
		const { defaultLocale, locales, strategy } = i18n;
		const fallbackTo = strategy === "pathname-prefix-other-locales" || strategy === "domains-prefix-other-locales" ? defaultLocale : void 0;
		if (this.#currentLocale) return this.#currentLocale;
		let computedLocale;
		if (isRouteServerIsland(routeData)) {
			let referer = this.request.headers.get("referer");
			if (referer) {
				if (URL.canParse(referer)) referer = new URL(referer).pathname;
				computedLocale = computeCurrentLocale(referer, locales, defaultLocale);
			}
		} else {
			let pathname = routeData.pathname;
			if (this.#domainPathname) pathname = this.pathname;
			else if (url && !routeData.pattern.test(url.pathname)) {
				for (const fallbackRoute of routeData.fallbackRoutes) if (fallbackRoute.pattern.test(url.pathname)) {
					pathname = fallbackRoute.pathname;
					break;
				}
			}
			pathname = pathname && !isRoute404or500(routeData) ? pathname : url.pathname ?? this.pathname;
			computedLocale = computeCurrentLocale(pathname, locales, defaultLocale);
			if (routeData.params.length > 0) {
				const localeFromParams = computeCurrentLocaleFromParams(this.params, locales);
				if (localeFromParams) computedLocale = localeFromParams;
			}
		}
		this.#currentLocale = computedLocale ?? fallbackTo;
		return this.#currentLocale;
	}
	computePreferredLocale() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocale ??= computePreferredLocale(request, i18n.locales);
	}
	computePreferredLocaleList() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocaleList ??= computePreferredLocaleList(request, i18n.locales);
	}
	/**
	* Lazily loads the route's component module. Returns the cached
	* instance if already loaded. The promise is cached so concurrent
	* callers share the same load.
	*/
	async loadComponentInstance() {
		if (this.componentInstance) return this.componentInstance;
		if (this.#componentInstancePromise) return this.#componentInstancePromise;
		this.#componentInstancePromise = getEnvironment(this.manifest).getComponentByRoute(this.manifest, this.routeData).then((mod) => {
			this.componentInstance = mod;
			return mod;
		});
		return this.#componentInstancePromise;
	}
	/**
	* Registers a context provider under the given key. Handlers call
	* this to contribute values to the request context (e.g. sessions).
	* The `create` factory is called lazily on the first `resolve(key)`.
	*/
	provide(key, provider) {
		(this.#providers ??= /* @__PURE__ */ new Map()).set(key, provider);
	}
	/**
	* Lazily resolves a provider registered under `key`. Calls
	* `provider.create()` on first access and caches the result.
	* Returns `undefined` if no provider was registered for the key.
	*/
	resolve(key) {
		if (this.#providersResolvedValues?.has(key)) return this.#providersResolvedValues.get(key);
		const provider = this.#providers?.get(key);
		if (!provider) return void 0;
		const value = provider.create();
		(this.#providersResolvedValues ??= /* @__PURE__ */ new Map()).set(key, value);
		return value;
	}
	/**
	* Runs all registered `finalize` callbacks. Should be called after
	* the response is produced, typically in a `finally` block.
	*
	* Returns synchronously (no promise allocation) when nothing needs
	* finalizing — important for the hot path where sessions are not used.
	*/
	finalizeAll() {
		if (!this.#providersResolvedValues || this.#providersResolvedValues.size === 0) return;
		let chain;
		for (const [key, provider] of this.#providers) if (provider.finalize && this.#providersResolvedValues.has(key)) {
			const result = provider.finalize(this.#providersResolvedValues.get(key));
			if (result) chain = chain ? chain.then(() => result) : result;
		}
		return chain;
	}
	/**
	* Adds lazy getters to `target` for each registered provider key.
	* Used by context creation (APIContext, Astro global) so that
	* provider values like `session` and `cache` appear as properties
	* without hard-coding the keys.
	*
	* Always defines a `session` getter (returning `undefined` when no
	* provider is registered) so `ctx.session` / `Astro.session` is a
	* present property regardless of whether the sessions handler was
	* included in the pipeline.
	*/
	defineProviderGetters(target) {
		const state = this;
		if (this.#providers) for (const key of this.#providers.keys()) Object.defineProperty(target, key, {
			get: () => state.resolve(key),
			enumerable: true,
			configurable: true
		});
		if (!this.#providers?.has("session")) {
			let warned = false;
			Object.defineProperty(target, "session", {
				get() {
					if (!warned) {
						warned = true;
						state.logger.warn("session", "`Astro.session` was accessed but no session storage is configured. Either configure the storage manually or use an adapter that provides session storage. For more information, see https://docs.astro.build/en/guides/sessions/");
					}
				},
				enumerable: true,
				configurable: true
			});
		}
	}
	/**
	* Resolves the route to use for this request and stores it on
	* `this.routeData`. If the adapter (or the dev server) provided a
	* `routeData` via render options it's already set and this is a
	* no-op. Otherwise we use the app's synchronous route matcher and
	* fall back to a `404.astro` route so middleware can still run.
	*
	* Called eagerly from the constructor so individual handlers
	* (actions, pages, middleware, etc.) always see a resolved route
	* without the caller needing an extra setup step.
	*
	* Once routeData is known, finalizes `this.pathname`: in dev, if the
	* matched route has no `.html` extension, strip `.html` / `/index.html`
	* suffixes so the rendering pipeline sees the canonical pathname.
	*/
	/**
	* Strip `.html` / `/index.html` suffixes from the pathname so the
	* rendering pipeline sees the canonical route path. Only applies to
	* page routes where `.html` is framework-injected. Endpoint routes
	* preserve `.html` because any such suffix is user-provided (e.g.
	* from `getStaticPaths` params). Skipped when the matched route
	* itself has an `.html` extension in its definition.
	*/
	#stripHtmlExtension() {
		if (this.routeData && this.routeData.type === "page" && !routeHasHtmlExtension(this.routeData)) {
			const original = this.pathname;
			this.pathname = this.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
			if (this.manifest.trailingSlash === "always" && this.pathname !== "" && !this.pathname.endsWith("/")) this.pathname += "/";
			if (this.pathname !== original && this.routeData.pattern.test(original) && !this.routeData.pattern.test(this.pathname)) this.pathname = original;
		}
	}
	#resolveRouteData() {
		if (this.routeData) {
			this.#stripHtmlExtension();
			return;
		}
		const matched = matchRoute(this.manifest, this.pathname);
		if (matched && matched.prerender && this.manifest.serverLike) {
			if (matched.params.length > 0) {
				const allMatches = matchAllRoutes(this.manifest, this.pathname);
				this.routeData = allMatches.find((r) => !r.prerender);
			} else this.routeData = void 0;
		} else this.routeData = matched;
		this.logger.debug("router", "Astro matched the following route for " + this.request.url);
		this.logger.debug("router", "RouteData:\n" + this.routeData);
		if (!this.routeData) {
			const custom404 = getCustom404Route(getRouteTable(this.manifest));
			if (custom404 && !custom404.prerender) this.routeData = custom404;
		}
		if (!this.routeData) {
			this.logger.debug("router", "Astro hasn't found routes that match " + this.request.url);
			this.logger.debug("router", "Here's the available routes:\n", getRouteTable(this.manifest));
			return;
		}
		this.#stripHtmlExtension();
	}
	/**
	* Strips the manifest's base from a normalized request pathname and prepends
	* a forward slash.
	*
	* Mirrors `BaseApp.removeBase`: the router matches against this stripped path
	* while middleware reads the un-stripped `context.url.pathname`, so both must
	* strip the base identically.
	*/
	#computePathname(normalizedPathname) {
		return prependForwardSlash(stripRequestBase(normalizedPathname, this.manifest.base));
	}
	/**
	* Decodes and normalizes the public request pathname before deriving the
	* separate pathname used for route matching.
	*/
	#normalizePathname(pathname) {
		try {
			pathname = validateAndDecodePathname(pathname);
		} catch (e) {
			if (e instanceof MultiLevelEncodingError) this.invalidEncoding = true;
			else this.logger.error(null, e.toString());
		}
		return collapseDuplicateSlashes(pathname);
	}
	/**
	* Reads X-Forwarded-Proto, X-Forwarded-Host, and X-Forwarded-Port
	* from the request headers, validates them against the manifest's
	* `allowedDomains`, and updates `this.url` accordingly. Also resolves
	* `clientAddress` from X-Forwarded-For when the host is trusted.
	*
	* Only called when `allowedDomains` is configured — without it,
	* forwarded headers are never trusted.
	*/
	#applyForwardedHeaders() {
		const headers = this.request.headers;
		const allowedDomains = this.manifest.allowedDomains;
		const validated = validateForwardedHeaders(getFirstForwardedValue(headers.get("x-forwarded-proto") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-host") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-port") ?? void 0), allowedDomains);
		if (!validated.protocol && !validated.host && !validated.port) return;
		if (validated.protocol) this.url.protocol = validated.protocol + ":";
		if (validated.host) {
			const colonIdx = validated.host.indexOf(":");
			if (colonIdx !== -1) {
				this.url.hostname = validated.host.slice(0, colonIdx);
				this.url.port = validated.host.slice(colonIdx + 1);
			} else {
				this.url.hostname = validated.host;
				this.url.port = "";
			}
		}
		if (validated.port) this.url.port = validated.port;
		if (validated.host !== void 0 && !this.clientAddress) {
			const forwardedFor = getFirstForwardedValue(this.request.headers.get("x-forwarded-for") ?? void 0);
			if (forwardedFor) this.clientAddress = forwardedFor;
		}
		this.request = new Request(this.url, this.request);
	}
	/**
	* Returns the resolved `props` for this render, computing them lazily
	* from the route + component module on first access. If the
	* `initialProps` already carries user-supplied props (e.g. the
	* container API) those are used verbatim.
	*/
	async getProps() {
		if (this.props !== null) return this.props;
		if (Object.keys(this.initialProps).length > 0) {
			this.props = this.initialProps;
			return this.props;
		}
		const mod = await this.loadComponentInstance();
		this.props = await getProps({
			mod,
			routeData: this.routeData,
			routeCache: getRouteCache(this.manifest),
			pathname: this.pathname,
			logger: this.logger,
			serverLike: this.manifest.serverLike,
			base: this.manifest.base,
			trailingSlash: this.manifest.trailingSlash
		});
		return this.props;
	}
	/**
	* Returns the `ActionAPIContext` for this render, creating it lazily.
	* Used by middleware, actions, and page dispatch.
	*/
	getActionAPIContext() {
		if (this.actionApiContext !== null) return this.actionApiContext;
		const state = this;
		const ctx = {
			get cookies() {
				return state.cookies;
			},
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			generator: ASTRO_GENERATOR,
			get locals() {
				return state.locals;
			},
			set locals(_) {
				throw new AstroError(LocalsReassigned);
			},
			params: this.params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			request: this.request,
			site: getSite(this.manifest),
			url: this.url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(state.logger);
			}
		};
		this.defineProviderGetters(ctx);
		this.actionApiContext = ctx;
		return this.actionApiContext;
	}
	/**
	* Returns the `APIContext` for this render, creating it lazily from
	* the memoized props + action context.
	*
	* Callers must ensure `getProps()` has resolved at least once before
	* calling this.
	*/
	getAPIContext() {
		if (this.apiContext !== null) return this.apiContext;
		const actionApiContext = this.getActionAPIContext();
		const state = this;
		const redirect = (path, status = 302) => new Response(null, {
			status,
			headers: { Location: path }
		});
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		actionApiContext[fetchStateSymbol] = this;
		this.apiContext = Object.assign(actionApiContext, {
			props: this.props,
			redirect,
			rewrite,
			getActionResult: createGetActionResult(actionApiContext.locals),
			callAction: createCallAction(actionApiContext)
		});
		return this.apiContext;
	}
	/**
	* Invalidates the cached `APIContext` so the next `getAPIContext()`
	* call re-derives it from the (possibly mutated) state. Used
	* after an in-flight rewrite swaps the route / request / params.
	*/
	invalidateContexts() {
		this.props = null;
		this.actionApiContext = null;
		this.apiContext = null;
	}
	resetResponseMetadata() {
		this.responseRouteType = void 0;
		this.skipErrorReroute = false;
	}
};
// node_modules/@astrojs/internal-helpers/dist/object.js
var FORBIDDEN_PATH_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
// node_modules/astro/dist/actions/noop-actions.js
var NOOP_ACTIONS_MOD = { server: {} };
// node_modules/astro/dist/actions/load.js
var actionsMemo = createAsyncManifestMemo(async (manifest) => manifest.actions ? await manifest.actions() : NOOP_ACTIONS_MOD);
function getActions(manifest) {
	return actionsMemo.get(manifest);
}
async function getAction(manifest, path) {
	const pathKeys = path.split(".").map((key) => decodeURIComponent(key));
	let { server } = await getActions(manifest);
	if (!server || !(typeof server === "object")) throw new TypeError(`Expected \`server\` export in actions file to be an object. Received ${typeof server}.`);
	for (const key of pathKeys) {
		if (typeof server === "function") throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (FORBIDDEN_PATH_KEYS.has(key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (!Object.hasOwn(server, key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		server = server[key];
	}
	if (typeof server !== "function") throw new TypeError(`Expected handler for action ${pathKeys.join(".")} to be a function. Received ${typeof server}.`);
	return server;
}
// node_modules/astro/dist/actions/runtime/server.js
function getActionContext(context) {
	const callerInfo = getCallerInfo(context);
	const actionResultAlreadySet = Boolean(context.locals._actionPayload);
	let action = void 0;
	if (callerInfo && context.request.method === "POST" && !actionResultAlreadySet) action = {
		calledFrom: callerInfo.from,
		name: callerInfo.name,
		handler: async () => {
			const { manifest } = getFetchStateFromAPIContext(context);
			const callerInfoName = shouldAppendForwardSlash(manifest.trailingSlash, manifest.buildFormat) ? removeTrailingForwardSlash(callerInfo.name) : callerInfo.name;
			let baseAction;
			try {
				baseAction = await getAction(manifest, callerInfoName);
			} catch (error) {
				if (error instanceof Error && "name" in error && typeof error.name === "string" && error.name === ActionNotFoundError.name) return {
					data: void 0,
					error: new ActionError({ code: "NOT_FOUND" })
				};
				throw error;
			}
			const bodySizeLimit = manifest.actionBodySizeLimit;
			let input;
			try {
				input = await parseRequestBody(context.request, bodySizeLimit);
			} catch (e) {
				if (e instanceof ActionError) return {
					data: void 0,
					error: e
				};
				if (e instanceof TypeError) return {
					data: void 0,
					error: new ActionError({ code: "UNSUPPORTED_MEDIA_TYPE" })
				};
				throw e;
			}
			const omitKeys = [
				"props",
				"getActionResult",
				"callAction",
				"redirect"
			];
			const actionAPIContext = Object.create(Object.getPrototypeOf(context), Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(context)).filter(([key]) => !omitKeys.includes(key))));
			Reflect.set(actionAPIContext, ACTION_API_CONTEXT_SYMBOL, true);
			return baseAction.bind(actionAPIContext)(input);
		}
	};
	function setActionResult(actionName, actionResult) {
		context.locals._actionPayload = {
			actionResult,
			actionName
		};
	}
	return {
		action,
		setActionResult,
		serializeActionResult,
		deserializeActionResult
	};
}
function getCallerInfo(ctx) {
	if (ctx.routePattern === "/_actions/[...path]") return {
		from: "rpc",
		name: ctx.url.pathname.replace(/^.*\/_actions\//, "")
	};
	const queryParam = ctx.url.searchParams.get(ACTION_QUERY_PARAMS.actionName);
	if (queryParam) return {
		from: "form",
		name: queryParam
	};
}
async function parseRequestBody(request, bodySizeLimit) {
	const contentType = request.headers.get("content-type");
	const contentLengthHeader = request.headers.get("content-length");
	const contentLength = contentLengthHeader ? Number.parseInt(contentLengthHeader, 10) : void 0;
	const hasContentLength = typeof contentLength === "number" && Number.isFinite(contentLength);
	if (!contentType) return void 0;
	if (hasContentLength && contentLength > bodySizeLimit) throw new ActionError({
		code: "CONTENT_TOO_LARGE",
		message: `Request body exceeds ${bodySizeLimit} bytes`
	});
	try {
		if (hasContentType(contentType, formContentTypes)) {
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				return await new Request(request.url, {
					method: request.method,
					headers: request.headers,
					body: toArrayBuffer(body)
				}).formData();
			}
			return await request.clone().formData();
		}
		if (hasContentType(contentType, ["application/json"])) {
			if (contentLength === 0) return void 0;
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				if (body.byteLength === 0) return void 0;
				return JSON.parse(new TextDecoder().decode(body));
			}
			return await request.clone().json();
		}
	} catch (e) {
		if (e instanceof BodySizeLimitError) throw new ActionError({
			code: "CONTENT_TOO_LARGE",
			message: `Request body exceeds ${bodySizeLimit} bytes`
		});
		throw e;
	}
	throw new TypeError("Unsupported content type");
}
var ACTION_API_CONTEXT_SYMBOL = /* @__PURE__ */ Symbol.for("astro.actionAPIContext");
var formContentTypes = ["application/x-www-form-urlencoded", "multipart/form-data"];
function hasContentType(contentType, expected) {
	const type = contentType.split(";")[0].toLowerCase();
	return expected.some((t) => type === t);
}
function serializeActionResult(res) {
	if (res.error) {
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/sm-look-d8b66ef9/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SITE": "https://irving1211.github.io",
			"SSR": true
		}, {
			OS: "Windows_NT",
			_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
		})?.DEV) actionResultErrorStack.set(res.error.stack);
		let body2;
		if (res.error instanceof ActionInputError) body2 = {
			type: res.error.type,
			issues: res.error.issues,
			fields: res.error.fields
		};
		else body2 = {
			...res.error,
			message: res.error.message
		};
		return {
			type: "error",
			status: res.error.status,
			contentType: "application/json",
			body: JSON.stringify(body2)
		};
	}
	if (res.data === void 0) return {
		type: "empty",
		status: 204
	};
	let body;
	try {
		body = stringify(res.data, { URL: (value) => value instanceof URL && value.href });
	} catch (e) {
		let hint = ActionsReturnedInvalidDataError.hint;
		if (res.data instanceof Response) hint = REDIRECT_STATUS_CODES.includes(res.data.status) ? "If you need to redirect when the action succeeds, trigger a redirect where the action is called. See the Actions guide for server and client redirect examples: https://docs.astro.build/en/guides/actions." : "If you need to return a Response object, try using a server endpoint instead. See https://docs.astro.build/en/guides/endpoints/#server-endpoints-api-routes";
		throw new AstroError({
			...ActionsReturnedInvalidDataError,
			message: ActionsReturnedInvalidDataError.message(String(e)),
			hint
		});
	}
	return {
		type: "data",
		status: 200,
		contentType: "application/json+devalue",
		body
	};
}
function toArrayBuffer(buffer) {
	const copy = new Uint8Array(buffer.byteLength);
	copy.set(buffer);
	return copy.buffer;
}
// node_modules/astro/dist/actions/handler.js
function handleAction(apiContext, state) {
	markFeatureUsed(state.manifest, FetchFeatures.actions);
	if (apiContext.isPrerendered) return;
	const { action, setActionResult } = getActionContext(apiContext);
	if (!action) return;
	if (state.manifest.checkOrigin && isForbiddenCrossOriginRequest(apiContext.request, apiContext.url, apiContext.isPrerendered)) return Promise.resolve(createCrossOriginForbiddenResponse(apiContext.request));
	return executeAction(action, setActionResult);
}
async function executeAction(action, setActionResult) {
	const serialized = serializeActionResult(await action.handler());
	if (action.calledFrom === "rpc") {
		if (serialized.type === "empty") return new Response(null, { status: serialized.status });
		return new Response(serialized.body, {
			status: serialized.status,
			headers: { "Content-Type": serialized.contentType }
		});
	}
	setActionResult(action.name, serialized);
}
// node_modules/astro/dist/core/routing/3xx.js
function redirectTemplate({ status, absoluteLocation, relativeLocation, from }) {
	const delay = status === 302 ? 2 : 0;
	const rel = escape(String(relativeLocation));
	return `<!doctype html>
<title>Redirecting to: ${rel}</title>
<meta http-equiv="refresh" content="${delay};url=${rel}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${escape(String(absoluteLocation))}">
<body>
	<a href="${rel}">Redirecting ${from ? `from <code>${escape(from)}</code> ` : ""}to <code>${rel}</code></a>
</body>`;
}
// node_modules/astro/dist/core/routing/trailing-slash-handler.js
function handleTrailingSlash(state) {
	const url = new URL(state.request.url);
	const redirect = redirectTrailingSlash(state.manifest.trailingSlash, url.pathname);
	if (redirect === url.pathname) return;
	const addCookieHeader = state.renderOptions.addCookieHeader;
	const status = state.request.method === "GET" ? 301 : 308;
	const location = redirect + url.search;
	const response = new Response(redirectTemplate({
		status,
		relativeLocation: location,
		absoluteLocation: location,
		from: state.request.url
	}), {
		status,
		headers: { location }
	});
	prepareResponse(response, { addCookieHeader });
	return response;
}
function redirectTrailingSlash(trailingSlash, pathname) {
	if (pathname === "/" || isInternalPath(pathname)) return pathname;
	const path = collapseDuplicateTrailingSlashes(pathname, trailingSlash !== "never");
	if (path !== pathname) return path;
	if (trailingSlash === "ignore") return pathname;
	if (trailingSlash === "always" && !hasFileExtension(pathname)) return appendForwardSlash(pathname);
	if (trailingSlash === "never") return removeTrailingForwardSlash(pathname);
	return pathname;
}
// node_modules/astro/dist/core/cache/provider.js
var cacheProviderMemo = createAsyncManifestMemo(async (manifest) => {
	if (manifest.cacheProvider) {
		const factory = (await manifest.cacheProvider())?.default || null;
		return factory ? factory(manifest.cacheConfig?.options) : null;
	}
	return null;
});
function getCacheProvider(manifest) {
	return cacheProviderMemo.get(manifest);
}
// node_modules/astro/dist/core/cache/runtime/utils.js
function defaultSetHeaders(options) {
	const headers = new Headers();
	const directives = [];
	if (options.maxAge !== void 0) directives.push(`max-age=${options.maxAge}`);
	if (options.swr !== void 0) directives.push(`stale-while-revalidate=${options.swr}`);
	if (directives.length > 0) headers.set("CDN-Cache-Control", directives.join(", "));
	if (options.tags && options.tags.length > 0) headers.set("Cache-Tag", options.tags.join(", "));
	if (options.lastModified) headers.set("Last-Modified", options.lastModified.toUTCString());
	if (options.etag) headers.set("ETag", options.etag);
	return headers;
}
function isLiveDataEntry(value) {
	return value != null && typeof value === "object" && "id" in value && "data" in value && "cacheHint" in value;
}
// node_modules/astro/dist/core/cache/runtime/cache.js
var APPLY_HEADERS = /* @__PURE__ */ Symbol.for("astro:cache:apply");
var IS_ACTIVE = /* @__PURE__ */ Symbol.for("astro:cache:active");
var AstroCache = class {
	#options = {};
	#tags = /* @__PURE__ */ new Set();
	#disabled = false;
	#provider;
	enabled = true;
	constructor(provider) {
		this.#provider = provider;
	}
	set(input) {
		if (input === false) {
			this.#disabled = true;
			this.#tags.clear();
			this.#options = {};
			return;
		}
		this.#disabled = false;
		let options;
		if (isLiveDataEntry(input)) {
			if (!input.cacheHint) return;
			options = input.cacheHint;
		} else options = input;
		if ("maxAge" in options && options.maxAge !== void 0) this.#options.maxAge = options.maxAge;
		if ("swr" in options && options.swr !== void 0) this.#options.swr = options.swr;
		if ("etag" in options && options.etag !== void 0) this.#options.etag = options.etag;
		if (options.lastModified !== void 0) {
			if (!this.#options.lastModified || options.lastModified > this.#options.lastModified) this.#options.lastModified = options.lastModified;
		}
		if (options.tags) for (const tag of options.tags) this.#tags.add(tag);
	}
	get tags() {
		return [...this.#tags];
	}
	/**
	* Get the current cache options (read-only snapshot).
	* Includes all accumulated options: maxAge, swr, tags, etag, lastModified.
	*/
	get options() {
		return {
			...this.#options,
			tags: this.tags
		};
	}
	async invalidate(input) {
		if (!this.#provider) throw new AstroError(CacheNotEnabled);
		let options;
		if (isLiveDataEntry(input)) options = { tags: input.cacheHint?.tags ?? [] };
		else options = input;
		return this.#provider.invalidate(options);
	}
	/** @internal */
	[APPLY_HEADERS](response, request) {
		if (this.#disabled) return;
		const finalOptions = {
			...this.#options,
			tags: this.tags
		};
		if (finalOptions.maxAge === void 0 && !finalOptions.tags?.length) return;
		const headers = this.#provider?.setHeaders?.(finalOptions, request) ?? defaultSetHeaders(finalOptions);
		for (const [key, value] of headers) response.headers.set(key, value);
		if (!response.headers.has("Cache-Control") && !response.headers.has("Expires") && (response.headers.has("Last-Modified") || response.headers.has("ETag"))) response.headers.set("Cache-Control", "no-cache");
	}
	/** @internal */
	get [IS_ACTIVE]() {
		return !this.#disabled && (this.#options.maxAge !== void 0 || this.#tags.size > 0);
	}
};
function applyCacheHeaders(cache, response, request) {
	if (APPLY_HEADERS in cache) cache[APPLY_HEADERS](response, request);
}
// node_modules/astro/dist/core/routing/parts.js
var ROUTE_DYNAMIC_SPLIT = /\[(.+?\(.+?\)|.+?)\]/;
var ROUTE_SPREAD = /^\.{3}.+$/;
function getParts(part, file) {
	const result = [];
	part.split(ROUTE_DYNAMIC_SPLIT).map((str, i) => {
		if (!str) return;
		const dynamic = i % 2 === 1;
		const [, content] = dynamic ? /([^(]+)$/.exec(str) || [null, null] : [null, str];
		if (!content || dynamic && !/^(?:\.\.\.)?[\w$]+$/.test(content)) throw new Error(`Invalid route ${file} \u2014 parameter name must match /^[a-zA-Z0-9_$]+$/`);
		result.push({
			content,
			dynamic,
			spread: dynamic && ROUTE_SPREAD.test(content)
		});
	});
	return result;
}
// node_modules/astro/dist/core/cache/runtime/route-matching.js
function compileCacheRoutes(routes, base, trailingSlash) {
	const compiled = Object.entries(routes).map(([path, options]) => {
		const segments = removeLeadingForwardSlash(path).split("/").filter(Boolean).map((s) => getParts(s, path));
		return {
			pattern: getPattern(segments, base, trailingSlash),
			options,
			segments,
			route: path
		};
	});
	compiled.sort((a, b) => routeComparator({
		segments: a.segments,
		route: a.route,
		type: "page"
	}, {
		segments: b.segments,
		route: b.route,
		type: "page"
	}));
	return compiled;
}
function matchCacheRoute(pathname, compiledRoutes) {
	for (const route of compiledRoutes) if (route.pattern.test(pathname)) return route.options;
	return null;
}
// node_modules/astro/dist/core/cache/handler.js
var CACHE_KEY = "cache";
function provideCache(state) {
	const manifest = state.manifest;
	if (!manifest.cacheConfig) {
		state.provide(CACHE_KEY, { create: () => new DisabledAstroCache(state.logger) });
		return;
	}
	if (getEnvironment(manifest).runtimeMode === "development") {
		state.provide(CACHE_KEY, { create: () => new NoopAstroCache() });
		return;
	}
	return provideCacheAsync(state, manifest);
}
async function provideCacheAsync(state, manifest) {
	const cacheProvider = await getCacheProvider(manifest);
	state.provide(CACHE_KEY, { create() {
		const cache = new AstroCache(cacheProvider);
		if (manifest.cacheConfig?.routes) {
			const matched = matchCacheRoute(state.pathname, getCompiledCacheRoutes(manifest));
			if (matched) cache.set(matched);
		}
		return cache;
	} });
}
async function handleCache(state, next) {
	markFeatureUsed(state.manifest, FetchFeatures.cache);
	if (!state.manifest.cacheProvider) return next();
	const cache = state.resolve(CACHE_KEY);
	const cacheProvider = await getCacheProvider(state.manifest);
	if (cacheProvider?.onRequest) {
		const response2 = await cacheProvider.onRequest({
			request: state.request,
			url: new URL(state.request.url),
			waitUntil: state.renderOptions.waitUntil,
			logger: {
				info(msg) {
					state.logger.info("cache", msg);
				},
				warn(msg) {
					state.logger.warn("cache", msg);
				},
				error(msg) {
					state.logger.error("cache", msg);
				}
			}
		}, async () => {
			const res = await next();
			applyCacheHeaders(cache, res, state.request);
			return res;
		});
		response2.headers.delete("CDN-Cache-Control");
		response2.headers.delete("Cache-Tag");
		return response2;
	}
	const response = await next();
	applyCacheHeaders(cache, response, state.request);
	return response;
}
var compiledCacheRoutesMemo = createManifestMemo((manifest) => manifest.cacheConfig?.routes ? compileCacheRoutes(manifest.cacheConfig.routes, manifest.base, manifest.trailingSlash) : []);
function getCompiledCacheRoutes(manifest) {
	return compiledCacheRoutesMemo.get(manifest);
}
// node_modules/astro/dist/core/redirects/render.js
function isExternalURL(url) {
	return url.startsWith("http://") || url.startsWith("https://") || url.startsWith("//");
}
function redirectIsExternal(redirect) {
	if (typeof redirect === "string") return isExternalURL(redirect);
	else return isExternalURL(redirect.destination);
}
function computeRedirectStatus(method, redirect, redirectRoute) {
	return redirectRoute && typeof redirect === "object" ? redirect.status : method === "GET" ? 301 : 308;
}
function resolveRedirectTarget(params, redirect, redirectRoute, trailingSlash) {
	if (typeof redirectRoute !== "undefined") return getRouteGenerator(redirectRoute.segments, trailingSlash)(params) || redirectRoute?.pathname || "/";
	else if (typeof redirect === "string") {
		if (redirectIsExternal(redirect)) return redirect;
		else {
			let target = redirect;
			for (const param of Object.keys(params)) {
				const paramValue = params[param];
				target = target.replace(`[${param}]`, () => paramValue).replace(`[...${param}]`, () => paramValue);
			}
			return target;
		}
	} else if (typeof redirect === "undefined") return "/";
	return redirect.destination;
}
async function renderRedirect(state) {
	markFeatureUsed(state.manifest, FetchFeatures.redirects);
	const { redirect, redirectRoute } = state.routeData;
	const status = computeRedirectStatus(state.request.method, redirect, redirectRoute);
	const headers = { location: encodeURI(resolveRedirectTarget(state.params, redirect, redirectRoute, state.manifest.trailingSlash)) };
	if (redirect && redirectIsExternal(redirect)) {
		if (typeof redirect === "string") return Response.redirect(redirect, status);
		else return Response.redirect(redirect.destination, status);
	}
	return new Response(null, {
		status,
		headers
	});
}
// node_modules/astro/dist/core/routing/handler.js
function logRequestFromState(state, payload) {
	if (state.logRequest) state.logRequest(payload);
	else getEnvironment(state.manifest).logRequest(state.manifest, payload);
}
function actionsAndPages(state, ctx) {
	if (!state.skipMiddleware) {
		const actionResult = handleAction(ctx, state);
		if (actionResult) return actionResult.then((response) => response ?? handlePages(state, ctx));
	}
	return handlePages(state, ctx);
}
async function handleRequest(state) {
	await getResolvedLogger(state.manifest);
	markFeatureUsed(state.manifest, ALL_FETCH_FEATURES);
	if (state.invalidEncoding) return new Response(null, {
		status: 400,
		statusText: "Bad Request"
	});
	const trailingSlashRedirect = handleTrailingSlash(state);
	if (trailingSlashRedirect) return trailingSlashRedirect;
	if (!state.routeData) return renderErrorFromState(state, state.request, {
		...state.renderOptions,
		status: 404,
		pathname: state.pathname
	});
	return render(state);
}
async function render(state) {
	const routeData = state.routeData;
	const pathname = state.pathname;
	const request = state.request;
	const { addCookieHeader } = state.renderOptions;
	state.status = getDefaultStatusCode(state.manifest, routeData, pathname);
	let response;
	let finalizeError;
	try {
		const sessionP = state.manifest.sessionConfig ? provideSession(state) : void 0;
		const cacheP = provideCache(state);
		if (sessionP || cacheP) await Promise.all([sessionP, cacheP]);
		markFeatureUsed(state.manifest, FetchFeatures.sessions);
		if (routeData.type === "redirect") {
			const redirectResponse = await renderRedirect(state);
			logRequestFromState(state, {
				pathname,
				method: request.method,
				statusCode: redirectResponse.status,
				isRewrite: false,
				timeStart: state.timeStart
			});
			prepareResponse(redirectResponse, { addCookieHeader });
			state.logger.flush();
			return redirectResponse;
		}
		const i18n = getI18n(state.manifest);
		if (!state.manifest.cacheProvider) {
			markFeatureUsed(state.manifest, FetchFeatures.cache);
			response = await handleMiddleware(state, actionsAndPages);
			if (i18n) response = await finalizeI18n(i18n, state, response);
		} else {
			const runPipeline = async () => {
				let res = await handleMiddleware(state, actionsAndPages);
				if (i18n) res = await finalizeI18n(i18n, state, res);
				return res;
			};
			response = await handleCache(state, runPipeline);
		}
		logRequestFromState(state, {
			pathname,
			method: request.method,
			statusCode: response.status,
			isRewrite: state.isRewriting,
			timeStart: state.timeStart
		});
	} catch (err) {
		state.logger.error(null, err.stack || err.message || String(err));
		return renderErrorFromState(state, request, {
			...state.renderOptions,
			status: 500,
			error: err,
			pathname: state.pathname
		});
	} finally {
		try {
			const finalize = state.finalizeAll();
			if (finalize) await finalize;
		} catch (err) {
			finalizeError = err;
			state.logger.error(null, err.stack || err.message || String(err));
		}
	}
	if (finalizeError) return renderErrorFromState(state, request, {
		...state.renderOptions,
		status: 500,
		error: finalizeError,
		pathname: state.pathname
	});
	if (REROUTABLE_STATUS_CODES.includes(response.status) && response.body === null && !state.skipErrorReroute) return renderErrorFromState(state, request, {
		...state.renderOptions,
		response,
		status: response.status,
		error: response.status === 500 ? null : void 0,
		pathname: state.pathname
	});
	prepareResponse(response, { addCookieHeader });
	state.logger.flush();
	return response;
}
// node_modules/astro/dist/core/fetch/default-handler.js
var DefaultFetchHandler = class {
	#manifest;
	/**
	* `BaseApp` passes itself so states resolve that app's manifest ahead of
	* the ambient one; generated builds construct the handler with no
	* arguments and use the ambient manifest.
	*/
	constructor(app) {
		this.#manifest = app?.manifest;
	}
	fetch = (request) => {
		const options = getRenderOptions(request);
		return handleRequest(new FetchState(this.#manifest ?? getAmbientManifest(), request, options));
	};
};
// node_modules/astro/dist/core/routing/match-request.js
function safeDecodePathname(manifest, pathname) {
	try {
		return validateAndDecodePathname(pathname);
	} catch (e) {
		new AstroIntegrationLogger(getLogger(manifest).options, manifest.adapterName).debug(e.toString());
		try {
			return decodeURI(pathname);
		} catch {
			return pathname;
		}
	}
}
function matchRequest(manifest, request, allowPrerenderedRoutes = false) {
	const url = new URL(request.url);
	if (manifest.assets.has(url.pathname)) return void 0;
	let pathname = computePathnameFromDomain(request, url, manifest.i18n, manifest.base, manifest.trailingSlash, manifest.allowedDomains, getLogger(manifest));
	if (!pathname) pathname = prependForwardSlash(stripRequestBase(url.pathname, manifest.base));
	pathname = safeDecodePathname(manifest, pathname);
	const routeData = matchRoute(manifest, pathname);
	if (!routeData) return void 0;
	if (allowPrerenderedRoutes) return routeData;
	if (routeData.prerender) {
		if (routeData.params.length > 0) return matchAllRoutes(manifest, pathname).find((r) => !r.prerender);
		return;
	}
	return routeData;
}
// node_modules/astro/dist/core/app/base.js
var BaseApp = class BaseApp {
	manifest;
	#adapterLogger;
	baseWithoutTrailingSlash;
	/**
	* The streaming flag passed to the constructor, surfaced through the
	* protected `resolveStreaming()` hook and fed into the internal
	* `FetchState` facade hooks on the fast path.
	*/
	#streaming;
	/**
	* The handler that turns incoming `Request` objects into `Response`s.
	* Defaults to a `DefaultFetchHandler` pinned to this app and can be
	* overridden via `setFetchHandler` — typically by the bundled
	* entrypoint after importing `virtual:astro:fetchable`.
	*/
	#fetchHandler;
	#errorHandler;
	/**
	* Whether a custom fetch handler (from `src/fetch.ts`) has been set
	* via `setFetchHandler`. When false, the `DefaultFetchHandler` is
	* in use and all features are implicitly active.
	*/
	#hasCustomFetchHandler = false;
	/**
	* Whether the missing-feature check has already run. We only want
	* to warn once — after the first request in dev, or at build end.
	*/
	#featureCheckDone = false;
	get logger() {
		return getLogger(this.manifest);
	}
	/**
	* Route data derived from the manifest, used for route matching. Reads and
	* writes go through the single per-manifest route table, so HMR updates are
	* visible to every consumer at once.
	*/
	get manifestData() {
		return getRouteTable(this.manifest);
	}
	set manifestData(routesList) {
		updateRouteTable(this.manifest, routesList.routes);
	}
	get adapterLogger() {
		const currentOptions = this.logger.options;
		if (!this.#adapterLogger || this.#adapterLogger.options !== currentOptions) this.#adapterLogger = new AstroIntegrationLogger(currentOptions, this.manifest.adapterName);
		return this.#adapterLogger;
	}
	constructor(manifest, streaming = true) {
		this.manifest = manifest;
		this.baseWithoutTrailingSlash = removeTrailingForwardSlash(manifest.base);
		this.#streaming = streaming;
		getRouteTable(manifest);
		getLogger(manifest);
		this.#fetchHandler = new DefaultFetchHandler(this);
		this.#errorHandler = this.createErrorHandler();
	}
	/**
	* Resolves the user-configured logger destination from the manifest and
	* returns the logger. Lazy and only resolves once; safe to call before
	* the first render (adapters use this to log startup messages through
	* the configured destination).
	*/
	getLogger() {
		return getResolvedLogger(this.manifest);
	}
	/**
	* The streaming flag fed into the internal `FetchState` facade hooks on
	* the fast path. Returns the constructor flag by
	* default; `BuildApp` overrides this to return `undefined` so streaming
	* falls through to the environment default (`manifest.serverLike`).
	*/
	resolveStreaming() {
		return this.#streaming;
	}
	/**
	* Override the fetch handler used to dispatch requests. Entrypoints
	* call this with the default export of `virtual:astro:fetchable` to
	* plug in a user-authored handler from `src/fetch.ts`.
	*/
	setFetchHandler(handler) {
		this.#fetchHandler = handler;
		this.#hasCustomFetchHandler = !(handler instanceof DefaultFetchHandler);
	}
	/**
	* Returns the error handler used by this app. The default is a thin
	* bridge over the functional error API — strategy selection (production
	* default / dev / build) is environment-driven inside `renderErrorPage`.
	* External subclasses can override this to customize error rendering.
	*/
	createErrorHandler() {
		return { renderError: (request, options) => renderErrorPage(this.manifest, request, options) };
	}
	/**
	* Resets the cached adapter logger so it picks up a new logger instance.
	* Used by BuildApp when the logger is replaced via setOptions().
	*/
	resetAdapterLogger() {
		this.#adapterLogger = void 0;
	}
	getAllowedDomains() {
		return this.manifest.allowedDomains;
	}
	matchesAllowedDomains(forwardedHost, protocol) {
		return BaseApp.validateForwardedHost(forwardedHost, this.manifest.allowedDomains, protocol);
	}
	static validateForwardedHost(forwardedHost, allowedDomains, protocol) {
		if (!allowedDomains || allowedDomains.length === 0) return false;
		try {
			const testUrl = new URL(`${protocol || "https"}://${forwardedHost}`);
			return allowedDomains.some((pattern) => {
				return matchPattern(testUrl, pattern);
			});
		} catch {
			return false;
		}
	}
	set setManifestData(newManifestData) {
		updateRouteTable(this.manifest, newManifestData.routes);
	}
	removeBase(pathname) {
		return stripRequestBase(pathname, this.manifest.base);
	}
	/**
	* Fully decodes a pathname, falling back to a single decode and then the raw pathname
	* when validation fails. Adapter matching runs before `render()`, so it must not throw
	* for request input that render-time validation handles.
	*/
	safeDecodePathname(pathname) {
		try {
			return validateAndDecodePathname(pathname);
		} catch (e) {
			this.adapterLogger.debug(e.toString());
			try {
				return decodeURI(pathname);
			} catch {
				return pathname;
			}
		}
	}
	/**
	* Extracts the base-stripped, decoded pathname from a request.
	* Used by adapters to compute the pathname for dev-mode route matching.
	*/
	getPathnameFromRequest(request) {
		const url = new URL(request.url);
		const pathname = prependForwardSlash(this.removeBase(url.pathname));
		return this.safeDecodePathname(pathname);
	}
	/**
	* Given a `Request`, it returns the `RouteData` that matches its `pathname`. By default, prerendered
	* routes aren't returned, even if they are matched.
	*
	* When `allowPrerenderedRoutes` is `true`, the function returns matched prerendered routes too.
	* @param request
	* @param allowPrerenderedRoutes
	*/
	match(request, allowPrerenderedRoutes = false) {
		return matchRequest(this.manifest, request, allowPrerenderedRoutes);
	}
	/**
	* A matching route function to use in the development server.
	* Contrary to the `.match` function, this function resolves props and params, returning the correct
	* route based on the priority, segments. It also returns the correct, resolved pathname.
	* @param pathname
	*/
	devMatch(pathname) {}
	computePathnameFromDomain(request) {
		return computePathnameFromDomain(request, new URL(request.url), this.manifest.i18n, this.manifest.base, this.manifest.trailingSlash, this.manifest.allowedDomains, this.logger);
	}
	async render(request, { addCookieHeader = false, clientAddress = Reflect.get(request, clientAddressSymbol), locals, prerenderedErrorPageFetch = fetch, routeData, waitUntil } = {}) {
		await getResolvedLogger(this.manifest);
		if (routeData) {
			this.logger.debug("router", "The adapter " + this.manifest.adapterName + " provided a custom RouteData for ", request.url);
			this.logger.debug("router", "RouteData");
			this.logger.debug("router", routeData);
		}
		if (locals) {
			if (typeof locals !== "object") {
				const error = new AstroError(LocalsNotAnObject);
				this.logger.error(null, error.stack);
				return this.renderError(request, {
					addCookieHeader,
					clientAddress,
					prerenderedErrorPageFetch,
					locals: void 0,
					routeData,
					waitUntil,
					status: 500,
					error
				});
			}
		}
		if (!routeData) {
			const domainPathname = this.computePathnameFromDomain(request);
			if (domainPathname) routeData = matchRoute(this.manifest, this.safeDecodePathname(domainPathname));
		}
		const resolvedOptions = {
			addCookieHeader,
			clientAddress,
			prerenderedErrorPageFetch,
			locals,
			routeData,
			waitUntil
		};
		let response;
		if (this.#fetchHandler instanceof DefaultFetchHandler) response = await handleRequest(new FetchState(this.manifest, request, resolvedOptions, {
			streaming: this.resolveStreaming(),
			renderError: (req, opts) => this.renderError(req, opts),
			logRequest: (payload) => this.logThisRequest(payload)
		}));
		else {
			setRenderOptions(request, resolvedOptions);
			response = await this.#fetchHandler.fetch(request);
		}
		this.#warnMissingFeatures();
		if (response.headers.get("X-Astro-Error")) {
			response.headers.delete(ASTRO_ERROR_HEADER);
			return this.renderError(request, {
				addCookieHeader,
				clientAddress,
				prerenderedErrorPageFetch,
				locals,
				routeData,
				waitUntil,
				response,
				status: response.status,
				error: response.status === 500 ? null : void 0
			});
		}
		return response;
	}
	setCookieHeaders(response) {
		return getSetCookiesFromResponse(response);
	}
	/**
	* Reads all the cookies written by `Astro.cookie.set()` onto the passed response.
	* For example,
	* ```ts
	* for (const cookie_ of App.getSetCookieFromResponse(response)) {
	*     const cookie: string = cookie_
	* }
	* ```
	* @param response The response to read cookies from.
	* @returns An iterator that yields key-value pairs as equal-sign-separated strings.
	*/
	static getSetCookieFromResponse = getSetCookiesFromResponse;
	/**
	* If it is a known error code, try sending the according page (e.g. 404.astro / 500.astro).
	* This also handles pre-rendered /404 or /500 routes.
	*
	* Delegates to the app's configured `ErrorHandler`. To customize behavior
	* for a specific environment, override `createErrorHandler()` rather than
	* this method.
	*/
	async renderError(request, options) {
		return this.#errorHandler.renderError(request, options);
	}
	/**
	* One-shot check: after the first request with a custom `src/fetch.ts`,
	* compare `usedFeatures` against the manifest and warn about any
	* configured features the user's pipeline doesn't call.
	*/
	#warnMissingFeatures() {
		if (this.#featureCheckDone || !this.#hasCustomFetchHandler) return;
		this.#featureCheckDone = true;
		const manifest = this.manifest;
		const missing = [];
		const used = getUsedFeatures(this.manifest);
		if (manifest.routes.some((r) => r.routeData.type === "redirect") && !(used & FetchFeatures.redirects)) missing.push("redirects");
		if (manifest.sessionConfig && !(used & FetchFeatures.sessions)) missing.push("sessions");
		if (manifest.actions && !(used & FetchFeatures.actions)) missing.push("actions");
		if (manifest.middleware && !(used & FetchFeatures.middleware)) missing.push("middleware");
		if (manifest.i18n && manifest.i18n.strategy !== "manual" && !(used & FetchFeatures.i18n)) missing.push("i18n");
		if (manifest.cacheConfig && !(used & FetchFeatures.cache)) missing.push("cache");
		for (const feature of missing) this.logger.warn("router", `Your project uses ${feature}, but your custom src/fetch.ts does not call the ${feature}() handler. This feature will not work unless your fetch handler calls it.`);
	}
	getDefaultStatusCode(routeData, pathname) {
		return getDefaultStatusCode(this.manifest, routeData, pathname);
	}
	getManifest() {
		return this.manifest;
	}
	logThisRequest({ pathname, method, statusCode, isRewrite, timeStart }) {
		const timeEnd = performance.now();
		this.logRequest({
			pathname,
			method,
			statusCode,
			isRewrite,
			reqTime: timeEnd - timeStart
		});
	}
};
// node_modules/astro/dist/core/build/app.js
var BuildApp = class extends BaseApp {
	#buildEnv;
	constructor(manifest, buildEnv) {
		super(manifest);
		this.#buildEnv = buildEnv;
	}
	isDev() {
		return true;
	}
	/**
	* Streaming falls through to the environment default
	* (`manifest.serverLike` for the build environment) — we can skip
	* streaming in SSG for performance, as writing strings is faster.
	*/
	resolveStreaming() {}
	setInternals(internals) {
		this.#buildEnv.setInternals(internals);
	}
	setOptions(options) {
		this.#buildEnv.setOptions(options);
		this.logger.setDestination(options.logger.options.destination);
		this.resetAdapterLogger();
	}
	getOptions() {
		return this.#buildEnv.getOptions();
	}
	getSettings() {
		return this.#buildEnv.getSettings();
	}
	/**
	* Route cache and component loader for `StaticPaths`. Defined on the app
	* (rather than reached through the functional core at the call site) so
	* they execute inside the prerender bundle's module graph: the default
	* prerenderer constructs `StaticPaths` from a different bundle, whose
	* copies of the core modules hold separate per-manifest state.
	*/
	get routeCache() {
		return getRouteCache(this.manifest);
	}
	getComponentByRoute(routeData) {
		return getEnvironment(this.manifest).getComponentByRoute(this.manifest, routeData);
	}
	logRequest(_options) {}
};
// node_modules/astro/dist/entrypoints/prerender.js
var buildEnv = createBuildEnvironment();
setEnvironment(manifest, buildEnv.env);
var app = new BuildApp(manifest, buildEnv);
export { app, manifest };
