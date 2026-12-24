import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_Ca2YeS7c.mjs";
import { T as createComponent, t as $$Base } from "./Base_-LQXTT30.mjs";
import { t as $$Cover } from "./Cover_BeRkzDn6.mjs";
// src/pages/contact/thanks.astro
var thanks_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Thanks,
	file: () => $$file,
	url: () => $$url
});
var $$Thanks = createComponent(($$result, $$props, $$slots) => {
	const base = "/sm-look-d8b66ef9/";
	const phone = "781-820-4592";
	const phoneTel = "+17818204592";
	const publicEmail = "shane@smeredithplumbing.com";
	const publicEmailHref = `mailto:${publicEmail}`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Request Received | S. Meredith Plumbing & Heating",
		"description": "Thank you for your service request. Shane will be in touch with you shortly.",
		"noindex": true,
		"pageType": "lead-confirmation",
		"closing": "Can’t wait? Call Shane.",
		"bar": false,
		"net": false
	}, { "default": ($$result2) => renderTemplate`${maybeRenderHead($$result2)}<main id="main" class="thanks-main">${renderComponent($$result2, "Cover", $$Cover, {
		"h1": "We've got it.",
		"picture": "wide",
		"body": "Hi Shane, I just sent a request. Here is a photo. ",
		"crumbs": [{
			t: "Home",
			href: base
		}, { t: "Request sent" }]
	})}<section class="lead thanks"><p class="say thanks-message">Your request has been sent to Shane. He will review the details and call you back. For anything urgent, call or text him.</p><p class="thanks-more">Need to send more details or photos? Text <a${addAttribute(`sms:${phoneTel}`, "href")}>${phone}</a> or email <a${addAttribute(publicEmailHref, "href")}>${publicEmail}</a>.</p><p><a${addAttribute(base, "href")}>Back to home</a></p></section></main><script>
    // A lead is counted ONLY when the server confirmed delivery: it redirects here with a one-time
    // random lead id. Visits without that id (direct, refresh, bookmark, bots) count nothing.
    // The id is stripped from the address bar at once and remembered on this device (random ids only), so a
    // reload, back/forward, duplicated or re-opened tab can't count the same lead twice. Only enumerated values are sent
    // to analytics: no name, phone, email, address, message text, or the lead id itself.
    document.addEventListener('DOMContentLoaded', () => {
      try {
        const q = new URLSearchParams(location.search);
        const lead = q.get('lead');
        if (!lead) return;
        history.replaceState(null, '', location.pathname);
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(lead)) return;
        const counted = JSON.parse(localStorage.getItem('sm_leads_counted') || '[]');
        if (counted.includes(lead)) return;
        counted.push(lead);
        localStorage.setItem('sm_leads_counted', JSON.stringify(counted.slice(-20)));
        const id = (v) => (/^[a-z0-9_-]{1,60}$/.test(v || '') ? v : '');
        if (window.smTrack) {
          window.smTrack('generate_lead', {
            form_id: 'service_request',
            service_type: id(q.get('svc')),
            lead_source: id(q.get('src')),
            heard_about: id(q.get('ha')),
          });
        }
      } catch (_) {}
    });
  <\/script>` })}`;
}, "D:/AgenticHub/projects/smeredith-next/src/pages/contact/thanks.astro", void 0);
var $$file = "D:/AgenticHub/projects/smeredith-next/src/pages/contact/thanks.astro";
var $$url = "/sm-look-d8b66ef9/contact/thanks/";
// \0virtual:astro:page:src/pages/contact/thanks@_@astro
var page = () => thanks_exports;
export { page };
