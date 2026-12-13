import { ArrowRightIcon, CalendarCheckIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "react-router"

import { DoctolibLogo } from "~/components/doctolib-logo"
import { PhotoGallery } from "~/components/photo-gallery"
import { SectionDivider } from "~/components/section-divider"
import { ServiceCards } from "~/components/service-cards"
import { buttonVariants } from "~/components/ui/button"
import { localizedPath, useLang, type Lang } from "~/lib/i18n"
import { bookingLabel, practice } from "~/lib/practice"
import { pageMeta } from "~/lib/seo"
import { cn } from "~/lib/utils"
import type { Route } from "./+types/home"

const title = {
  de: "Frauenarztpraxis Ganna Shcherban in Berlin-Friedrichshain",
  en: "Ganna Shcherban’s gynaecological practice in Berlin-Friedrichshain",
}
const description = {
  de: "Ganna Shcherban, Fachärztin für Gynäkologie und Geburtshilfe in Berlin-Friedrichshain. Lernen Sie unser Praxisteam und unsere Leistungen kennen.",
  en: "Ganna Shcherban, specialist in gynaecology and obstetrics in Berlin-Friedrichshain. Meet our team and explore our services.",
}

export const meta = ({ location }: Route.MetaArgs) => pageMeta(location.pathname, title, description)

const text = {
  de: {
    heading: ["Frauenarztpraxis ", "Ganna Shcherban", " in Berlin-Friedrichshain"],
    doctorRole: "Fachärztin für Gynäkologie und Geburtshilfe",
    servicesHeading: "Unsere Leistungen",
    allServices: "Alle Leistungen",
    practiceHeading: "Ein Blick in die Praxis",
    practiceTour: "Rundgang durch die Praxis",
    photos: [
      { src: "/images/praxis-27.jpg", caption: "Der helle Wartebereich" },
      { src: "/images/praxis-17.jpg", caption: "Die Rezeption" },
      { src: "/images/praxis-20.jpg", caption: "Ultraschall SAMSUNG HS50" },
      { src: "/images/praxis-13.jpg", caption: "Das Arztzimmer" },
      { src: "/images/praxis-23.jpg", caption: "Kolposkop" },
    ],
  },
  en: {
    heading: ["Gynaecological practice ", "Ganna Shcherban", " in Berlin-Friedrichshain"],
    doctorRole: "Specialist in gynaecology and obstetrics",
    servicesHeading: "Our services",
    allServices: "All services",
    practiceHeading: "Inside our practice",
    practiceTour: "Tour the practice",
    photos: [
      { src: "/images/praxis-27.jpg", caption: "The bright waiting area" },
      { src: "/images/praxis-17.jpg", caption: "The reception" },
      { src: "/images/praxis-20.jpg", caption: "SAMSUNG HS50 ultrasound" },
      { src: "/images/praxis-13.jpg", caption: "The consultation room" },
      { src: "/images/praxis-23.jpg", caption: "Colposcope" },
    ],
  },
}

export default function Home() {
  const lang = useLang()
  const t = text[lang]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-clip">
        <div className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-linear-to-b from-tint to-transparent" />
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:items-start px-4 pt-8 pb-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:gap-14 lg:pt-12 lg:pb-24">
          <div className="min-w-0">
            <h1 className="font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-semibold tracking-tight text-balance text-ink">
              {t.heading[0]}
              <span className="text-primary">{t.heading[1]}</span>
              {t.heading[2]}
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-ink">
              <WelcomeLetter lang={lang} />
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={practice.bookingUrl} target="_blank" rel="noopener" className={buttonVariants({ size: "lg", className: "h-12 gap-2.5 px-6 text-base" })}>
                <CalendarCheckIcon /> {bookingLabel[lang]}
                <DoctolibLogo className="h-[15px]" />
              </a>
              <Link to={localizedPath(lang, "/leistungen/")} className={buttonVariants({ variant: "outline", size: "lg", className: "h-12 bg-background px-6 text-base" })}>
                {t.allServices}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:sticky md:top-8 md:max-w-none">
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.5rem] bg-primary/10" />
            <img
              src="/images/ganna-portrait.jpg"
              alt="Ganna Shcherban"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-xl shadow-primary/10"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border bg-background/95 p-4 shadow-lg backdrop-blur sm:left-auto sm:right-4 sm:w-72 lg:-right-6">
              <p className="font-heading text-lg font-semibold">{practice.doctor}</p>
              <p className="text-sm text-muted-foreground">{t.doctorRole}</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
        <SectionHeading heading={t.servicesHeading} />
        <ServiceCards className="mt-12" />
      </section>

      <SectionDivider />

      {/* Practice photos */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
        <SectionHeading heading={t.practiceHeading}>
          <MoreLink to={localizedPath(lang, "/praxis/")}>{t.practiceTour}</MoreLink>
        </SectionHeading>
        <div className="mt-12">
          <PhotoGallery photos={t.photos} />
        </div>
      </section>
    </>
  )
}

function SectionHeading({ heading, children }: { heading: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl lg:text-[2.125rem]">{heading}</h2>
      {children}
    </div>
  )
}

function MoreLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <Link to={to} className={cn("group inline-flex items-center gap-2 font-semibold text-primary", className)}>
      {children}
      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

function WelcomeLetter({ lang }: { lang: Lang }) {
  if (lang === "en") {
    return (
      <>
        <p>Welcome to my practice!</p>
        <p>
          I’m <strong>Ganna Shcherban</strong>, a specialist in gynaecology and obstetrics. I began my medical career
          in Ukraine in 2006 and later worked in hospitals and medical practices in Germany. Since 2023, I’ve run
          my own practice in Berlin-Friedrichshain.
        </p>
        <p>My team and I offer the full range of outpatient gynaecological and antenatal care.</p>
        <p>
          For me, modern medicine means combining current scientific evidence with my clinical experience and
          your personal preferences. I explain your results and discuss which treatment best suits your situation.
        </p>
        <p>
          My medical assistants, <strong>Jessica Richter</strong> and <strong>Sabine Lüdecke</strong>, are there
          to support you and answer your questions from the time you arrive through to your examination.
        </p>
      </>
    )
  }
  return (
    <>
      <p>Herzlich willkommen in meiner Praxis!</p>
      <p>
        Ich bin <strong>Ganna Shcherban</strong>, Fachärztin für Gynäkologie und
        Geburtshilfe. Meine ärztliche Laufbahn begann 2006 in der Ukraine. Später
        arbeitete ich in Kliniken und Praxen in Deutschland. Seit 2023 führe ich
        meine eigene Praxis in Berlin-Friedrichshain.
      </p>
      <p>
        Mein Team und ich bieten Ihnen das gesamte Spektrum der ambulanten
        Frauenheilkunde und Schwangerschaftsbetreuung.
      </p>
      <p>
        Moderne Medizin bedeutet für mich, aktuelle wissenschaftliche Erkenntnisse
        mit meiner ärztlichen Erfahrung und Ihren persönlichen Wünschen zu
        verbinden. Ich erkläre Ihnen Ihre Befunde und bespreche mit Ihnen, welche
        Behandlung zu Ihrer Situation passt.
      </p>
      <p>
        Meine medizinischen Fachangestellten <strong>Jessica Richter</strong> und{" "}
        <strong>Sabine Lüdecke</strong> begleiten Sie von der Anmeldung bis zur
        Untersuchung und sind für Ihre Fragen da.
      </p>
    </>
  )
}
