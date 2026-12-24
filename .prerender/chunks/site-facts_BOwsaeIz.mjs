// src/lib/site-facts.js
var SITE = "https://smeredithplumbing.com";
var BUSINESS = {
	name: "S. Meredith Plumbing & Heating",
	owner: "Shane Meredith",
	ownerTitle: "Owner and MA master plumber",
	phone: "781-820-4592",
	phoneE164: "+1-781-820-4592",
	email: "shane@smeredithplumbing.com",
	locality: "Saugus",
	region: "MA",
	postalCode: "01906",
	license: "Massachusetts master plumber license 9630040-PL-M",
	hours: "24/7 emergency service",
	tagline: "The plumber who answers the phone.",
	summary: "Owner-operated plumbing and heating company based in Saugus, MA, serving the North Shore and Boston: oil-to-gas heating conversions, boilers, no-heat calls, water heaters, gas lines, remodel and new-construction plumbing, and 24/7 emergency service.",
	googleProfile: "https://maps.google.com/?cid=1614689343180159048",
	sameAs: [
		"https://maps.google.com/?cid=1614689343180159048",
		"https://www.facebook.com/people/S-Meredith-Plumbing-Heating/61577781267131/",
		"https://www.instagram.com/s.meredith_plumbing_heating/"
	]
};
var PUBLISHED = "2026-10-11";
var UPDATED = "2026-12-09";
var formatDate = (iso) => (/* @__PURE__ */ new Date(`${iso}T00:00:00Z`)).toLocaleDateString("en-US", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC"
});
export { formatDate as a, UPDATED as i, PUBLISHED as n, SITE as r, BUSINESS as t };
