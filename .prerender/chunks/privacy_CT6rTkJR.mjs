import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, S as analyticsConfig, T as createComponent, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { t as isPrivacyPublished } from "./privacy_Cva92IsR.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/privacy.astro
var privacy_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Privacy,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Privacy = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Privacy;
	const base = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).BASE_URL;
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const published = isPrivacyPublished(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}));
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: `${origin}${base}`
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Privacy",
			item: `${origin}${base}privacy/`
		}]
	};
	const analytics = Boolean(analyticsConfig(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	})).id || Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_GTM_ID);
	const maps = Boolean(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_GOOGLE_MAPS_KEY);
	const liveReviews = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_REVIEWS_LIVE === "1";
	const turnstile = Boolean(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_TURNSTILE_SITE_KEY);
	const email = "shane@smeredithplumbing.com";
	const phone = "781-820-4592";
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Privacy | S. Meredith Plumbing & Heating",
		"description": "What the S. Meredith Plumbing & Heating website collects when you send a service request or browse, where it goes, and your choices. Plain language.",
		"noindex": !published,
		"pageType": "privacy",
		"data-astro-cid-u6ohjolg": true
	}, {
		"default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" class="privacy" data-astro-cid-u6ohjolg>${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Privacy",
			"picture": "none",
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Privacy" }],
			"data-astro-cid-u6ohjolg": true
		})}<div class="text" data-astro-cid-u6ohjolg><p class="updated" data-astro-cid-u6ohjolg>Last updated October 24, 2026. This page covers this website, not phone calls or texts.</p><h2 data-astro-cid-u6ohjolg>When you send a service request</h2><p data-astro-cid-u6ohjolg>The request form asks for your name, phone number, town or address, and a description of the problem. Your email address, a photo, and how you heard about us are optional. When you press send, the details are emailed to Shane so he can answer your request. A photo is only attached to that email; it is not published or stored on the website.</p><p data-astro-cid-u6ohjolg>If you would rather not use the form, you can call or text <a${addAttribute(`tel:+17818204592`, "href")} data-astro-cid-u6ohjolg>${phone}</a> or email <a${addAttribute(`mailto:${email}`, "href")} data-astro-cid-u6ohjolg>${email}</a>.</p><h2 data-astro-cid-u6ohjolg>How we learn which listing you used</h2><p data-astro-cid-u6ohjolg>When you arrive, the site notes which page you landed on, the website you came from (the site name and page only, never your search words), and any campaign tag in the link, such as the tag on Shane's Google Business Profile link. This is kept in your browser's session storage and is cleared when you close the tab. It is added to your request only if you send one, so Shane knows which listing worked. Your answer to "How did you hear about us?" is stored with the request.</p><h2 data-astro-cid-u6ohjolg>Cookies, storage and visit counts</h2><ul data-astro-cid-u6ohjolg><li data-astro-cid-u6ohjolg>${analytics ? "Apart from the Google Analytics cookies described below, this website sets no cookies of its own." : "This website sets no cookies of its own."}</li><li data-astro-cid-u6ohjolg>After you send a request, your browser remembers a random confirmation code on your device so that reloading the thank-you page is not counted twice. The code contains no personal information.</li><li data-astro-cid-u6ohjolg>Page visits are counted with Cloudflare Web Analytics, which does not use cookies or follow you from site to site. Cloudflare also hosts this website and protects it from abuse, which involves handling IP addresses.</li><li data-astro-cid-u6ohjolg>To slow down abuse, the form's server briefly remembers how many requests came from an IP address in a short window. It is not kept as a record of visitors.</li></ul>${analytics && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<h2 data-astro-cid-u6ohjolg>Google Analytics</h2><p data-astro-cid-u6ohjolg>This site uses Google Analytics to count visits and actions such as phone taps and completed requests. Google Analytics uses cookies. You can opt out with the Google Analytics opt-out browser add-on or your browser's cookie settings. Names, phone numbers, email addresses, addresses and message text are never sent to analytics.</p>` })}`}${maps && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<h2 data-astro-cid-u6ohjolg>Interactive map</h2><p data-astro-cid-u6ohjolg>The service-area map is a simple picture drawn by this site. If you press "Show interactive map", your browser loads Google Maps, and Google receives your IP address and the usual browser details under Google's own privacy policy. Nothing from Google Maps loads unless you press that button.</p>` })}`}${liveReviews && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<h2 data-astro-cid-u6ohjolg>Google reviews</h2><p data-astro-cid-u6ohjolg>Reviews shown on the home page are retrieved from Shane's Google Business Profile by this website's server and shown as posted, with the reviewer's name as it appears on Google. Your browser does not contact Google to display them.</p>` })}`}${turnstile && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<h2 data-astro-cid-u6ohjolg>Spam check</h2><p data-astro-cid-u6ohjolg>The request form uses Cloudflare Turnstile to tell people from automated programs. It runs in your browser and may share limited browser details with Cloudflare.</p>` })}`}<h2 data-astro-cid-u6ohjolg>Who receives information</h2><p data-astro-cid-u6ohjolg>Shane receives your request. Our email delivery services (Cloudflare, with a backup provider) carry it to his inbox. We do not publish requests or photos.</p><h2 data-astro-cid-u6ohjolg>Your choices</h2><p data-astro-cid-u6ohjolg>You can contact Shane at <a${addAttribute(`mailto:${email}`, "href")} data-astro-cid-u6ohjolg>${email}</a> or <a${addAttribute(`tel:+17818204592`, "href")} data-astro-cid-u6ohjolg>${phone}</a> to ask what he holds about a request or to have it removed. You can also clear your browser's site data at any time.</p><p class="back" data-astro-cid-u6ohjolg><a${addAttribute(base, "href")} data-astro-cid-u6ohjolg>← Back to home</a></p></div></main>`,
		"head": ($$result2) => renderTemplate`${published && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>`}`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/privacy.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/privacy.astro";
var $$url = "/sm-look-d8b66ef9/privacy/";
// \0virtual:astro:page:src/pages/privacy@_@astro
var page = () => privacy_exports;
export { page };
