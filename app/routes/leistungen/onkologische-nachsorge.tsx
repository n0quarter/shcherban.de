import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/onkologische-nachsorge"

const { title, teaser } = services["onkologische-nachsorge"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Oncology() {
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
        Nach Brustkrebs oder einer gynäkologischen Krebserkrankung begleiten wir
        Sie mit regelmäßigen Nachsorgeuntersuchungen.
      </p>
      <h2>Wie läuft ein Nachsorgetermin ab?</h2>
      <p>
        Zu Beginn sprechen wir darüber, wie es Ihnen seit dem letzten Termin
        ergangen ist. Haben Sie körperliche Veränderungen bemerkt? Gibt es
        Beschwerden, die Sie noch auf die Behandlung zurückführen oder die neu
        hinzugekommen sind?
      </p>
      <p>
        Welche Untersuchungen anstehen und in welchen Abständen wir Sie sehen,
        richtet sich nach Ihrer Erkrankung, der bisherigen Behandlung und Ihrem
        Nachsorgeplan. Wir erklären Ihnen die Befunde und besprechen, wie es
        weitergeht.
      </p>
      <h2>Was Sie im Alltag beschäftigt</h2>
      <p>
        Dabei ist Raum für Ihre Fragen zu Therapiefolgen, Sexualität und Alltag.
      </p>
      <p>
        Vielleicht fühlen Sie sich noch oft erschöpft, haben Schmerzen beim
        Geschlechtsverkehr oder machen sich Sorgen, dass die Erkrankung
        zurückkehren könnte. Wir können gemeinsam überlegen, welche
        Unterstützung Sie gerade brauchen.
      </p>
      <p>
        Wenn Sie zwischen zwei Terminen neue Beschwerden bemerken, melden Sie
        sich bitte bei uns, auch wenn der nächste Nachsorgetermin noch einige
        Zeit entfernt ist.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        After breast or gynaecological cancer, we provide regular follow-up
        examinations.
      </p>
      <h2>What happens at a follow-up appointment?</h2>
      <p>
        We start by asking how you have been since your last visit. Have you
        noticed any physical changes, lingering effects of treatment or new
        symptoms?
      </p>
      <p>
        The examinations you need and how often we see you depend on the type of
        cancer, your treatment and your follow-up plan. We explain your results
        and discuss what happens next.
      </p>
      <h2>Life after treatment</h2>
      <p>
        You can talk to us about the effects of treatment, sex and day-to-day
        life. You might still feel exhausted, have pain during sex or worry
        about the cancer returning. Together, we can consider what support you
        need.
      </p>
      <p>
        Please contact us if you notice new symptoms between visits, even if
        your next appointment is some time away.
      </p>
    </>
  )
}
