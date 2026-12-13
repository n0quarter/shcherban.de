import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/kinderwunsch"

const { title, teaser } = services["kinderwunsch"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Fertility() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]} image="/images/praxis-14.jpg">
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>Wir beraten Sie zur Vorbereitung auf eine Schwangerschaft.</p>
      <p>
        Sie können schon mit Ihren ersten Fragen zu uns kommen. Vielleicht
        möchten Sie wissen, wie sich eine Vorerkrankung auf eine Schwangerschaft
        auswirken könnte oder was Sie bei regelmäßig eingenommenen Medikamenten
        beachten sollten.
      </p>
      <p>
        Wir besprechen mit Ihnen Ihren Impfschutz, Ihre Ernährung und die Frage,
        welche Untersuchungen vor einer Schwangerschaft sinnvoll sind.
      </p>
      <h2>Wenn Sie auf eine Schwangerschaft warten</h2>
      <p>
        Bleibt eine Schwangerschaft aus, klären wir mögliche Ursachen ab und
        besprechen mit Ihnen die nächsten Schritte.
      </p>
      <p>
        Dafür ist wichtig, wie lange Sie schon versuchen, schwanger zu werden,
        wie regelmäßig Ihre Periode kommt und welche Untersuchungen es bisher
        gab. Auch die Frage, ob und wann eine Untersuchung des Partners sinnvoll
        ist, können wir besprechen.
      </p>
      <p>
        Je nach Vorgeschichte kommen ein Ultraschall oder gezielte
        Hormonuntersuchungen infrage.
      </p>
      <h2>Beratung zu Social Freezing</h2>
      <p>
        Sie wünschen sich vielleicht später ein Kind und überlegen,
        unbefruchtete Eizellen einfrieren zu lassen? Wir erklären Ihnen, wie die
        Entnahme und das Einfrieren ablaufen, welche Rolle das Alter dabei
        spielt und warum sich eine spätere Schwangerschaft damit nicht
        garantieren lässt.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        We can help you prepare for pregnancy. You may be wondering how a
        medical condition could affect your pregnancy or what to consider if you
        take regular medication.
      </p>
      <p>
        We discuss your vaccination history, nutrition and any checks that may
        be useful before pregnancy.
      </p>
      <h2>If it is taking time to conceive</h2>
      <p>
        We look into possible causes and discuss the next steps with you. It
        helps to know how long you have been trying, how regular your periods
        are and which tests you have already had.
      </p>
      <p>
        Depending on your circumstances, an ultrasound scan or specific hormone
        tests may be helpful. We can also discuss whether and when your partner
        might need tests.
      </p>
      <h2>Egg freezing</h2>
      <p>
        If you are considering having a child later in life, we can explain how
        eggs are collected and frozen, how age affects your chances of success
        and why freezing eggs cannot guarantee a future pregnancy.
      </p>
    </>
  )
}
