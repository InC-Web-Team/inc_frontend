const impetus_domains = [
	{ value: "", label: "Select an option" },
	{ value: "AD", label: "Application development (AD)" },
	{ value: "CN", label: "Communication networks and security systems (CN)" },
	{ value: "DSP", label: "Digital, image, speech and video processing (DS)" },
	{ value: "ES", label: "Embedded and VLSI systems (ES)" },
	{ value: "ML", label: "Machine learning and pattern recognition (ML)" },
	{ value: "OT", label: "Other (OT)" },
];

const nova_domains = [
	{ value: "", label: "Select an option" },
	{ value: "AR", label: "Game Development (Arena)" },
	{ value: "MS", label: "Game Development (Mindscape)" },
	{ value: "DE", label: "3D Design" },
]

const yearOptions = [
	{ value: "", label: "Select a year" },
	{ value: "FE", label: "First year" },
	{ value: "SE", label: "Second year" },
	{ value: "TE", label: "Third year" },
];

const yearOptionsNova = [
	{ value: "", label: "Select a year" },
	{ value: "FE", label: "First year" },
	{ value: "SE", label: "Second year" },
	{ value: "TE", label: "Third year" },
	{ value: "BE", label: "Fourth year" },
];

const yearOptionsConcepts = [
	{ value: "", label: "Select a year" },
	{ value: "BE", label: "Final year" }
]

const localityOptions = [
	{ value: "1", label: "Urban" },
	{ value: "0", label: "Rural" }
];

const modeOptions = [
	{ value: "1", label: "Offline" },
	{ value: "0", label: "Online" }
];

const yesNoOptions = [
	{ value: "1", label: "Yes" },
	{ value: "0", label: "No" }
];

const getJudgingSlots = (event_name) => {
	const judgingSlotsImpetus = [
		{ value: "1", label: "Friday 12 March, 11:00 AM to 2:00 PM" },
		{ value: "2", label: "Friday 12 March, 2:00 PM to 5:00 PM"},
		{ value: "3", label: "Friday 12 March, 5:00 PM to 7:00 PM"},
		{ value: "4", label: "Saturday 13 March, 9:00 AM to 12:00 PM" },
		{ value: "5", label: "Saturday 13 March, 1:00 PM to 3:00 PM" },
		{ value: "6", label: "Saturday 13 March, 4:00 PM to 6:00 PM" },
	];


const judgingSlotsConcepts = [
  { value: "1", label: "Friday 12 March, 11:00 AM to 2:00 PM" },
  { value: "2", label: "Friday 12 March, 2:00 PM to 4:00 PM"},
  { value: "3", label: "Friday 12 March, 4:00 PM to 7:00 PM"},
  { value: "4", label: "Saturday 13 March, 10:00 AM to 1:00 PM" },
  { value: "5", label: "Saturday 13 March, 1:00 PM to 4:00 PM" },
  { value: "6", label: "Saturday 13 March, 4:00 PM to 7:00 PM" },
];

	if(event_name === 'impetus'){
		return judgingSlotsImpetus;
	}
	else if(event_name === 'concepts'){
		return judgingSlotsConcepts;
	}
}

export { impetus_domains, yearOptions, localityOptions, modeOptions, yesNoOptions, yearOptionsConcepts, nova_domains, yearOptionsNova, getJudgingSlots, }