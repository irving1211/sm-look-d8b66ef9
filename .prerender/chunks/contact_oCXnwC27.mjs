import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { C as jsonLd, T as createComponent, t as $$Base, w as createAstro } from "./Base_-LQXTT30.mjs";
import { a as service_options_default, r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { t as isPrivacyPublished } from "./privacy_Cva92IsR.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/heard-about.json
var heard_about_default = [
	{
		"id": "google-search",
		"label": "Google Search"
	},
	{
		"id": "google-maps",
		"label": "Google Maps"
	},
	{
		"id": "ai-assistant",
		"label": "ChatGPT or another AI assistant"
	},
	{
		"id": "referral",
		"label": "Referral"
	},
	{
		"id": "facebook",
		"label": "Facebook"
	},
	{
		"id": "instagram",
		"label": "Instagram"
	},
	{
		"id": "contractor-or-property-manager",
		"label": "Contractor or property manager"
	},
	{
		"id": "previous-customer",
		"label": "Previous customer"
	},
	{
		"id": "not-sure",
		"label": "Not sure"
	},
	{
		"id": "other",
		"label": "Other"
	}
];
var request_questions_default = {
	_comment: "Single source of truth for the optional, service-specific questions on the request form and for the server's validation of them. Every question is a single radio group and always offers a Don't know / Not sure choice. Option ids are stable: they travel in the form post and appear in the notification email as their labels. The question wording is a proposal for Shane to approve; changing a label here changes it everywhere. An 'issue' question describes the problem; when one is answered with a real choice (not 'other' and not a don't-know / not-sure answer), the written description becomes optional (issueSatisfiesDescription). Set that flag to false to make the description required again.",
	issueSatisfiesDescription: true,
	timing: [
		{
			"id": "now",
			"label": "Right now"
		},
		{
			"id": "soon",
			"label": "In a few days"
		},
		{
			"id": "planning",
			"label": "Planning ahead"
		}
	],
	services: {
		"emergency-plumbing": {
			"announce": "Questions about an emergency are shown below.",
			"placeholder": "e.g. the pipe is spraying, or the heat went out overnight",
			"questions": [{
				"id": "em_issue",
				"label": "What is happening?",
				"issue": true,
				"options": [
					{
						"id": "no-heat",
						"label": "No heat"
					},
					{
						"id": "no-hot-water",
						"label": "No hot water"
					},
					{
						"id": "burst-or-frozen-pipe",
						"label": "Burst or frozen pipe"
					},
					{
						"id": "other",
						"label": "Something else"
					}
				]
			}]
		},
		"water-heater-replacement": {
			"announce": "Questions about a water heater are shown below.",
			"placeholder": "e.g. the tank is leaking at the bottom, or I want a quote to replace an old heater",
			"questions": [{
				"id": "wh_fuel",
				"label": "What does it run on?",
				"options": [
					{
						"id": "gas",
						"label": "Gas"
					},
					{
						"id": "electric",
						"label": "Electric"
					},
					{
						"id": "oil",
						"label": "Oil"
					},
					{
						"id": "unknown",
						"label": "Don't know"
					}
				]
			}, {
				"id": "wh_issue",
				"label": "What is going on?",
				"issue": true,
				"options": [
					{
						"id": "no-hot-water",
						"label": "No hot water"
					},
					{
						"id": "leaking",
						"label": "Leaking"
					},
					{
						"id": "not-hot-enough-or-noisy",
						"label": "Not hot enough, or noisy"
					},
					{
						"id": "replace-before-it-fails",
						"label": "Replacing it before it fails"
					},
					{
						"id": "other",
						"label": "Something else"
					}
				]
			}]
		},
		"boiler-service": {
			"announce": "Questions about a boiler are shown below.",
			"placeholder": "e.g. the boiler keeps shutting off, or I want a quote to replace it",
			"questions": [{
				"id": "bl_issue",
				"label": "What do you need?",
				"issue": true,
				"options": [
					{
						"id": "no-heat",
						"label": "No heat"
					},
					{
						"id": "leaking",
						"label": "Leaking"
					},
					{
						"id": "noise-or-pressure",
						"label": "Noise or pressure problem"
					},
					{
						"id": "yearly-service",
						"label": "Yearly service"
					},
					{
						"id": "replacement-quote",
						"label": "Replacement quote"
					},
					{
						"id": "other",
						"label": "Something else"
					}
				]
			}]
		},
		"kitchen-bath-remodels": {
			"announce": "Questions about a remodel are shown below.",
			"placeholder": "e.g. a bathroom gut renovation, new vanity and shower valve",
			"questions": [{
				"id": "rm_room",
				"label": "Which room?",
				"options": [
					{
						"id": "kitchen",
						"label": "Kitchen"
					},
					{
						"id": "bathroom",
						"label": "Bathroom"
					},
					{
						"id": "both",
						"label": "Both"
					},
					{
						"id": "other",
						"label": "Something else"
					}
				],
				"issue": true
			}]
		},
		"new-construction-plumbing": {
			"announce": "Questions about a new construction project are shown below.",
			"placeholder": "e.g. a two-story addition, framing starts next month",
			"questions": [{
				"id": "nc_type",
				"label": "What kind of project?",
				"options": [
					{
						"id": "new-house",
						"label": "New house"
					},
					{
						"id": "addition",
						"label": "Addition"
					},
					{
						"id": "other",
						"label": "Something else"
					},
					{
						"id": "unknown",
						"label": "Not sure"
					}
				],
				"issue": true
			}]
		},
		"gas-installation": {
			"announce": "A question about gas work is shown below.",
			"placeholder": "e.g. a gas line for a new stove",
			"questions": [{
				"id": "gas_use",
				"label": "What is it for?",
				"options": [
					{
						"id": "stove-or-oven",
						"label": "Stove or oven"
					},
					{
						"id": "dryer",
						"label": "Dryer"
					},
					{
						"id": "heater-or-boiler",
						"label": "Water heater or boiler"
					},
					{
						"id": "grill-or-outdoor",
						"label": "Grill or outdoor use"
					},
					{
						"id": "other",
						"label": "Something else"
					},
					{
						"id": "unknown",
						"label": "Don't know"
					}
				]
			}]
		},
		"general-plumbing": {
			"announce": "A question about the problem is shown below.",
			"placeholder": "e.g. the kitchen faucet drips, or a drain keeps backing up",
			"questions": [{
				"id": "gp_issue",
				"label": "What is the problem?",
				"issue": true,
				"options": [
					{
						"id": "leak-or-drip",
						"label": "Leak or drip"
					},
					{
						"id": "clog-or-slow-drain",
						"label": "Clog or slow drain"
					},
					{
						"id": "toilet-sink-or-faucet",
						"label": "Toilet, sink or faucet"
					},
					{
						"id": "low-water-pressure",
						"label": "Low water pressure"
					},
					{
						"id": "other",
						"label": "Something else"
					}
				]
			}]
		},
		"commercial-plumbing": {
			"announce": "Questions about a business or building are shown below.",
			"placeholder": "e.g. new grease trap for a restaurant in Revere, or water heaters for a 6-unit building",
			"questions": [{
				"id": "cm_type",
				"label": "What kind of property?",
				"options": [
					{
						"id": "restaurant",
						"label": "Restaurant or food business"
					},
					{
						"id": "laundromat",
						"label": "Laundromat"
					},
					{
						"id": "apartment-building",
						"label": "Apartment or multi-family building"
					},
					{
						"id": "construction",
						"label": "Construction or remodel (I am the contractor)"
					},
					{
						"id": "office-or-store",
						"label": "Office, store or other business"
					},
					{
						"id": "other",
						"label": "Something else"
					},
					{
						"id": "unknown",
						"label": "Not sure"
					}
				]
			}, {
				"id": "cm_issue",
				"label": "What do you need?",
				"issue": true,
				"options": [
					{
						"id": "build-out",
						"label": "Build-out, remodel or new equipment"
					},
					{
						"id": "replacement-quote",
						"label": "Replacement quote (water heater, boiler, grease trap)"
					},
					{
						"id": "repair",
						"label": "Repair"
					},
					{
						"id": "ongoing-service",
						"label": "Ongoing service for one or more buildings"
					},
					{
						"id": "unknown",
						"label": "Not sure"
					}
				]
			}]
		}
	},
	defaultPlaceholder: "e.g. what is happening, where it is, and anything Shane should know before he calls"
};
// src/lib/request-questions.js
var ISSUE_SATISFIES_DESCRIPTION = request_questions_default.issueSatisfiesDescription === true;
var TIMING = request_questions_default.timing;
var DEFAULT_PLACEHOLDER = request_questions_default.defaultPlaceholder;
var SERVICES = new Map(Object.entries(request_questions_default.services));
var NON_ANSWERS = /* @__PURE__ */ new Set(["other", "unknown"]);
var questionsFor = (serviceId) => SERVICES.get(serviceId)?.questions ?? [];
var placeholderFor = (serviceId) => SERVICES.get(serviceId)?.placeholder ?? request_questions_default.defaultPlaceholder;
var announceFor = (serviceId) => SERVICES.get(serviceId)?.announce ?? "";
var fieldName = (questionId) => `q_${questionId}`;
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://irving1211.github.io");
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Contact;
	const base = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).BASE_URL;
	const phone = "781-820-4592";
	const phoneTel = "+17818204592";
	const publicEmail = "shane@smeredithplumbing.com";
	const publicEmailHref = `mailto:${publicEmail}`;
	const smsHref = `sms:${phoneTel}?body=${encodeURIComponent("Hi Shane — ")}`;
	const origin = (Astro2.site?.toString() || "https://smeredithplumbing.com").replace(/\/$/, "");
	const townNames = Object.fromEntries(TOWNS.map((t) => [t.slug, t.name]));
	const turnstileSiteKey = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}).PUBLIC_TURNSTILE_SITE_KEY || "";
	const privacyPublished = isPrivacyPublished(Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/sm-look-d8b66ef9/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://irving1211.github.io",
		"SSR": true
	}, {
		OS: "Windows_NT",
		PUBLIC: "C:\\Users\\Public",
		_: "/c/Users/Irving/AppData/Local/Programs/node-v24.21.0-win-x64/node.exe"
	}));
	const tileOrder = [
		"water-heater-replacement",
		"boiler-service",
		"kitchen-bath-remodels",
		"new-construction-plumbing",
		"commercial-plumbing",
		"gas-installation",
		"general-plumbing",
		"not-sure",
		"other"
	];
	const byId = (id) => service_options_default.find((o) => o.id === id);
	const emergency = byId("emergency-plumbing");
	const tiles = tileOrder.map((id) => byId(id));
	const tileText = (o) => o.id === "other" ? o.label : o.short;
	const questionServices = Object.keys(request_questions_default.services);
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
			name: "Request service",
			item: `${origin}${base}contact/`
		}]
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Request Plumbing Service in Saugus, MA | S. Meredith",
		"description": "Request plumbing or heating service from Shane Meredith in Saugus, MA. Choose the service and your town, or call 781-820-4592 for 24/7 emergency service.",
		"pageType": "contact",
		"closing": "Rather talk? Call Shane.",
		"bar": false,
		"net": false,
		"data-astro-cid-6bfsojfh": true
	}, {
		"default": async ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" class="request" data-astro-cid-6bfsojfh>${renderComponent($$result2, "Cover", $$Cover, {
			"h1": "Request service",
			"picture": "wide",
			"body": "Hi Shane, here is a photo of the problem. I am in ",
			"crumbs": [{
				t: "Home",
				href: base
			}, { t: "Request service" }],
			"data-astro-cid-6bfsojfh": true
		})}<div class="container request-wrap" data-astro-cid-6bfsojfh><p class="lede" data-astro-cid-6bfsojfh>The details go straight to Shane, who reviews them and calls you back. If it can't wait, call or text.</p><div class="form-status" id="form-status" role="alert" tabindex="-1" hidden data-astro-cid-6bfsojfh><p class="status-title" id="form-status-text" data-astro-cid-6bfsojfh></p><ul class="status-list" id="form-status-list" hidden data-astro-cid-6bfsojfh></ul><div class="status-actions" id="form-status-actions" hidden data-astro-cid-6bfsojfh><a class="btn btn-primary btn-sm"${addAttribute(`tel:${phoneTel}`, "href")} data-astro-cid-6bfsojfh>Call ${phone}</a><a class="btn btn-secondary btn-sm"${addAttribute(smsHref, "href")} data-contact-text data-astro-cid-6bfsojfh>Text Shane</a><a class="btn btn-secondary btn-sm" id="mailto-fallback"${addAttribute(publicEmailHref, "href")} data-astro-cid-6bfsojfh>Email instead</a></div></div><form id="service-request-form"${addAttribute(`${base}api/contact`, "action")} method="POST" enctype="multipart/form-data"${addAttribute(JSON.stringify(townNames), "data-towns")}${addAttribute(String(ISSUE_SATISFIES_DESCRIPTION), "data-issue-satisfies")}${addAttribute(DEFAULT_PLACEHOLDER, "data-default-placeholder")}${addAttribute(JSON.stringify([...NON_ANSWERS]), "data-non-answers")} data-astro-cid-6bfsojfh><div class="hp" aria-hidden="true" data-astro-cid-6bfsojfh><label data-astro-cid-6bfsojfh>Leave this field empty <input type="text" name="_honey" tabindex="-1" autocomplete="off" data-astro-cid-6bfsojfh></label></div><input type="hidden" name="request_id" value="" data-request-id data-astro-cid-6bfsojfh><input type="hidden" name="utm_source" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="utm_medium" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="utm_campaign" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="landing_page" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="referrer" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="latest_utm_source" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="latest_utm_medium" value="" data-attr data-astro-cid-6bfsojfh><input type="hidden" name="latest_utm_campaign" value="" data-attr data-astro-cid-6bfsojfh><fieldset class="group" id="field-service" data-astro-cid-6bfsojfh><legend data-astro-cid-6bfsojfh>What do you need?</legend><p class="hint prefill-note" id="prefill-note" hidden data-astro-cid-6bfsojfh>Filled in from the page you came from. Change anything that's wrong.</p><div class="chosen" id="service-chosen" hidden data-astro-cid-6bfsojfh><p class="chosen-text" data-astro-cid-6bfsojfh><strong id="service-chosen-name" data-astro-cid-6bfsojfh></strong></p><button type="button" class="chosen-change" id="service-change" aria-expanded="false" aria-controls="service-tiles" data-astro-cid-6bfsojfh>Change</button></div><div class="tiles" id="service-tiles" data-astro-cid-6bfsojfh><label class="tile tile-urgent" data-astro-cid-6bfsojfh><input type="radio" name="service_type"${addAttribute(emergency.id, "value")} data-astro-cid-6bfsojfh><span data-astro-cid-6bfsojfh>${emergency.label}</span></label>${tiles.map((o) => renderTemplate`<label class="tile" data-astro-cid-6bfsojfh><input type="radio" name="service_type"${addAttribute(o.id, "value")} data-astro-cid-6bfsojfh><span data-astro-cid-6bfsojfh>${tileText(o)}</span></label>`)}</div></fieldset><p class="visually-hidden" id="reveal-status" role="status" aria-live="polite" data-astro-cid-6bfsojfh></p>${questionServices.map((serviceId) => renderTemplate`<div class="q-group"${addAttribute(serviceId, "data-service-group")}${addAttribute(announceFor(serviceId), "data-announce")}${addAttribute(placeholderFor(serviceId), "data-placeholder")} hidden data-astro-cid-6bfsojfh>${questionsFor(serviceId).map((q) => renderTemplate`<fieldset class="group q"${addAttribute(q.issue ? "true" : void 0, "data-issue")} data-astro-cid-6bfsojfh><legend data-astro-cid-6bfsojfh>${q.label} <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></legend><div class="chips" data-astro-cid-6bfsojfh>${q.options.map((opt) => renderTemplate`<label class="chip" data-astro-cid-6bfsojfh><input type="radio"${addAttribute(fieldName(q.id), "name")}${addAttribute(opt.id, "value")} disabled data-astro-cid-6bfsojfh><span data-astro-cid-6bfsojfh>${opt.label}</span></label>`)}</div></fieldset>`)}</div>`)}<fieldset class="group" id="field-timing" data-astro-cid-6bfsojfh><legend data-astro-cid-6bfsojfh>How soon do you need help? <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></legend><div class="chips" data-astro-cid-6bfsojfh>${TIMING.map((t) => renderTemplate`<label class="chip" data-astro-cid-6bfsojfh><input type="radio" name="timing"${addAttribute(t.id, "value")} data-astro-cid-6bfsojfh><span data-astro-cid-6bfsojfh>${t.label}</span></label>`)}</div></fieldset><p class="notice emergency-note" id="emergency-note" hidden data-astro-cid-6bfsojfh><strong data-astro-cid-6bfsojfh>No heat, a burst pipe or no hot water?</strong> Call Shane now at <a${addAttribute(`tel:${phoneTel}`, "href")} data-astro-cid-6bfsojfh>${phone}</a>. A form can wait; a flooded basement can't. You can still send this request.</p><div class="field" id="field-address-wrap" data-astro-cid-6bfsojfh><label for="address" data-astro-cid-6bfsojfh>Town</label><input type="text" id="address" name="address" required placeholder="e.g. Saugus" autocomplete="address-level2" list="town-list" aria-describedby="town-status" data-astro-cid-6bfsojfh><datalist id="town-list" data-astro-cid-6bfsojfh>${TOWNS.map((t) => renderTemplate`<option${addAttribute(t.name, "value")} data-astro-cid-6bfsojfh></option>`)}</datalist><p class="hint town-status" id="town-status" role="status" aria-live="polite" data-astro-cid-6bfsojfh></p></div><div class="field" id="field-name-wrap" data-astro-cid-6bfsojfh><label for="name" data-astro-cid-6bfsojfh>Your name</label><input type="text" id="name" name="name" required autocomplete="name" spellcheck="false" data-astro-cid-6bfsojfh></div><div class="field-row" data-astro-cid-6bfsojfh><div class="field" id="field-phone-wrap" data-astro-cid-6bfsojfh><label for="phone" data-astro-cid-6bfsojfh>Phone</label><input type="tel" id="phone" name="phone" required autocomplete="tel" inputmode="tel" placeholder="(781) 820-4592" data-astro-cid-6bfsojfh></div><div class="field" id="field-email-wrap" data-astro-cid-6bfsojfh><label for="email" data-astro-cid-6bfsojfh>Email <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></label><input type="email" id="email" name="email" autocomplete="email" inputmode="email" spellcheck="false" data-astro-cid-6bfsojfh></div></div><div class="field" id="field-message-wrap" data-astro-cid-6bfsojfh><label for="message" data-astro-cid-6bfsojfh><span id="message-label" data-astro-cid-6bfsojfh>Describe the problem</span></label><textarea id="message" name="message" rows="3" required${addAttribute(DEFAULT_PLACEHOLDER, "placeholder")} data-astro-cid-6bfsojfh></textarea></div><div class="field" id="field-photo-wrap" data-astro-cid-6bfsojfh><label for="photo" data-astro-cid-6bfsojfh>Add a photo <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></label><input type="file" id="photo" name="photo" accept="image/*" aria-describedby="photo-help" data-astro-cid-6bfsojfh><p class="hint" id="photo-help" data-astro-cid-6bfsojfh>Helps Shane see what he is dealing with.</p></div><details class="more" data-astro-cid-6bfsojfh><summary data-astro-cid-6bfsojfh>Add a street address <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></summary><div class="field" data-astro-cid-6bfsojfh><label for="street" data-astro-cid-6bfsojfh>Street address</label><input type="text" id="street" name="street" autocomplete="address-line1" data-astro-cid-6bfsojfh></div></details><div class="field" data-astro-cid-6bfsojfh><label for="heard_about" data-astro-cid-6bfsojfh>How did you hear about us? <span class="optional" data-astro-cid-6bfsojfh>(optional)</span></label><select id="heard_about" name="heard_about" data-astro-cid-6bfsojfh><option value="" data-astro-cid-6bfsojfh>Choose one</option>${heard_about_default.map((h) => renderTemplate`<option${addAttribute(h.id, "value")} data-astro-cid-6bfsojfh>${h.label}</option>`)}</select></div>${turnstileSiteKey && renderTemplate`<div class="cf-turnstile"${addAttribute(turnstileSiteKey, "data-sitekey")} data-appearance="interaction-only" data-astro-cid-6bfsojfh></div>`}<button type="submit" class="btn btn-primary submit-btn" id="submit-btn" data-astro-cid-6bfsojfh>Send request</button><p class="form-privacy" data-astro-cid-6bfsojfh>What you enter is emailed to Shane so he can answer your request.${privacyPublished && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate` <a${addAttribute(`${base}privacy/`, "href")} data-astro-cid-6bfsojfh>Privacy notice</a>` })}`}</p></form><p class="alt-contact" data-astro-cid-6bfsojfh>Prefer email? <a${addAttribute(publicEmailHref, "href")} data-astro-cid-6bfsojfh>${publicEmail}</a></p></div></main><script>
    document.addEventListener('DOMContentLoaded', () => {
      const form = document.getElementById('service-request-form');
      if (!form) return;
      const track = (event, params) => window.smTrack && window.smTrack(event, params);
      const $ = (id) => document.getElementById(id);
      const towns = JSON.parse(form.dataset.towns || '{}');
      const issueSatisfies = form.dataset.issueSatisfies === 'true';
      const nonAnswers = JSON.parse(form.dataset.nonAnswers || '[]');
      const defaultPlaceholder = form.dataset.defaultPlaceholder || '';
      const params = new URLSearchParams(window.location.search);
      const serviceRadios = [...form.querySelectorAll('input[name="service_type"]')];
      const timingRadios = [...form.querySelectorAll('input[name="timing"]')];
      const groups = [...form.querySelectorAll('[data-service-group]')];
      const addressInput = $('address');
      const message = $('message');
      const baseTitle = document.title;

      const selectedService = () => (serviceRadios.find((r) => r.checked) || {}).value || '';
      const selectedLabel = () => { const r = serviceRadios.find((x) => x.checked); return r ? r.nextElementSibling.textContent : ''; };
      const selectedTiming = () => (timingRadios.find((r) => r.checked) || {}).value || '';

      // ---- A fresh id per page load, so a double tap or retried post is recognised on the server ----
      const makeId = () => {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        const b = new Uint8Array(16); crypto.getRandomValues(b);
        b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
        const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
        return \`\${h.slice(0, 8)}-\${h.slice(8, 12)}-\${h.slice(12, 16)}-\${h.slice(16, 20)}-\${h.slice(20)}\`;
      };
      const requestId = form.querySelector('[data-request-id]');
      requestId.value = makeId();
      const button = $('submit-btn');
      const idleLabel = button.textContent;
      let sending = false;
      const resetSending = () => { sending = false; button.disabled = false; button.textContent = idleLabel; form.removeAttribute('aria-busy'); };
      // Coming back to a finished request with the Back button must not reuse its id, or a new request would be swallowed.
      // A page restored from the back/forward cache still thinks it is mid-send: give it a fresh id and a usable button.
      window.addEventListener('pageshow', (e) => { if (e.persisted) { requestId.value = makeId(); resetSending(); syncAll(false); } });

      // ---- Carry service + town from the page the visitor came from (editable) ----
      let prefilled = false;
      const wanted = serviceRadios.find((r) => r.value === params.get('service'));
      if (wanted) { wanted.checked = true; prefilled = true; }
      const wantedTown = params.get('town');
      // Free-text towns arrive through sessionStorage (town=other) so they never sit in a URL that analytics could record;
      // the plain GET form used without JavaScript still sends ?town_other=.
      let carried = '';
      if (wantedTown === 'other') {
        try { carried = sessionStorage.getItem('sm_town_other') || ''; sessionStorage.removeItem('sm_town_other'); } catch (_) {}
      }
      const otherTown = (carried || params.get('town_other') || '').replace(/[\\u0000-\\u001F]/g, '').trim().slice(0, 60);
      if (wantedTown && Object.prototype.hasOwnProperty.call(towns, wantedTown) && !addressInput.value) {
        addressInput.value = towns[wantedTown];
        prefilled = true;
      } else if (otherTown && !addressInput.value) {
        addressInput.value = otherTown;
        prefilled = true;
      }
      if (prefilled) $('prefill-note').hidden = false;
      // A service that came from another page is shown as one line with a Change button, so the form starts at the
      // questions that matter. Without JavaScript the full list stays visible.
      const tilesBox = $('service-tiles');
      const chosenBox = $('service-chosen');
      const changeBtn = $('service-change');
      if (wanted) {
        tilesBox.hidden = true;
        chosenBox.hidden = false;
        $('service-chosen-name').textContent = wanted.nextElementSibling.textContent;
        changeBtn.addEventListener('click', () => {
          tilesBox.hidden = false;
          chosenBox.hidden = true;
          changeBtn.setAttribute('aria-expanded', 'true');
          const current = serviceRadios.find((r) => r.checked) || serviceRadios[0];
          current.focus();
        });
      }

      // ---- Questions for the chosen service, the description rule, and the emergency nudge ----
      const status = $('reveal-status');
      const activeGroup = () => groups.find((g) => !g.hidden) || null;
      const issueAnswered = () => {
        const g = activeGroup();
        return !!g && [...g.querySelectorAll('fieldset[data-issue] input:checked')].some((i) => !nonAnswers.includes(i.value));
      };
      const hasIssueQuestion = () => { const g = activeGroup(); return !!g && !!g.querySelector('fieldset[data-issue]'); };
      const syncQuestions = (announce) => {
        const svc = selectedService();
        let shown = null;
        groups.forEach((g) => {
          const on = g.dataset.serviceGroup === svc;
          g.hidden = !on;
          g.querySelectorAll('input').forEach((i) => { i.disabled = !on; if (!on) i.checked = false; });
          if (on) shown = g;
        });
        // Say that questions appeared; focus is never moved on its own.
        status.textContent = announce && shown ? shown.dataset.announce : '';
        message.placeholder = shown ? shown.dataset.placeholder : defaultPlaceholder;
      };
      const syncMessageRule = () => {
        const optional = issueSatisfies && issueAnswered();
        message.required = !optional;
        $('message-label').textContent = optional ? 'Anything else Shane should know? (optional)' : hasIssueQuestion() ? 'Or describe the problem' : 'Describe the problem';
      };
      const syncEmergency = () => { $('emergency-note').hidden = !(selectedService() === 'emergency-plumbing' || selectedTiming() === 'now'); };
      const textLinks = document.querySelectorAll('[data-contact-text]');
      const syncTextLinks = () => {
        const svc = selectedService();
        const where = addressInput.value.trim();
        const body = \`Hi Shane — \${svc && svc !== 'other' && svc !== 'not-sure' ? \`I need help with: \${selectedLabel()}\` : 'I need a plumber'}\${where ? \` (\${where})\` : ''}. \`;
        textLinks.forEach((a) => { a.href = \`sms:+17818204592?body=\${encodeURIComponent(body)}\`; });
      };
      function syncAll(announce) { syncQuestions(announce); syncMessageRule(); syncEmergency(); syncTextLinks(); }
      syncAll(false);

      // ---- Town coverage, in words, as you leave the field (never blocks the request) ----
      const townList = Object.entries(towns).map(([slug, name]) => [slug, name, name.toLowerCase()]);
      const normalize = (s) => s.toLowerCase().replace(/\\./g, ' ').replace(/\\s+/g, ' ').trim();
      const townFrom = (text) => {
        const segments = text.split(/[,;\\n]+/).map((s) => s.trim()).filter(Boolean);
        for (let i = segments.length - 1; i >= 0; i--) {
          const key = normalize(segments[i]).replace(/^(?:the\\s+)?(?:city|town)\\s+of\\s+/, '').replace(/,?\\s*(?:ma|mass|massachusetts)\\b.*$/, '').replace(/,?\\s*\\d{5}(?:-\\d{4})?$/, '').trim();
          if (!key || /^(?:ma|mass|massachusetts|\\d{5}(?:-\\d{4})?)$/.test(key)) continue;
          return townList.find(([slug, , lower]) => lower === key || slug === key) || null;
        }
        return null;
      };
      const townStatus = $('town-status');
      const checkTown = () => {
        const value = addressInput.value.trim();
        if (!value) { townStatus.textContent = ''; return; }
        const hit = townFrom(value);
        townStatus.textContent = hit ? \`Shane serves \${hit[1]}.\` : "That town isn't on Shane's list yet. Send the request anyway and he will confirm.";
        syncTextLinks();
      };
      addressInput.addEventListener('change', checkTown);
      addressInput.addEventListener('blur', checkTown);
      addressInput.addEventListener('input', syncTextLinks);
      if (addressInput.value) checkTown();

      // ---- Lead attribution (first touch this visit + a separate later-campaign tag) ----
      let attr = {};
      try { attr = JSON.parse(sessionStorage.getItem('sm_attr') || '{}'); } catch (_) {}
      const first = attr.first || {};
      const latest = attr.latest || {};
      const values = {
        utm_source: first.utm_source, utm_medium: first.utm_medium, utm_campaign: first.utm_campaign,
        landing_page: first.landing_page, referrer: first.referrer,
        latest_utm_source: latest.utm_source, latest_utm_medium: latest.utm_medium, latest_utm_campaign: latest.utm_campaign,
      };
      form.querySelectorAll('[data-attr]').forEach((input) => { input.value = values[input.name] || ''; });

      track('request_form_open', { service_type: prefilled ? selectedService() : '' });
      let started = false;
      const markStarted = () => {
        if (started) return;
        started = true;
        track('form_start', { form_id: 'service_request', service_type: selectedService() });
      };
      form.addEventListener('focusin', markStarted);
      serviceRadios.forEach((r) => r.addEventListener('change', () => {
        markStarted();
        syncAll(true);
        track('service_select', { service_type: r.value });
      }));
      timingRadios.forEach((r) => r.addEventListener('change', syncEmergency));
      groups.forEach((g) => g.addEventListener('change', syncMessageRule));

      // ---- Errors: a summary that takes focus, a message at each field, and every answer kept ----
      const statusBox = $('form-status');
      const statusText = $('form-status-text');
      const statusList = $('form-status-list');
      const statusActions = $('form-status-actions');
      const messages = {
        validation: 'Something in the form needs another look: check the highlighted answers, remove extra links, and make sure any photo is a JPG, PNG, WebP or HEIC image under 6 MB. Or just call or text Shane.',
        photo: 'That photo is too large to send here (over 6 MB). Remove it and send the request, then text the photo to Shane.',
        delivery: 'Your request did not go through, and Shane has not received it. Try again in a minute, or call, text or email Shane directly.',
        network: 'We could not reach the server, so your request has not been sent. Check your connection and try again, or call, text or email Shane directly.',
        rate: 'Too many requests came from this connection in a short time. Please wait a few minutes, or call or text Shane.',
        verification: 'We could not confirm the request came from a person. Reload the page and try again, or call or text Shane.',
        blocked: 'This request was blocked for safety. Reload this page and try again, or call or text Shane.',
      };
      const clearFieldErrors = () => {
        form.querySelectorAll('.field-error').forEach((e) => e.remove());
        form.querySelectorAll('[aria-invalid]').forEach((el) => {
          el.removeAttribute('aria-invalid');
          const ids = (el.getAttribute('aria-describedby') || '').split(' ').filter((x) => x && !x.endsWith('-error'));
          if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
        });
        statusList.replaceChildren();
        statusList.hidden = true;
        document.title = baseTitle;
      };
      const showStatus = () => {
        statusBox.hidden = false;
        document.title = \`Error: \${baseTitle}\`;
        statusBox.focus();
        statusBox.scrollIntoView({ block: 'center' });
      };

      const EMAIL = /^[^\\s@<>,;:"()[\\]\\\\]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)*\\.[A-Za-z]{2,}$/;
      const validate = () => {
        const problems = [];
        const add = (id, text) => problems.push({ id, text });
        if (!$('address').value.trim()) add('address', 'Enter your town');
        if (!$('name').value.trim()) add('name', 'Enter your name');
        const digits = $('phone').value.replace(/\\D/g, '').length;
        if (!$('phone').value.trim()) add('phone', 'Enter a phone number Shane can call or text');
        else if (digits < 7) add('phone', 'Enter a phone number with at least 7 digits');
        const email = $('email').value.trim();
        if (email && !EMAIL.test(email)) add('email', 'Enter an email address like name@example.com, or leave it empty');
        if (message.required && !message.value.trim()) add('message', hasIssueQuestion() ? 'Choose what is going on above, or describe the problem' : 'Describe the problem');
        return problems;
      };
      const showProblems = (problems) => {
        clearFieldErrors();
        statusText.textContent = 'There is a problem';
        statusActions.hidden = true;
        problems.forEach((p) => {
          const input = $(p.id);
          const err = document.createElement('p');
          err.className = 'field-error';
          err.id = \`\${p.id}-error\`;
          err.textContent = p.text;
          input.insertAdjacentElement('afterend', err);
          input.setAttribute('aria-invalid', 'true');
          input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), err.id].filter(Boolean).join(' '));
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = \`#\${p.id}\`;
          a.textContent = p.text;
          a.addEventListener('click', (e) => { e.preventDefault(); input.focus(); input.scrollIntoView({ block: 'center' }); });
          li.append(a);
          statusList.append(li);
        });
        statusList.hidden = false;
        showStatus();
        track('form_validation_error', { form_id: 'service_request', error_fields: problems.map((p) => p.id).join(','), error_count: String(problems.length), service_type: selectedService() });
      };

      // retained = the fetch path, where the page (and the visitor's answers) stay put. After a plain
      // form post the page reloads empty, so we must not claim their answers are still there.
      const showError = (code, retained) => {
        const key = Object.prototype.hasOwnProperty.call(messages, code) ? code : 'delivery';
        clearFieldErrors();
        statusText.textContent = messages[key] + (retained ? ' Your answers are still in the form.' : '');
        statusActions.hidden = key === 'validation';
        const label = selectedLabel() || 'Service request';
        const lines = [message.value.trim(), '', \`Name: \${$('name').value.trim()}\`, \`Phone: \${$('phone').value.trim()}\`, \`Town/address: \${addressInput.value.trim()}\`].join('\\n');
        $('mailto-fallback').href = \`mailto:shane@smeredithplumbing.com?subject=\${encodeURIComponent('Service request - ' + label)}&body=\${encodeURIComponent(lines)}\`;
        showStatus();
        track('form_error', { form_id: 'service_request', error_type: key, service_type: selectedService() });
        // A Turnstile token can be used once; get a fresh one for the retry.
        try { if (window.turnstile && window.turnstile.reset) window.turnstile.reset(); } catch (_) {}
      };

      const initial = params.get('status');
      if (initial && Object.prototype.hasOwnProperty.call(messages, initial)) showError(initial);

      // ---- Submit: fetch when available (keeps the form on failure), native post otherwise ----
      // From here on the script owns validation, so the browser's own pop-up bubbles are switched off. If anything above
      // had failed, this line is never reached and the native checks (and the server's) stay as the fallback.
      form.noValidate = true;
      form.addEventListener('submit', async (event) => {
        if (!window.fetch || !window.FormData) return;
        event.preventDefault();
        if (sending) return;
        const problems = validate();
        if (problems.length) { showProblems(problems); return; }
        clearFieldErrors();
        statusBox.hidden = true;
        sending = true;
        button.disabled = true;
        button.textContent = 'Sending…';
        form.setAttribute('aria-busy', 'true');
        // An attempt, not a lead: leads are counted only from the confirmed thank-you page.
        track('form_submit_attempt', { form_id: 'service_request', service_type: selectedService(), timing: selectedTiming() });
        const finish = resetSending;
        try {
          const data = new FormData(form);
          // Phone photos are often 3-8 MB. Shrink big ones in the browser (longest side 1800 px, JPEG) so the
          // upload is fast and the server never has to handle a huge file. Anything we can't decode is sent as-is.
          const photo = data.get('photo');
          if (photo instanceof File && photo.size > 1500000 && /^image\\/(jpeg|png|webp)$/.test(photo.type) && window.createImageBitmap) {
            try {
              const bitmap = await createImageBitmap(photo);
              const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
              const canvas = document.createElement('canvas');
              canvas.width = Math.round(bitmap.width * scale);
              canvas.height = Math.round(bitmap.height * scale);
              canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
              const small = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
              if (small && small.size < photo.size) data.set('photo', small, 'photo.jpg');
            } catch (_) { /* keep the original */ }
          }
          const sendingPhoto = data.get('photo');
          if (sendingPhoto instanceof File && sendingPhoto.size > 6 * 1024 * 1024) {
            showError('photo', true);
            finish();
            return;
          }
          const response = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          let body = null;
          try { body = await response.json(); } catch (_) {}
          if (response.ok && body && body.ok && body.redirect && new URL(body.redirect, location.href).origin === location.origin) {
            window.location.assign(body.redirect);
            return;
          }
          showError(body && body.error ? body.error : 'delivery', true);
        } catch (_) {
          showError('network', true);
        }
        finish();
      });
    });
  <\/script>`,
		"head": ($$result2) => renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLd(breadcrumb))}<\/script>${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": ($$result3) => renderTemplate`${turnstileSiteKey && renderTemplate`<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer><\/script>`}` })}`
	})}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/contact.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/contact.astro";
var $$url = "/sm-look-d8b66ef9/contact/";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
