import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/krebsvorsorge"

const { title, teaser } = services["krebsvorsorge"]
const mammography =
  "https://www.g-ba.de/themen/methodenbewertung/erwachsene/krebsfrueherkennung/mammographie-screening/"
const bowelScreening =
  "https://www.g-ba.de/themen/methodenbewertung/erwachsene/krebsfrueherkennung/darmkrebs-screening/"

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(
    location.pathname.replace(
      /\/(impfungen|praeventionsmedizin)\/?$/,
      "/krebsvorsorge/"
    ),
    title,
    teaser
  )

export default function Screening() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]} image="/images/praxis-25.jpg">
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>
        Wie oft ist ein Abstrich nötig? Und wann wird die Brust untersucht? Bei
        der jährlichen Krebsfrüherkennung besprechen wir mit Ihnen, welche
        Untersuchungen in Ihrem Alter vorgesehen sind und was die Ergebnisse für
        Sie bedeuten.
      </p>
      <h2>Jährliche Krebsfrüherkennung</h2>
      <p>
        Ab 20 Jahren fragen wir Sie nach Ihrer gesundheitlichen Vorgeschichte,
        beraten Sie ausführlich und führen eine gynäkologische Tastuntersuchung
        durch.
      </p>
      <p>
        Dabei sprechen wir zum Beispiel über Veränderungen Ihrer Blutung. Zur
        Untersuchung gehört auch, dass wir die Haut im äußeren Genitalbereich
        auf Veränderungen ansehen.
      </p>
      <p>
        Ab 30 Jahren tasten wir zusätzlich die Brust und die Lymphknoten in den
        Achselhöhlen ab.
      </p>
      <p>Wir zeigen Ihnen auch, wie Sie Ihre Brust selbst abtasten können.</p>
      <h2>Abstrich am Gebärmutterhals</h2>
      <ul>
        <li>
          <strong>20 bis 34 Jahre:</strong> einmal im Jahr ein Pap-Test.
        </li>
        <li>
          <strong>Ab 35 Jahren:</strong> alle drei Jahre ein kombinierter Pap-
          und HPV-Test.
        </li>
      </ul>
      <p>
        Für den Pap-Test entnehmen wir mit einer kleinen Bürste oder einem
        Spatel Zellen vom Gebärmutterhals. Im Labor wird geprüft, ob die Zellen
        verändert sind. Der HPV-Test untersucht, ob bestimmte humane
        Papillomviren vorliegen, die das Risiko für Gebärmutterhalskrebs erhöhen
        können.
      </p>
      <p>
        Auch in den Jahren zwischen den Abstrichen können Sie die jährliche
        gynäkologische Früherkennungsuntersuchung wahrnehmen.
      </p>
      <h2>Was passiert bei einem auffälligen Ergebnis?</h2>
      <p>
        Ein auffälliger Abstrich bedeutet für sich genommen noch keine
        Krebsdiagnose. Wir erklären Ihnen den Befund und besprechen, ob und wann
        eine weitere Untersuchung sinnvoll ist.
      </p>
      <p>
        Je nach Ergebnis kann das ein erneuter Abstrich oder eine genauere
        Betrachtung des Gebärmutterhalses mit einer Vergrößerungsoptik sein, die
        sogenannte Kolposkopie.
      </p>
      <h2>Mammographie-Screening</h2>
      <p>
        Frauen von <strong>50 bis 75 Jahren</strong> können alle zwei Jahre am
        Mammographie-Screening teilnehmen. Dabei wird die Brust in einer
        spezialisierten Screening-Einheit geröntgt. Die Teilnahme ist
        freiwillig.
      </p>
      <p>
        Für Frauen von 45 bis 49 Jahren ist die Erweiterung bereits beschlossen.
        Voraussichtlich ab dem 1. August 2027 können sie selbst einen Termin
        vereinbaren.
      </p>
      <p>
        <a href={mammography}>
          Informationen des Gemeinsamen Bundesausschusses (G-BA) zum
          Mammographie-Screening
        </a>
      </p>
      <h2>Darmkrebsfrüherkennung</h2>
      <p>
        Ab <strong>50 Jahren</strong> können Sie im Rahmen der gesetzlichen
        Krankenversicherung zwischen zwei Angeboten wählen:
      </p>
      <ul>
        <li>
          <strong>Stuhltest:</strong> alle zwei Jahre ein Test auf nicht
          sichtbares Blut im Stuhl.
        </li>
        <li>
          <strong>Darmspiegelung:</strong> bis zu zwei Untersuchungen im Abstand
          von mindestens zehn Jahren. Wenn Sie bei Ihrer ersten
          Vorsorgedarmspiegelung bereits 65 Jahre oder älter sind, ist im
          Programm nur eine vorgesehen.
        </li>
      </ul>
      <p>
        Wird im Stuhl Blut nachgewiesen, sollte die Ursache durch eine
        Darmspiegelung abgeklärt werden.
      </p>
      <p>
        <a href={bowelScreening}>
          Informationen des G-BA zur Darmkrebsfrüherkennung
        </a>
      </p>
      <h2 id="impfungen">Impfungen</h2>
      <p>
        Wir beraten Sie zu Ihrem Impfschutz und führen Standardimpfungen durch.
      </p>
      <p>
        Bringen Sie gerne Ihren Impfpass zur Vorsorge mit. Gemeinsam schauen wir
        nach, ob eine Auffrischung ansteht oder Sie eine Impfung nachholen
        können.
      </p>
      <p>
        Wenn Sie eine Schwangerschaft planen, prüfen wir zum Beispiel, ob Sie
        gegen Röteln und Windpocken geschützt sind. Auch Fragen zur HPV-Impfung
        können Sie bei diesem Termin ansprechen.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        Auf Wunsch: gynäkologischer Check-up als Selbstzahlerin in unserer
        Privatsprechstunde.
      </p>
    </>
  )
}

function English() {
  return (
    <>
      <p>
        How often do I need a cervical screening test? When will my breasts be
        examined? At your annual visit, we explain which tests are offered at
        your age and what the results mean for you.
      </p>
      <h2>Annual cancer screening</h2>
      <p>
        From age 20, we ask about your medical history and any changes in your
        periods. We discuss your questions, examine the skin around the vulva
        and perform a pelvic examination.
      </p>
      <p>
        From age 30, we also examine your breasts and the lymph nodes in your
        armpits. We can show you how to check your breasts yourself.
      </p>
      <h2>Cervical screening</h2>
      <ul>
        <li>
          <strong>Ages 20 to 34:</strong> a Pap test every year.
        </li>
        <li>
          <strong>From age 35:</strong> a combined Pap and HPV test every three
          years.
        </li>
      </ul>
      <p>
        We use a small brush or spatula to take a sample of cells from the
        cervix. The Pap test checks for cell changes. The HPV test looks for
        types of human papillomavirus that can increase the risk of cervical
        cancer.
      </p>
      <p>
        You can still have your annual gynaecological examination in the years
        between cervical screening tests.
      </p>
      <h2>What happens if my result is abnormal?</h2>
      <p>
        An abnormal result does not necessarily mean you have cancer. We explain
        your results and agree on the next steps with you. You may need another
        cervical sample or a closer examination of your cervix under
        magnification, called a colposcopy.
      </p>
      <h2>Breast cancer screening</h2>
      <p>
        In Germany, women aged <strong>50 to 75</strong> can have a mammogram
        every two years at a screening centre. This is an X-ray of the breasts.
        Participation is voluntary.
      </p>
      <p>
        Women aged 45 to 49 are expected to be able to book their own screening
        appointments from 1 August 2027.
      </p>
      <p>
        <a href={mammography}>
          Federal Joint Committee (G-BA) information on mammography screening
          (in German)
        </a>
      </p>
      <h2>Bowel cancer screening</h2>
      <p>
        From <strong>age 50</strong>, statutory health insurance in Germany
        covers a choice of two screening options:
      </p>
      <ul>
        <li>A stool test every two years to check for hidden blood.</li>
        <li>
          Up to two screening colonoscopies, at least ten years apart. If you
          have your first screening colonoscopy at age 65 or older, the
          programme covers one screening colonoscopy.
        </li>
      </ul>
      <p>
        If the stool test detects blood, a colonoscopy is recommended to
        investigate the cause.
      </p>
      <p>
        <a href={bowelScreening}>
          G-BA information on bowel cancer screening (in German)
        </a>
      </p>
      <h2 id="impfungen">Vaccinations</h2>
      <p>
        We review your vaccination history and provide routine vaccinations.
        Please bring your vaccination record so we can check whether you need a
        booster or have missed any doses.
      </p>
      <p>
        If you are planning a pregnancy, we can check your protection against
        rubella and chickenpox. You can also ask us about HPV vaccination.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        You can also book a gynaecological check-up as a self-paying patient in
        our private clinic.
      </p>
    </>
  )
}
