import { ServicePage } from "~/components/service-page"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import { services } from "~/lib/services"
import type { Route } from "./+types/hormonsprechstunde"

const { title, teaser } = services["hormonsprechstunde"]

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, teaser)

export default function Hormones() {
  const lang = useLang()
  return (
    <ServicePage title={title[lang]} image="/images/praxis-15.jpg">
      {lang === "de" ? <German /> : <English />}
    </ServicePage>
  )
}

function German() {
  return (
    <>
      <p>
        Kommt Ihre Periode nur selten oder bleibt sie ganz aus? Sind die
        Schmerzen während der Blutung so stark, dass Sie Ihren Alltag danach
        planen müssen? In der Sprechstunde gehen wir mit Ihnen der Frage nach,
        was hinter diesen Beschwerden stecken kann.
      </p>
      <h2>Zyklus und Hormone</h2>
      <p>
        Bei Zyklusveränderungen, Akne, vermehrtem Haarwuchs oder Haarausfall
        kann unter anderem das PMOS (früher PCOS) eine Rolle spielen. Auch
        ausgeprägte körperliche oder psychische Beschwerden vor der Periode (PMS
        oder PMDS) sind ein Anlass für ein Gespräch.
      </p>
      <h2>Bei Verdacht auf Endometriose</h2>
      <p>
        Wir beraten Sie bei starken Regelschmerzen, chronischen
        Unterbauchschmerzen und bereits bekannter Endometriose.
      </p>
      <p>
        Wann beginnen die Schmerzen? Treten sie auch zwischen den Blutungen auf?
        Was hat Ihnen bisher geholfen? Falls Sie Ihren Zyklus oder Ihre
        Schmerzen schon dokumentieren, können wir Ihre Notizen gemeinsam
        durchgehen.
      </p>
      <h2>Welche Untersuchung ist sinnvoll?</h2>
      <p>
        Je nach Beschwerden und Vorgeschichte können eine gynäkologische
        Untersuchung, ein Ultraschall oder gezielte Hormonbestimmungen sinnvoll
        sein.
      </p>
      <p>
        Wir klären mögliche Ursachen ab und besprechen mit Ihnen, welche
        Behandlung infrage kommt.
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
        Are your periods infrequent or absent? Is period pain so severe that you
        have to plan your day around it? We can help you explore possible
        causes.
      </p>
      <h2>Periods and hormones</h2>
      <p>
        Changes in your cycle, acne, increased hair growth or hair loss can be
        associated with PMOS (formerly PCOS). You can also talk to us about
        severe physical or emotional symptoms before your period (PMS or PMDD).
      </p>
      <h2>Possible endometriosis</h2>
      <p>
        We offer advice for severe period pain, chronic pelvic pain and
        diagnosed endometriosis.
      </p>
      <p>
        When does the pain start? Do you also have pain between periods? What
        has helped so far? If you already track your cycle or symptoms, we can
        look at your notes together.
      </p>
      <h2>Which tests could help?</h2>
      <p>
        Depending on your symptoms and medical history, a pelvic examination,
        ultrasound or specific hormone tests may be useful. We discuss possible
        causes and treatment options with you.
      </p>
      <p className="rounded-2xl bg-tint p-4 font-medium text-ink">
        In-depth advice is available in a private consultation.
      </p>
    </>
  )
}
