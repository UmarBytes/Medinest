export const roles = {
  nurse: { name: "Nurse", title: "Nursing jobs that fit around your life", lead: "Choose your visits, be matched to your skills and be supported by a clinical team.", line: "Flexible schedules built around the hours you want to work",
    needs: ["Hospital ward experience preferred", "Valid nursing council registration", "Current basic life support certificate", "Legal right to work locally"],
    duties: ["Wound, tube and catheter care", "Medication as prescribed", "Vital signs and clinical notes", "Teaching families safe techniques"] },
  caregiver: { name: "Caregiver", title: "Caregiver jobs that make a difference", lead: "Help older adults live safely at home and build a career in care.", line: "Help create a world where our loved ones are well cared for",
    needs: ["Caregiving experience, paid or family", "Caregiver training, or willingness to learn", "Patience and clear communication", "Police verification and references"],
    duties: ["Bathing, dressing and meals", "Safe transfers and walking", "Companionship and activities", "A short report after each visit"] },
  therapist: { name: "Therapist", title: "Therapist jobs with real impact", lead: "Bring rehabilitation home and see progress where it matters.", line: "Support families through rehabilitation and recovery",
    needs: ["Degree in physiotherapy, occupational or speech therapy", "Professional registration where required", "Clinical experience", "Confidence working independently"],
    duties: ["Assessment and goal setting", "One-to-one therapy sessions", "Home exercise plans", "Progress notes for the care team"] },
  doctor: { name: "Doctor", title: "Doctor roles in home-based care", lead: "Make quality medical care reachable for people who struggle to travel.", line: "Help make quality medical care accessible to everyone",
    needs: ["Valid medical council registration", "Post-qualification clinical experience", "Interest in family or geriatric medicine", "Good record keeping"],
    duties: ["Home consultations", "Care plan reviews", "Prescriptions within scope", "Referral and escalation"] },
} as const;
export type Role = keyof typeof roles;

export const courses = [
  { slug: "cpr-aed", name: "CPR + AED Course", line: "Learn lifesaving skills and be ready for emergencies", mode: "In person", time: "1 day", who: "Anyone aged 16 or over", learn: ["Recognising cardiac arrest", "Chest compressions", "Using an AED", "Choking response"] },
  { slug: "basic-caregiver", name: "Basic Caregiver Training", line: "Build a strong foundation in caregiving", mode: "Online + practical", time: "3 days", who: "Family caregivers and beginners", learn: ["Personal hygiene and dressing", "Safe feeding", "Transfers and positioning", "Infection control"] },
  { slug: "intermediate-caregiver", name: "Intermediate Caregiver Training", line: "Deepen your skills and widen your opportunities", mode: "Online + practical", time: "5 days", who: "Caregivers with basic training", learn: ["Vital signs", "Tube feeding support", "Pressure injury prevention", "Visit reporting"] },
  { slug: "specialised-caregiver", name: "Specialised Caregiver Training", line: "Prepare for more complex care needs", mode: "In person", time: "5 days", who: "Existing Care Professionals", learn: ["Dementia communication", "Stroke recovery support", "Parkinson's care", "Palliative comfort care"] },
];

/** Placeholder copy. Replace with genuine, consented customer reviews before launch. */
export const reviews = [
  { title: "Kind and professional", text: "The caregiver arrived on time, was gentle with my mother and explained everything clearly before leaving.", by: "Reviewer A" },
  { title: "Easy to arrange", text: "We told the advisor what we needed and had a plan the same day. The visit report was very reassuring.", by: "Reviewer B" },
  { title: "Real progress", text: "The physiotherapist set small goals and my father now walks to the garden with confidence.", by: "Reviewer C" },
  { title: "Peace of mind from abroad", text: "I live overseas, so being able to read a report after every visit makes a big difference to me.", by: "Reviewer D" },
  { title: "A much needed break", text: "Respite care gave me one free afternoon a week. I did not realise how much I needed it.", by: "Reviewer E" },
  { title: "Skilled nursing at home", text: "Dressing changes at home saved us many trips to the hospital. The nurse was careful and calm.", by: "Reviewer F" },
];

export const generalFaqs = (topic: string) => [
  { q: `How do I arrange ${topic}?`, a: "Select Get Care Now and leave your details. A Care Advisor will call in the time window you choose. The callback request does not book or charge for a visit." },
  { q: "Who are the Care Professionals?", a: "They are nurses, caregivers and therapists who go through application, interview, screening, training and onboarding before their first visit." },
  { q: "Is an assessment needed first?", a: "For personal care and nursing, an in-person care assessment comes first so that the right professional can be matched." },
  { q: `How much does ${topic} cost?`, a: "The pricing page shows hourly rates, packages and possible additional charges. Your advisor confirms the full cost before you book." },
  { q: "Will I know what happened during the visit?", a: "Yes. A visit summary is shared after each completed visit, covering the care given and how your loved one was doing." },
  { q: "Can I change or cancel a visit?", a: "Yes. Fees depend on whether a professional has been assigned and how close the visit is. See the pricing page for details." },
];
