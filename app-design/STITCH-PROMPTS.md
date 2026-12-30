# Google Stitch ke prompts: MediNest app

Prompts English mein hain, kyunke Stitch English behtar samajhta hai. Har khane ka poora text copy karke Stitch mein paste karein.

## Istemal ka tareeqa

1. [stitch.google.com](https://stitch.google.com) kholein, Google account se login karein, aur nayi **mobile app** wali project banayein.
2. [DESIGN.md](DESIGN.md) ka poora text Stitch ke design system (DESIGN.md) wale hisse mein dalein. Agar woh hissa na mile to pehla prompt bhej kar neeche DESIGN.md ka text paste kar dein.
3. Agar Stitch tasveer lagane ka option de, to `reference` folder ki paanchon tasveerein laga dein. Yeh aap ki apni website ke mobile screenshots hain.
4. Prompts **tarteeb se, ek ek karke** bhejein. Agla prompt tab bhejein jab pichla theek lage.
5. Tabdeeli ke liye ek waqt mein ek hi cheez kahein. Aakhir mein tayyar jumle diye hain.

**Pehli release:** prompts 1 se 6. **Doosri release:** prompt 7. Us ka backend abhi bana nahi, is liye us ke screens baad mein banayein.

---

## Prompt 1: Buniyad aur login

```text
Design a native mobile app (iOS and Android, portrait, 390px wide) called MediNest. It arranges home care, nursing and therapy in Lahore, Pakistan. Users are older patients, their relatives, and care staff. Use the MediNest DESIGN.md for all colours, type, shapes and wording. Follow the attached website screenshots for the logo, illustration style and mood, but design proper app screens, not a small website.

Create these 4 screens:

1. Welcome: MediNest logo, one friendly flat illustration of a nurse with an older person, heading "Care that comes home", one sentence "Home care, nursing and therapy for families in Lahore." Yellow main button "Get care". Secondary button "Log in". Text link "Call +92 318 7144066".

2. Log in: Email field, Password field with an eye button, yellow button "Log in", then a divider and an outlined button "Continue with Google". Below: "No login yet, or forgot your password? Call +92 318 7144066." There is no sign-up form, because MediNest creates every login.

3. Log in, error state: the same screen with the message "The email or password is not right." in red above the button. The typed email stays in place.

4. Choose your own password: shown after a first login. Fields: Temporary password, New password (10 or more characters), New password again, each with an eye button. Yellow button "Save password".
```

## Prompt 2: Mareez ka Home aur Visits

```text
Add the signed-in patient screens to the MediNest app, using the same design system. Bottom tab bar with 4 tabs: Home, Visits, My record, Account.

1. Patient home: greeting "Assalam-o-Alaikum, Saima". A mint highlight card "Your next visit" with date and time, reason, service, and the staff member's name and role. Below it a white card "Your last visit" with Seen by, For and When, and a link "Read the visit report". Then a full-width button "Call MediNest".

2. Visits: two segments, "Coming up" and "Past". A list of visit cards with date and time, status label (Scheduled, Completed or Cancelled), reason in bold, service, and staff name and role.

3. Visit report: opened from a completed visit. Date and time, status, reason, service, staff name and role. Then two reading sections with comfortable text: "Findings" and "Advice". Read only.

4. Patient home when there are no visits: the highlight card says "No visits are scheduled. Call us to arrange one." and the last visit card says "You have no completed visits yet."
```

## Prompt 3: Mareez ka record aur Account

```text
Add the last two patient tabs to the MediNest app, using the same design system.

1. My record: read only. First card "Medical history" with Allergies in red text, then Medical conditions, then Current medicines. Second card "My details" with Phone, Date of birth, Gender, Blood group, Address and Emergency contact. Each item is a small grey label above a bold value. Empty items say "Not recorded". At the bottom: "Something wrong? Contact us and we will correct it."

2. Account: name, email, then a simple list: Change password, Privacy policy, Help and contact, Ask to delete my account. A separate "Log out" button at the bottom.

3. Ask to delete my account: explain in two short sentences that MediNest will contact the person, and that some medical records may have to be kept by law. Button "Send request" and a text link "Keep my account".
```

## Prompt 4: Nurse aur doosre staff ke screens

```text
Add the care staff screens to the MediNest app, using the same design system. Staff are nurses, caregivers, therapists and doctors. They use the app standing up, often with one hand, so keep it quick to scan. Bottom tab bar with 3 tabs: My visits, Patients, Account.

1. My visits: heading "My visits". Groups in this order: "Overdue", "Today", "Coming up". Each visit card shows time, patient name, reason, service and address, with two buttons: "Call" and "Directions". Overdue cards carry the word "Overdue" as well as a colour.

2. Patients: a search field and a list of the staff member's own patients. Each row shows name, last visit date and reason.

3. Patient details for staff: patient name at the top, with Call and Directions buttons. If allergies are recorded, show them in a red-outlined card first. Then Medical conditions, Current medicines, Blood group, Emergency contact. Then "Visit history" as visit cards that open the full report.

4. My visits when empty: "You have no scheduled visits."
```

## Prompt 5: Visit complete karna

```text
Add the flow a nurse uses to complete a visit in the MediNest app, using the same design system.

1. Visit details: patient name, date and time, reason, service, address, Call and Directions buttons, and recorded allergies in red. Yellow button at the bottom: "Complete visit".

2. Complete visit: two large text areas. "What you found and did" is required. "Advice for the patient (optional)" is not. A note says "The patient can read both of these." Yellow button "Save visit record". Show the screen with the keyboard open and the button still visible above it.

3. Confirm: a bottom sheet with "Save this visit record?" and "Only an admin can reopen it." Buttons "Save record" and "Keep editing".

4. Not sent: the same form with the message "This was not saved because there is no internet. What you wrote is still here." and a button "Try again".
```

## Prompt 6: Care ki darkhwast, bina login

```text
Add the "Get care" request to the MediNest app, using the same design system. It works without logging in. Split it into 3 short steps with a progress line that says "Step 1 of 3".

1. What you need: "Why are you seeking care support?" as a single choice list: Post-hospital discharge; Home helper is unavailable; Family caregiver is unavailable (work, travel); Family caregiver needs a break; Long-term care for an older adult; Therapy or rehabilitation; Other. Then "What type of care are you interested in?" as multiple choice: Personal Care, Nursing, Physiotherapy, Speech Therapy, Occupational Therapy, Severe Disability Assessment. Button "Continue".

2. When to call: "When is a good time to call you?" as multiple choice: 9am - 12pm, 12pm - 3pm, 3pm - 6pm. Button "Continue".

3. Your details: First name, Last name (optional), Email, Phone. A line with a link to the privacy policy. Button "Send request".

4. Sent: "Thank you. Your request is saved, and a Care Advisor will call you back. A callback does not book a visit or create a charge." Button "Done".
```

## Prompt 7: Doosri release, booking aur notifications

Yeh screens abhi sirf plan ke liye hain. Inhein app mein tab dalein jab in ka backend ban jaye.

```text
Add these future screens to the MediNest app, using the same design system.

1. Ask for a visit: a signed-in patient chooses a service, the reason, a preferred date and a part of the day (morning, afternoon, evening), and can add a note. Button "Send request". Say clearly that MediNest will confirm the time and the staff member.

2. Request sent: status "Waiting for MediNest to confirm", with the details and a "Cancel request" link.

3. Notifications: a list such as "Your visit on Tue 12 Jan at 3:00 PM is confirmed" and "Your visit report is ready". Never show medical details in a notification.

4. Change a visit: ask for a new day and part of the day, with a short reason. Button "Ask to change".
```

---

## Design theek karwane ke jumle

```text
Keep the layout. Make the body text 17px and every tap target at least 48px high.
```
```text
Use only one yellow button on this screen. Turn the other buttons into outlined buttons.
```
```text
Replace the white text on light teal with dark navy, or use the darker teal #14808A behind it.
```
```text
Remove the ratings, prices and statistics. MediNest does not have this data.
```
```text
Show this screen at 360px wide with a long patient name and a two-line address. Nothing may be cut off.
```
```text
Show the loading, empty and no-internet versions of this screen.
```

## Design pasand karne se pehle dekhein

- [ ] Har screen par sirf ek peela button hai
- [ ] Halke teal par safed likhai nahi hai
- [ ] Koi farzi rating, price ya award nahi hai
- [ ] Allergies laal rang mein aur upar hain
- [ ] Har screen mein sirf woh maloomat hai jo prompt mein likhi hai
- [ ] Empty, error aur no-internet wale screens bhi bane hain

## Stitch ke baad mujhe kya dena hai

Screens ko export karke `app-design/screens` folder mein rakh dein. HTML aur tasveer dono hon to behtar hai. Phir mujhe likhein: **"Screens aa gaye, app banana shuru karo."** Stitch ka code web ka hota hai, is liye main usay design ke taur par istemal karke app ka asli code likhunga.
