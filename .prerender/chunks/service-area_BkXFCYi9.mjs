import { t as service_area_default } from "./service-area_BIBpK3Ym.mjs";
// src/service-options.json
var service_options_default = [
	{
		"id": "emergency-plumbing",
		"label": "Emergency: no heat, burst pipe",
		"short": "Emergency",
		"urgent": true
	},
	{
		"id": "water-heater-replacement",
		"label": "Water heater repair or replacement",
		"short": "Water heater"
	},
	{
		"id": "boiler-service",
		"label": "Boiler service, repair or replacement",
		"short": "Boiler"
	},
	{
		"id": "kitchen-bath-remodels",
		"label": "Kitchen or bath remodel plumbing",
		"short": "Kitchen / bath remodel"
	},
	{
		"id": "new-construction-plumbing",
		"label": "New construction or addition",
		"short": "New construction"
	},
	{
		"id": "commercial-plumbing",
		"label": "Restaurant, laundromat, apartment building or other business",
		"short": "Commercial and apartment buildings"
	},
	{
		"id": "gas-installation",
		"label": "Gas line installation or repair",
		"short": "Gas line"
	},
	{
		"id": "general-plumbing",
		"label": "General plumbing repair",
		"short": "General plumbing"
	},
	{
		"id": "not-sure",
		"label": "Not sure",
		"short": "Not sure",
		"default": true
	},
	{
		"id": "other",
		"label": "Something else",
		"short": "Other"
	}
];
// src/lib/service-area.js
var TOWNS = service_area_default.towns;
var HOME_TOWN = service_area_default.home;
var CONFIRMED_ON = service_area_default.confirmedOn;
new Set(service_options_default.map((o) => o.id));
var townBySlug = (slug) => TOWNS.find((t) => t.slug === slug) || null;
export { service_options_default as a, townBySlug as i, HOME_TOWN as n, TOWNS as r, CONFIRMED_ON as t };
