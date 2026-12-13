import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/wechseljahre"

const { title, teaser } = services["wechseljahre"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Menopause() {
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
        Ihre Periode kommt noch, aber die Abstände verändern sich und Sie wachen
        nachts häufig auf? Schon in den Jahren vor der letzten Regelblutung, der
        Perimenopause, können sich die ersten Veränderungen bemerkbar machen.
        Die letzte Regelblutung selbst wird als Menopause bezeichnet.
      </p>
      <h2>Was hat sich für Sie verändert?</h2>
      <p>
        Neben Hitzewallungen und Schlafstörungen können Sie auch
        Stimmungsschwankungen, Konzentrationsprobleme („Brain Fog“),
        Scheidentrockenheit oder Veränderungen Ihres Gewichts ansprechen.
      </p>
      <p>
        Auch Gelenkschmerzen oder eine steife Schulter („Frozen Shoulder“)
        können den Alltag belasten. Wir besprechen, welche Beschwerden mit den
        Wechseljahren zusammenhängen könnten und wann es sinnvoll ist, andere
        Ursachen abzuklären.
      </p>
      <h2>Was kann die Beschwerden lindern?</h2>
      <p>
        Wir beraten Sie zu hormonellen Therapien mit bioidentischen Hormonen und
        zu nicht hormonellen Behandlungsmöglichkeiten.
      </p>
      <p>
        Für die Entscheidung macht es einen Unterschied, ob Sie vor allem unter
        nächtlichen Hitzewallungen leiden oder zum Beispiel Schmerzen beim
        Geschlechtsverkehr durch Scheidentrockenheit haben. Wir gehen mit Ihnen
        durch, welche Behandlung für Ihre Beschwerden geeignet ist und welche
        Vorteile und Risiken sie für Sie hat.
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
        Are your periods becoming less predictable, or are you waking up more
        often at night? These changes can begin in perimenopause, the years
        leading up to your last period. Your final period marks the menopause.
      </p>
      <h2>What has changed for you?</h2>
      <p>
        As well as hot flushes and sleep problems, you may want to discuss mood
        changes, difficulty concentrating (“brain fog”), vaginal dryness or
        changes in weight.
      </p>
      <p>
        Joint pain or a frozen shoulder can also affect your daily life. We
        consider which symptoms may be related to menopause and when to
        investigate other causes.
      </p>
      <h2>What can help?</h2>
      <p>
        We discuss hormone therapy with bioidentical hormones and non-hormonal
        treatments.
      </p>
      <p>
        The best approach depends on what is troubling you most, such as hot
        flushes at night or pain during sex due to vaginal dryness. We explain
        the benefits and risks of the options that suit your circumstances.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        In-depth advice is available in a private consultation.
      </p>
    </>
  )
}
