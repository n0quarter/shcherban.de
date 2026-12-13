import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/schwangerenbetreuung"

const { title, teaser } = services["schwangerenbetreuung"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Pregnancy() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]} image="/images/praxis-28.jpg">
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>
        Vom positiven Schwangerschaftstest bis zur Geburt begleiten wir Sie
        persönlich. In unserer Praxis erhalten Sie alle regulären
        Vorsorgeuntersuchungen nach den Mutterschafts-Richtlinien.
      </p>
      <h2>Der erste Termin</h2>
      <p>
        Wir sprechen über Ihre Gesundheit, frühere Schwangerschaften und
        Erkrankungen in Ihrer Familie. Zu den ersten Untersuchungen gehören
        Blut- und Urintests. Dabei bestimmen wir unter anderem Ihre Blutgruppe
        und den Rhesusfaktor.
      </p>
      <p>
        Wir tragen die Ergebnisse in Ihren Mutterpass ein und erklären Ihnen,
        wann die nächsten Untersuchungen anstehen. Bringen Sie den Mutterpass
        bitte zu jedem weiteren Termin mit.
      </p>
      <h2>Wie geht es in der Schwangerschaft weiter?</h2>
      <p>
        Bei den Vorsorgeterminen kontrollieren wir regelmäßig Ihren Blutdruck
        und Ihr Gewicht. Wir verfolgen, wie Ihr Kind wächst, und achten im
        Verlauf der Schwangerschaft auf seine Herztöne.
      </p>
      <p>
        Zur regulären Vorsorge gehören drei Basis-Ultraschalluntersuchungen. Wir
        besprechen auch mit Ihnen, wann der Test auf Schwangerschaftsdiabetes
        angeboten wird und welche Fragen Sie dazu haben.
      </p>
      <p>
        Wenn ein Befund weitere Kontrollen erfordert, erklären wir Ihnen den
        Grund und planen die nächsten Schritte mit Ihnen.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        Ergänzend zur regulären Vorsorge bieten wir ausgewählte Labor- und
        Ultraschalluntersuchungen als Selbstzahlerleistungen an.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        From your first positive pregnancy test through to birth, we provide all
        routine antenatal examinations covered by the German maternity care
        guidelines.
      </p>
      <h2>Your first appointment</h2>
      <p>
        We discuss your health, previous pregnancies and family medical history.
        Early checks include blood and urine tests to find out, among other
        things, your blood group and rhesus status.
      </p>
      <p>
        We record the results in your maternity record (Mutterpass) and explain
        when your next appointments are due. Please bring this record to each
        visit.
      </p>
      <h2>What happens as your pregnancy progresses?</h2>
      <p>
        We regularly check your blood pressure and weight, monitor your baby’s
        growth and listen to their heartbeat as the pregnancy progresses.
      </p>
      <p>
        Routine antenatal care includes three basic ultrasound scans. We also
        explain when screening for gestational diabetes is offered and answer
        your questions.
      </p>
      <p>
        If a finding requires further checks, we explain why and plan the next
        steps with you.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        Selected additional laboratory tests and ultrasound scans are available
        on a self-pay basis.
      </p>
    </>
  )
}
