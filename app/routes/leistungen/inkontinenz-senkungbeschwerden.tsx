import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/inkontinenz-senkungbeschwerden"

const { title, teaser } = services["inkontinenz-senkungbeschwerden"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Bladder() {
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
      <p>Verlieren Sie ungewollt Urin oder spüren Sie Druck nach unten?</p>
      <p>
        Manchmal passiert es beim Husten, Lachen oder Sport. Andere Frauen
        verspüren ganz plötzlich so starken Harndrang, dass sie die Toilette
        kaum rechtzeitig erreichen. Auch ein Fremdkörpergefühl in der Scheide
        oder der Eindruck, die Blase werde nicht ganz leer, kann ein Grund für
        einen Termin sein.
      </p>
      <h2>Wie lassen sich die Beschwerden einordnen?</h2>
      <p>
        Wir fragen, wann die Beschwerden auftreten und was Sie im Alltag
        besonders einschränkt. Bei einer gynäkologischen Untersuchung können wir
        zum Beispiel feststellen, ob sich die Gebärmutter oder die Scheidenwände
        gesenkt haben.
      </p>
      <p>
        Wir klären Ihre Beschwerden ab und beraten Sie zu den
        Behandlungsmöglichkeiten bei Blasenschwäche oder einer Senkung.
      </p>
      <h2>Welche Behandlung passt zu mir?</h2>
      <p>
        Je nach Ursache können gezieltes Beckenbodentraining oder Medikamente
        helfen. Bei einer Senkung kann auch ein Pessar infrage kommen. Das ist
        eine Stütze, die in die Scheide eingesetzt wird.
      </p>
      <p>
        Wir besprechen mit Ihnen, woran Sie eine Besserung im Alltag erkennen
        können und wann eine weitere Abklärung in einer spezialisierten
        Sprechstunde sinnvoll ist.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>Do you leak urine or feel a dragging sensation in your pelvis?</p>
      <p>
        Some people notice leakage when coughing, laughing or exercising. Others
        feel such a sudden urge to urinate that they struggle to reach the
        toilet in time. You may also feel a bulge in your vagina or find that
        your bladder never feels completely empty.
      </p>
      <h2>What could be causing my symptoms?</h2>
      <p>
        We ask when your symptoms occur and how they affect your daily life. A
        pelvic examination can help us check for prolapse of the uterus or
        vaginal walls.
      </p>
      <h2>Which treatments could help?</h2>
      <p>
        Depending on the cause, pelvic floor exercises or medication may help.
        For prolapse, a pessary may be an option. This is a support device
        placed in the vagina.
      </p>
      <p>
        We discuss how to tell if treatment is helping and when a specialist
        assessment might be useful.
      </p>
    </>
  )
}
