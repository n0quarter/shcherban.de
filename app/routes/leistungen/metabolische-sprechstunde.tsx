import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/metabolische-sprechstunde"

const { title, teaser } = services["metabolische-sprechstunde"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Metabolism() {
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
        Wir begleiten Sie ärztlich bei der Gewichtsabnahme. Gemeinsam prüfen
        wir, ob eine medikamentöse Behandlung für Sie infrage kommt.
      </p>
      <h2>Worum geht es beim ersten Termin?</h2>
      <p>
        Wir sprechen darüber, wie sich Ihr Gewicht im Laufe der Zeit verändert
        hat und was Sie bisher ausprobiert haben. Was hat Ihnen geholfen? Was
        war im Alltag schwer umzusetzen? Auch Vorerkrankungen und Medikamente,
        die Sie regelmäßig einnehmen, sind für die ärztliche Einschätzung
        wichtig.
      </p>
      <p>
        Wir vereinbaren mit Ihnen ein Ziel, das zu Ihrer gesundheitlichen
        Situation passt. Wenn Sie eine medikamentöse Behandlung erwägen,
        besprechen wir die zu erwartende Wirkung, mögliche Nebenwirkungen und
        Alternativen.
      </p>
      <h2>Wie beurteilen wir den Verlauf?</h2>
      <p>Im Verlauf besprechen wir Wirkung und Verträglichkeit.</p>
      <p>
        Die Waage allein zeigt nicht, wie sich Ihr Körper verändert. Eine
        ergänzende bioelektrische Impedanzanalyse (BIA) hilft uns, den Anteil
        von Fett- und Muskelmasse abzuschätzen. Wir ordnen die Messwerte
        gemeinsam mit Ihnen ein und besprechen, ob wir die Behandlung anpassen
        sollten.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        Ausführliche Beratung als Privatsprechstunde
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        We offer medical support for weight loss and assess with you whether
        medication may be appropriate.
      </p>
      <h2>Your first visit</h2>
      <p>
        We discuss how your weight has changed over time and what you have
        tried. What helped? What was difficult to maintain? Your medical history
        and any regular medication are also important.
      </p>
      <p>
        We agree on a goal that suits your health needs. If you are considering
        medication, we explain the likely effects, possible side effects and
        alternatives.
      </p>
      <h2>How do we track progress?</h2>
      <p>
        We discuss how well the treatment is working and how you are tolerating
        it.
      </p>
      <p>
        Weight alone tells only part of the story. Bioelectrical impedance
        analysis (BIA) can help us estimate your body fat and muscle mass. We
        review these measurements together and discuss whether to adjust your
        treatment.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        In-depth advice is available in a private consultation.
      </p>
    </>
  )
}
