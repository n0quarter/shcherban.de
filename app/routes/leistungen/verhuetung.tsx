import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/verhuetung"

const { title, teaser } = services["verhuetung"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Contraception() {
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
        Möchten Sie ohne Hormone verhüten? Suchen Sie eine Methode, an die Sie
        im Alltag möglichst selten denken müssen? Oder möchten Sie wechseln,
        weil Sie Ihr bisheriges Verhütungsmittel nicht gut vertragen?
      </p>
      <h2>Welche Möglichkeiten habe ich?</h2>
      <p>
        Gemeinsam grenzen wir die Auswahl ein. Dazu besprechen wir, was Ihnen
        bei der Verhütung besonders wichtig ist und welche Erfahrungen Sie
        bisher gemacht haben.
      </p>
      <p>
        Wir vergleichen mit Ihnen zum Beispiel Pille, Vaginalring, Kondom,
        Hormon- und Kupferspirale. Dabei geht es darum, wie zuverlässig die
        jeweilige Methode im Alltag ist, wie sie angewendet wird und wie sie
        sich auf Ihre Blutung auswirken kann.
      </p>
      <p>
        Anhand Ihrer Krankengeschichte prüfen wir, ob gesundheitliche Gründe
        gegen eine bestimmte Methode sprechen. Wir besprechen mögliche
        Nebenwirkungen und erklären, welche Kontrollen sinnvoll sind.
      </p>
      <h2>Wenn Sie sich für eine Spirale interessieren</h2>
      <p>
        Wir erklären Ihnen vorab, wie das Einlegen abläuft, welche Beschwerden
        auftreten können und wie sich Schmerzen lindern lassen. Auch wenn Sie
        eine Spirale entfernen lassen möchten, können Sie sich an uns wenden.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        Would you prefer a hormone-free method? Would you like contraception you
        rarely need to think about? Or are you having side effects and
        considering a change?
      </p>
      <h2>What are my options?</h2>
      <p>
        We start with what matters most to you and your experience of
        contraception so far.
      </p>
      <p>
        We can compare the pill, vaginal ring, condoms and hormonal or copper
        coils. We discuss how reliable each method is in everyday use, how to
        use it and how it might affect your periods.
      </p>
      <p>
        We review your medical history to see whether any options are unsuitable
        for you, explain possible side effects and discuss follow-up checks.
      </p>
      <h2>If you are considering a coil</h2>
      <p>
        We explain how a coil is fitted, what discomfort you might experience
        and how pain can be managed. You can also come to us to have a coil
        removed.
      </p>
    </>
  )
}
