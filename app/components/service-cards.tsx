import { ArrowRightIcon } from "lucide-react"
import { Link } from "react-router"

import { localizedPath, useLang } from "~/lib/i18n"
import { services } from "~/lib/services"
import { cn } from "~/lib/utils"

export function ServiceCards({ className }: { className?: string }) {
  const lang = useLang()

  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:gap-5", className)}>
      {(Object.keys(services) as (keyof typeof services)[]).map((slug) => (
        <li key={slug} className="min-w-0">
          <ServiceCard slug={slug} />
        </li>
      ))}
      <li className="flex flex-col justify-center rounded-2xl border p-5 lg:p-6">
        <p className="text-lg font-semibold text-ink">
          {lang === "de"
            ? "Ihr Anliegen ist nicht dabei?"
            : "Don’t see your concern?"}
        </p>
        <Link
          to={localizedPath(lang, "/kontakt/")}
          className="mt-2 inline-flex w-fit items-center gap-2 font-semibold text-primary hover:underline"
        >
          {lang === "de" ? "Kontakt aufnehmen" : "Get in touch"}
          <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      </li>
    </ul>
  )
}

export function ServiceCard({ slug }: { slug: keyof typeof services }) {
  const lang = useLang()
  const { icon: Icon, title, teaser } = services[slug]
  return (
    <Link
      to={localizedPath(lang, `/leistungen/${slug}/`)}
      className="group flex h-full items-start gap-3 rounded-2xl bg-tint p-4 transition motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:gap-4 lg:p-6"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere] hyphens-auto">
        <h2 className="font-heading text-lg leading-snug font-semibold text-ink group-hover:text-primary">
          {title[lang]}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {teaser[lang]}
        </p>
      </div>
      <ArrowRightIcon
        aria-hidden
        className="mt-1 size-4 shrink-0 text-primary transition-transform motion-safe:group-hover:translate-x-1"
      />
    </Link>
  )
}
