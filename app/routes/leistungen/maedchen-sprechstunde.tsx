import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/maedchen-sprechstunde"

const { title, teaser } = services["maedchen-sprechstunde"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Teens() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]}>
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>
        Du bist zum ersten Mal in einer Frauenarztpraxis und weißt noch nicht,
        was dich erwartet? Du kannst erst einmal ankommen, dich umsehen und uns
        deine Fragen stellen. Du musst dafür keine Beschwerden haben.
      </p>
      <p>
        Wenn du möchtest, kannst du eine Freundin oder eine andere
        Vertrauensperson mitbringen.
      </p>
      <h2>Deine Periode</h2>
      <p>
        Du fragst dich, warum deine Periode unregelmäßig kommt oder was gegen
        Regelschmerzen helfen kann? Erzähl uns, wie es dir während deiner Tage
        geht.
      </p>
      <p>
        Wenn du wegen der Schmerzen zum Beispiel öfter in der Schule fehlst oder
        nachts aufwachst, ist das für uns wichtig zu wissen.
      </p>
      <h2>Verhütung, die Pille danach und Infektionen</h2>
      <p>
        Wir erklären dir, welche Verhütungsmethoden es gibt und wie du dich vor
        sexuell übertragbaren Infektionen schützen kannst. Auch wenn du unsicher
        bist, ob ein Test sinnvoll ist, kannst du uns fragen.
      </p>
      <p>
        Bei einer Verhütungspanne zählt die Zeit. Wenn du die Pille danach
        brauchst, kannst du dich direkt in einer Apotheke beraten lassen.
      </p>
      <h2>Muss ich gleich untersucht werden?</h2>
      <p>
        Oft reicht beim ersten Besuch ein Gespräch. Wenn eine Untersuchung
        sinnvoll ist, erklären wir dir vorher, warum wir sie vorschlagen und wie
        sie abläuft. Du kannst jederzeit nachfragen oder um eine Pause bitten.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        Coming to a gynaecology practice for the first time? You can take a look
        around, get to know us and ask questions. You don’t need to have
        symptoms to come in.
      </p>
      <p>You’re welcome to bring a friend or someone else you trust.</p>
      <h2>Your period</h2>
      <p>
        Wondering why your periods are irregular or what can help with cramps?
        Tell us how you feel during your period. It’s helpful to know if pain is
        keeping you awake or making you miss school.
      </p>
      <h2>Contraception, emergency contraception and infections</h2>
      <p>
        We can explain your options and how to protect yourself against sexually
        transmitted infections. If you’re unsure whether you need a test, ask
        us.
      </p>
      <p>
        If contraception fails, time matters. You can go straight to a pharmacy
        for advice about the morning-after pill.
      </p>
      <h2>Will I need an examination?</h2>
      <p>
        Often, a conversation is enough for the first visit. If we suggest an
        examination, we’ll explain why and what it involves first. You can ask
        questions or request a break at any time.
      </p>
    </>
  )
}
