import { PageHeader } from "~/components/page-header"
import { ServiceCards } from "~/components/service-cards"
import { useLang } from "~/lib/i18n"
import { pageMeta } from "~/lib/seo"
import type { Route } from "./+types/index"

const title = { de: "Leistungen", en: "Services" }
const description = {
  de: "Leistungen der Frauenarztpraxis Ganna Shcherban in Berlin-Friedrichshain: Vorsorge, Schwangerschaft, Kinderwunsch, Wechseljahre und weitere Sprechstunden.",
  en: "Services at Ganna Shcherban’s practice in Berlin-Friedrichshain, including screening, pregnancy care, fertility and menopause consultations.",
}

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, title, description)

export default function Leistungen() {
  const lang = useLang()
  return (
    <>
      <PageHeader title={title[lang]} />
      <ServiceCards className="mx-auto max-w-6xl px-4" />
    </>
  )
}
