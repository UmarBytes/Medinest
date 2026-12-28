/** SAMPLE rates in PKR for the UI. Order: weekday, weeknight/weekend, public holiday. */
export const rates = {
  assessment: 2500,
  hourly: [
    { name: "ADL (Caregiver)", short: [900, 1000, 1200], long: [850, 950, 1150] },
    { name: "ADL & Simple Nursing", short: [1400, 1550, 1800], long: [1350, 1500, 1750] },
  ],
  complexFrom: 3500,
  packageHours: [10, 40, 80, 200],
  packages: [
    { name: "ADL (Caregiver)", hourly: [800, 780, 760, 720], extra: [50, 150] },
    { name: "ADL & Simple Nursing", hourly: [1250, 1220, 1180, 1100], extra: [100, 250] },
  ],
  therapy: [{ name: "Physiotherapy / Occupational Therapy", single: 3500, four: 13000 }, { name: "Speech Therapy", single: 4000, four: null }],
  disability: { single: 6000, multiple: 3000 },
  shortVisit: 250, urgent: 250, cancelEarly: 1000, changeEarly: 500, changeLate: 1000,
};
