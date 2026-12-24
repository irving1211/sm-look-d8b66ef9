import { r as TOWNS } from "./service-area_BkXFCYi9.mjs";
import { t as BUSINESS } from "./site-facts_BOwsaeIz.mjs";
// src/lib/faqs.js
var homeFaqs = () => [
	{
		q: "Who answers the phone?",
		a: `${BUSINESS.owner}. ${BUSINESS.name} is owner-operated, so you reach him directly. Phone or text ${BUSINESS.phone}, or send a request and he will follow up.`
	},
	{
		q: "What areas do you serve?",
		a: `Based in ${BUSINESS.locality}, ${BUSINESS.region}, the company serves ${TOWNS.map((t) => t.name).sort().join(", ")}. If your town is not on that list, phone or send a request to confirm availability.`
	},
	{
		q: "Are you licensed?",
		a: `Yes, ${BUSINESS.license}.`
	}
];
export { homeFaqs as t };
