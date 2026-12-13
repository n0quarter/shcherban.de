import {
  ActivityIcon,
  BabyIcon,
  ClipboardPlusIcon,
  DropletsIcon,
  Flower2Icon,
  HeartHandshakeIcon,
  MicroscopeIcon,
  PillIcon,
  RibbonIcon,
  ScaleIcon,
  SunIcon,
} from "lucide-react"

export const services = {
  krebsvorsorge: {
    icon: MicroscopeIcon,
    title: {
      de: "Vorsorge und Früherkennung",
      en: "Preventive care and screening",
    },
    teaser: {
      de: "Krebsfrüherkennung, Impfungen und gynäkologischer Check-up.",
      en: "Cancer screening, vaccinations and gynaecological check-ups.",
    },
  },
  schwangerenbetreuung: {
    icon: BabyIcon,
    title: {
      de: "Schwangerschaft und Mutterschaftsvorsorge",
      en: "Pregnancy and antenatal care",
    },
    teaser: {
      de: "Persönliche Begleitung vom positiven Test bis zur Geburt.",
      en: "Care from your first positive pregnancy test through to birth.",
    },
  },
  kinderwunsch: {
    icon: HeartHandshakeIcon,
    title: {
      de: "Kinderwunsch und Familienplanung",
      en: "Fertility and family planning",
    },
    teaser: {
      de: "Vorbereitung auf eine Schwangerschaft, erste Untersuchungen und Beratung zu Social Freezing.",
      en: "Planning a pregnancy, fertility investigations and advice on egg freezing.",
    },
  },
  "maedchen-sprechstunde": {
    icon: Flower2Icon,
    title: { de: "Teenagersprechstunde", en: "Teen clinic" },
    teaser: {
      de: "Dein erster Besuch und deine Fragen zu Periode, Verhütung und Sexualität.",
      en: "Your first visit and your questions about periods, contraception and sex.",
    },
  },
  verhuetung: {
    icon: PillIcon,
    title: { de: "Verhütungsberatung", en: "Contraception" },
    teaser: {
      de: "Welche Methode passt zu Ihnen? Wir vergleichen hormonelle und hormonfreie Möglichkeiten.",
      en: "Explore hormonal and non-hormonal methods to find one that suits you.",
    },
  },
  wechseljahre: {
    icon: SunIcon,
    title: {
      de: "Perimenopause und Menopause",
      en: "Perimenopause and menopause",
    },
    teaser: {
      de: "Beratung bei Hitzewallungen, Schlafstörungen und Zyklusveränderungen.",
      en: "Advice on hot flushes, sleep problems and changes in your cycle.",
    },
  },
  hormonsprechstunde: {
    icon: ActivityIcon,
    title: {
      de: "Hormon- und Endometriosesprechstunde",
      en: "Hormones and endometriosis",
    },
    teaser: {
      de: "Abklärung von Zyklusstörungen, starken Regelschmerzen und chronischen Unterbauchschmerzen.",
      en: "Assessment of irregular periods, severe period pain and persistent pelvic pain.",
    },
  },
  "inkontinenz-senkungbeschwerden": {
    icon: DropletsIcon,
    title: { de: "Beckenboden und Blase", en: "Pelvic floor and bladder" },
    teaser: {
      de: "Beratung bei Blasenschwäche, starkem Harndrang oder einer Senkung.",
      en: "Advice on bladder leakage, urinary urgency and pelvic organ prolapse.",
    },
  },
  "onkologische-nachsorge": {
    icon: RibbonIcon,
    title: { de: "Onkologische Nachsorge", en: "Cancer follow-up care" },
    teaser: {
      de: "Regelmäßige Nachsorge nach Brustkrebs oder einer gynäkologischen Krebserkrankung.",
      en: "Regular follow-up after breast or gynaecological cancer.",
    },
  },
  "metabolische-sprechstunde": {
    icon: ScaleIcon,
    title: { de: "Metabolische Sprechstunde", en: "Metabolic health" },
    teaser: {
      de: "Ärztliche Begleitung bei der Gewichtsabnahme und Beratung zu Medikamenten.",
      en: "Medical support for weight loss and advice on medication.",
    },
  },
  "igel-leistungen": {
    icon: ClipboardPlusIcon,
    title: {
      de: "Zusatzleistungen und Privatsprechstunde",
      en: "Additional services and private consultations",
    },
    teaser: {
      de: "Individuelle Gesundheitsleistungen (IGeL) und ausführliche Beratung für Selbstzahlerinnen.",
      en: "Additional tests and in-depth consultations for self-paying patients.",
    },
  },
}
