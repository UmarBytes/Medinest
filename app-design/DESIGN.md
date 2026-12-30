---
version: alpha
name: MediNest
description: Mobile app for home care in Lahore, used by patients, their families and care staff.
colors:
  primary: "#14808A"
  on-primary: "#FFFFFF"
  accent: "#F8B63C"
  on-accent: "#000000"
  brand: "#32BDC7"
  mint: "#DBF6F8"
  heading: "#22234E"
  text: "#4A4A4A"
  text-soft: "#5F5F72"
  background: "#F6F6F8"
  surface: "#FFFFFF"
  border: "#DADAE2"
  field-border: "#737373"
  danger: "#B91C1C"
  scheduled-bg: "#FDEBC6"
  scheduled-text: "#7A5000"
  completed-bg: "#D6F5E2"
  completed-text: "#1B6B3C"
  cancelled-bg: "#E5E5E5"
  cancelled-text: "#404040"
typography:
  title:
    fontFamily: Figtree
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
  section:
    fontFamily: Figtree
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
  body:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: 400
    lineHeight: 25px
  label:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  small:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
rounded:
  field: 8px
  card: 16px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 56px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 48px
  app-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.section}"
    height: 56px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: 16px
  highlight-card:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.heading}"
    rounded: "{rounded.card}"
    padding: 16px
  text-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    height: 52px
  status-scheduled:
    backgroundColor: "{colors.scheduled-bg}"
    textColor: "{colors.scheduled-text}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
  status-completed:
    backgroundColor: "{colors.completed-bg}"
    textColor: "{colors.completed-text}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
  status-cancelled:
    backgroundColor: "{colors.cancelled-bg}"
    textColor: "{colors.cancelled-text}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
---

## Overview

MediNest arranges home care, nursing and therapy in Lahore. The app is for older patients, relatives who look after them, and nurses, caregivers, therapists and doctors on visits.

It should feel calm, warm and clear, like a kind nurse explaining what happens next. Many users are over 60 or in a hurry, so each screen has one main job, large text and plain words. It continues the MediNest website: teal, soft white cards, yellow pill buttons and friendly flat illustrations.

## Colors

- **Primary (#14808A):** app bar, links, icons and the selected tab. White text is readable on it.
- **Accent (#F8B63C):** the one main button on a screen, always with black text.
- **Brand (#32BDC7):** illustration backgrounds and large shapes only. Never put white text on it, because the contrast is too low.
- **Mint (#DBF6F8):** the one highlighted card on a screen, such as the next visit.
- **Heading (#22234E):** headings and important values.
- **Background (#F6F6F8) and surface (#FFFFFF):** the page and the cards on it.
- **Danger (#B91C1C):** errors and recorded allergies.

Status is always shown with a word as well as a colour: Scheduled, Completed or Cancelled.

## Typography

Figtree throughout. Body text is 17px, and nothing is smaller than 14px. Use sentence case everywhere, never all capitals. Text must still fit when the phone's text size is increased.

## Layout

Design for a phone 390px wide, and check at 360px. Side margins are 16px, with 16px between cards and 24px between sections. One column only. Put the main button at the bottom, within reach of the thumb. Every tap target is at least 48px high. Respect the safe areas at the top and bottom.

## Elevation & Depth

Cards have one soft shadow: 0 2px 6px at 10% black. Buttons and fields have no shadow.

## Shapes

Buttons and status labels are pills. Cards have 16px corners and fields 8px. The logo is a heart held by two curved lines.

## Motion & Micro-interaction

Only standard screen transitions and a pressed state on buttons. No bouncing, looping or decorative animation.

## Voice & Content Strategy

Short, polite, everyday English. Say what happens next: "A Care Advisor will call you back." Name buttons after their action: "Complete visit", "Call MediNest". Dates look like "Tue 12 Jan, 3:00 PM". Phone numbers start with +92.

## Components

- **Visit card:** date and time, status label, reason for the visit in bold, then the service and the staff member's name and role.
- **Fact row:** small grey label above a bold value. Show "Not recorded" when it is empty.
- **Text field:** label always visible above the field. The error is written below it in red.
- **Password field:** has an eye button to show the password.
- **Bottom tab bar:** three or four tabs, each with an icon and a word.
- **Empty state:** one sentence saying what will appear here. No illustration is needed.

## Do's and Don'ts

- Do keep one yellow button per screen.
- Do show recorded allergies in red, near the top of a patient's record.
- Do use names of different backgrounds common in Pakistan, clearly made up.
- Don't use gradients, glass effects, dark backgrounds or stock photos.
- Don't invent ratings, reviews, statistics, prices, awards or medical advice.
- Don't use a small icon without a word for an important action.
