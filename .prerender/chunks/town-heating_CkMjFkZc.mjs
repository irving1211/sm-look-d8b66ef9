var town_heating_default = {
	_comment: "How each confirmed town heats. Numbers: U.S. Census Bureau, American Community Survey 2019-2023 5-year estimates, tables B25040 (house heating fuel, occupied homes), B25034 (year built) and B25024 (units in structure), pulled 2026-11-17. Gas company: Mass.gov 'Find my gas company' list (gas-2023.csv), pulled 2026-11-17. Percentages are rounded shares of occupied homes; oilHomes is the estimate itself. Update all rows together when a newer ACS release is used.",
	source: {
		"census": {
			"label": "American Community Survey 2019-2023",
			"href": "https://data.census.gov/table/ACSDT5Y2023.B25040"
		},
		"gas": {
			"label": "Mass.gov gas companies",
			"href": "https://www.mass.gov/info-details/find-my-electric-gas-and-water-company"
		},
		"pulled": "2026-11-17"
	},
	towns: {
		"saugus": {
			"homes": 10701,
			"gas": 51,
			"oil": 26,
			"oilHomes": 2771,
			"electric": 18,
			"pre1940": 28,
			"pre1960": 49,
			"twoToFour": 7,
			"utility": "National Grid",
			"say": "26% heat with oil, about 2,771 homes, and 51% have gas. Close to half the houses (49%) went up before 1960. {{oil-to-gas-conversion|What switching to gas takes}}."
		},
		"lynn": {
			"homes": 36328,
			"gas": 55,
			"oil": 19,
			"oilHomes": 6793,
			"electric": 21,
			"pre1940": 46,
			"pre1960": 63,
			"twoToFour": 22,
			"utility": "National Grid",
			"note": "Lynn has the most oil-heated homes of any North Shore town on Shane's list, about 6,800.",
			"say": "19% heat with oil, and because Lynn is big that is 6,793 homes, more than any other North Shore town on Shane’s list. Gas reaches 55%. One building in five (22%) has two to four units, and 46% of homes predate 1940, when {{steam-boiler-heating|steam}} was the usual heat."
		},
		"revere": {
			"homes": 21512,
			"gas": 59,
			"oil": 14,
			"oilHomes": 3003,
			"electric": 22,
			"pre1940": 28,
			"pre1960": 47,
			"twoToFour": 13,
			"utility": "National Grid",
			"say": "14% heat with oil (3,003 homes); 59% burn gas and 22% use electricity. A tank can leak on any fuel, as the job above shows: {{water-heater-repair|what can be repaired}}."
		},
		"malden": {
			"homes": 26319,
			"gas": 61,
			"oil": 11,
			"oilHomes": 2825,
			"electric": 23,
			"pre1940": 49,
			"pre1960": 59,
			"twoToFour": 14,
			"utility": "National Grid",
			"say": "11% heat with oil and 61% with gas, out of 26,319 occupied homes. The split that matters more in Malden is age: 49% predate 1940, so ask about {{radiators-baseboard-heat|old radiators and zones}} when you call."
		},
		"melrose": {
			"homes": 12368,
			"gas": 62,
			"oil": 22,
			"oilHomes": 2748,
			"electric": 12,
			"pre1940": 53,
			"pre1960": 71,
			"twoToFour": 7,
			"utility": "National Grid",
			"say": "22% heat with oil, 62% with gas, 12% with electricity. No town Shane covers is older by the 1960 mark: 71% of these houses were standing by then. Banging pipes? Read the {{steam-boiler-heating|steam page}} first."
		},
		"wakefield": {
			"homes": 11066,
			"gas": 47,
			"oil": 34,
			"oilHomes": 3776,
			"electric": 15,
			"pre1940": 32,
			"pre1960": 58,
			"twoToFour": 11,
			"utility": "Wakefield Municipal Gas & Light Department (the state list also names National Grid)",
			"note": "For gas on your street, ask Wakefield Municipal Gas & Light, 781-246-6363.",
			"say": "34% heat with oil against 47% on gas, the closest race on the list. For the street-by-street gas answer, phone Wakefield Municipal Gas & Light at 781-246-6363, then read the {{oil-to-gas-conversion|conversion steps}}."
		},
		"peabody": {
			"homes": 22469,
			"gas": 51,
			"oil": 25,
			"oilHomes": 5646,
			"electric": 18,
			"pre1940": 22,
			"pre1960": 39,
			"twoToFour": 10,
			"utility": "National Grid",
			"note": "About 5,600 Peabody homes heat with oil, the second most on Shane's North Shore list after Lynn.",
			"say": "25% heat with oil: 5,646 homes, second only to Lynn on the North Shore side of the list. Just over half (51%) are on gas. Old oil boiler? {{boiler-replacement|Compare the replacements}}."
		},
		"stoneham": {
			"homes": 9520,
			"gas": 44,
			"oil": 28,
			"oilHomes": 2649,
			"electric": 22,
			"pre1940": 24,
			"pre1960": 43,
			"twoToFour": 7,
			"utility": "National Grid",
			"say": "28% heat with oil and 44% with gas, the lowest gas share on Shane’s list. That is 2,649 oil-heated homes out of 9,520. Yours getting old? Start with {{boiler-replacement|the boiler choices}}."
		},
		"everett": {
			"homes": 17262,
			"gas": 66,
			"oil": 13,
			"oilHomes": 2160,
			"electric": 18,
			"pre1940": 53,
			"pre1960": 67,
			"twoToFour": 31,
			"utility": "National Grid",
			"say": "13% heat with oil, 66% with gas. The number to plan around is 31%, the share of homes in two- to four-unit buildings, where one basement often holds the {{apartment-building-plumbing|heat and hot water for every floor}}."
		},
		"somerville": {
			"homes": 35427,
			"gas": 71,
			"oil": 6,
			"oilHomes": 2190,
			"electric": 18,
			"pre1940": 60,
			"pre1960": 69,
			"twoToFour": 35,
			"utility": "National Grid or Eversource, depending on the street",
			"note": "Ask which company serves your street before planning an oil to gas switch.",
			"say": "6% heat with oil, the lowest on the list, and 71% use gas. Which company sends the bill, National Grid or Eversource, depends on your street, so check before you plan {{gas-installation|new gas piping}}."
		},
		"boston": {
			"homes": 279216,
			"gas": 57,
			"oil": 7,
			"oilHomes": 19969,
			"electric": 31,
			"pre1940": 47,
			"pre1960": 59,
			"twoToFour": 35,
			"utility": "National Grid or Eversource, depending on the neighborhood",
			"note": "Ask which company serves your street before planning an oil to gas switch.",
			"say": "7% heat with oil, 57% with gas and 31% with electricity, the most electric heat of any place Shane covers. More than a third of homes (35%) share a building with one to three others. For all-electric units, see {{electric-boilers|electric boilers}}."
		},
		"lexington": {
			"homes": 12337,
			"gas": 49,
			"oil": 32,
			"oilHomes": 3925,
			"electric": 13,
			"pre1940": 21,
			"pre1960": 44,
			"twoToFour": 5,
			"utility": "National Grid",
			"note": "Lexington is in the state fossil-free building program, so National Grid asks Lexington customers to check with the town building department before requesting a gas connection; the program is aimed at new construction and major renovations.",
			"say": "32% heat with oil, next only to Wakefield, and 49% with gas. Planning a new gas line? Lexington is in the state fossil-free building program, aimed at new construction and major renovations, so National Grid sends customers to the town building department first."
		},
		"tewksbury": {
			"homes": 11933,
			"gas": 69,
			"oil": 19,
			"oilHomes": 2259,
			"electric": 9,
			"pre1940": 7,
			"pre1960": 26,
			"twoToFour": 4,
			"utility": "National Grid",
			"say": "19% heat with oil and 69% with gas; electric heat is rare (9%). That Sunday job was a gas {{water-heater-replacement|water heater}}, the most common fuel in town."
		},
		"haverhill": {
			"homes": 26300,
			"gas": 69,
			"oil": 11,
			"oilHomes": 2921,
			"electric": 15,
			"pre1940": 37,
			"pre1960": 47,
			"twoToFour": 19,
			"utility": "National Grid",
			"say": "11% heat with oil, 69% with gas, 15% with electricity. Old and new sit side by side: 37% of homes are from before 1940, yet more than half came after 1960. The five-zone system above went into a remodel."
		}
	},
	notesSource: {
		"label": "National Grid: Connect to natural gas (Lexington note)",
		"href": "https://www.nationalgridus.com/MA-Home/Natural-Gas-Service/Connect-to-Natural-Gas"
	}
};
export { town_heating_default as t };
