import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/igel-leistungen"

const { title, teaser } = services["igel-leistungen"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Extras() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]} image="/images/praxis-22.jpg">
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>
        Sie möchten eine bestimmte Untersuchung ergänzen oder sich zu einem
        Thema ausführlich beraten lassen? Hier finden Sie die einzelnen
        Leistungen und die Schwerpunkte unserer Privatsprechstunde.
      </p>
      <h2>Individuelle Gesundheitsleistungen (IGeL)</h2>
      <p>
        IGeL sind Leistungen, die Sie selbst bezahlen. Ob die gesetzliche
        Krankenkasse eine bestimmte Untersuchung übernimmt, kann davon abhängen,
        aus welchem medizinischen Grund sie durchgeführt wird.
      </p>
      <ul>
        <li>Vaginaler Ultraschall</li>
        <li>Brustultraschall</li>
        <li>Ergänzende Ultraschalluntersuchungen in der Schwangerschaft</li>
        <li>Einlage und Entfernung der Spirale</li>
        <li>Ergänzende Laboruntersuchungen</li>
        <li>Tests auf sexuell übertragbare Infektionen (STI)</li>
        <li>Körperanalyse (BIA)</li>
      </ul>
      <p>
        Vor Ihrer Entscheidung besprechen wir, welche Frage die Untersuchung
        beantworten kann, welchen Nutzen und welche Nachteile sie haben kann und
        welche Kosten für Sie entstehen.
      </p>
      <h2 className="rounded-2xl bg-tint p-4 font-medium text-ink">
        Privatsprechstunde · Ausführliche Beratung für Selbstzahlerinnen
      </h2>
      <ul>
        <li>Allgemeine gynäkologische Beratung und Untersuchung</li>
        <li>Hormon- und Endometriosesprechstunde</li>
        <li>Sprechstunde für Perimenopause und Menopause</li>
        <li>Metabolische Sprechstunde</li>
      </ul>
      <p>
        Wenn Sie uns bei der Terminvereinbarung kurz sagen, welches Anliegen Sie
        haben, können wir mit Ihnen den passenden Termin auswählen.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        Would you like an additional examination or more time to discuss a
        specific concern? Here are the services and private appointments we
        offer.
      </p>
      <h2>Individual health services (IGeL)</h2>
      <p>
        You pay for these services yourself. Whether statutory health insurance
        covers a particular examination may depend on the medical reason for it.
      </p>
      <ul>
        <li>Transvaginal ultrasound</li>
        <li>Breast ultrasound</li>
        <li>Additional ultrasound scans during pregnancy</li>
        <li>Coil fitting and removal</li>
        <li>Additional laboratory tests</li>
        <li>Tests for sexually transmitted infections (STIs)</li>
        <li>Body composition analysis (BIA)</li>
      </ul>
      <p>
        Before you decide, we explain what the examination can tell you, its
        potential benefits and drawbacks, and what it will cost.
      </p>
      <h2>Private consultations for self-paying patients</h2>
      <ul>
        <li>General gynaecological advice and examination</li>
        <li>Hormones and endometriosis</li>
        <li>Perimenopause and menopause</li>
        <li>Metabolic health</li>
      </ul>
      <p>
        When booking, please let us know briefly what you would like to discuss
        so we can help you choose the right appointment.
      </p>
    </>
  )
}
