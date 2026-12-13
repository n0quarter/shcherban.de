// What each UI-kit category means for the live site today. Keep this up to date when decisions are applied.
export type CategoryStatus = { state: "live" | "partial" | "idea"; detail: string }

export const categoryStatus: Record<string, CategoryStatus> = {
  "colour-system": {
    state: "partial",
    detail:
      "The two brand colours, navy, pale blue and the button/link contrasts are live. Body text uses blue-grey #414B5B. Secondary footer text uses white at 80%. The tonal scales are reference only.",
  },
  palette: { state: "partial", detail: "A is the live palette. B–E are ideas." },
  typography: {
    state: "partial",
    detail: "These are the main sizes in use. Body copy is 18 px. Labels, captions and teasers use smaller sizes.",
  },
  diamond: {
    state: "partial",
    detail: "E marks CV headings and backs team avatars. A sharp blue diamond marks lists. Larger diamonds appear on Kontakt and in the footer.",
  },
  star: { state: "idea", detail: "Stars appear in the logo only. A, B and D are approved for occasional use." },
  eyebrow: {
    state: "idea",
    detail: "No section eyebrows. The footer uses regular text. The Kontakt nameplate retains its uppercase practice label.",
  },
  "title-accent": { state: "partial", detail: "A is live on the Startseite headline. B, C, D are ideas." },
  divider: { state: "partial", detail: "A separates page sections. E separates CV entries on Praxisteam." },
  bullets: {
    state: "partial",
    detail: "B (small sharp blue diamond) is live on Vorsorge und Früherkennung, Zusatzleistungen und Privatsprechstunde and Datenschutz. A, C, D, E are ideas.",
  },
  "icon-container": {
    state: "partial",
    detail: "A is used on service cards. B, C, D, E are ideas.",
  },
  "photo-frame": {
    state: "partial",
    detail: "Three frames are live: A (Startseite portrait), D (Praxis, Leistungen, Praxisteam and Kontakt, with 24 px corners) and E (team avatars). B, C and the deeper-blue versions of A (F–I) are ideas.",
  },
  panel: {
    state: "partial",
    detail: "A and B are used for cards, C for the footer and E for Kontakt. D is an idea.",
  },
  background: { state: "partial", detail: "Only A (plain colour blocks) is live. All textures are ideas." },
  "section-title": { state: "partial", detail: "A links to the practice tour. The services heading stands alone. B–E are ideas." },
  quote: { state: "idea", detail: "No quotes on the site yet." },
  "logo-ornament": {
    state: "partial",
    detail: "E is used on Kontakt. The footer uses a diamond without stars (panel C).",
  },
  hover: {
    state: "partial",
    detail: "B lifts service cards by 4 px and moves the arrow right. Reduced motion keeps the shadow only. Other small hovers are live too: photo zoom, arrow nudge, footer underline, blue nav text. A, C, D are ideas.",
  },
  header: { state: "live", detail: "Describes today's header on all pages: always large, not sticky." },
  buttons: { state: "live", detail: "All shown buttons and links are live." },
}
