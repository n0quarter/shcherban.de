import { Snowflake } from "lucide-react"
import { useLang } from "~/lib/i18n"

export function HolidayNotice() {
  const de = useLang() === "de"
  const emergency = (
    <a className="font-bold underline underline-offset-4" href="tel:112">
      112
    </a>
  )
  const doctor = (
    <a
      className="font-bold whitespace-nowrap underline underline-offset-4"
      href="tel:116117"
    >
      116 117
    </a>
  )
  return (
    <aside
      aria-labelledby="holiday-title"
      className="mx-auto mt-6 max-w-6xl px-4"
    >
      <div className="rounded-2xl bg-muted p-5 sm:px-8 sm:py-6">
        <h2
          id="holiday-title"
          className="flex items-center gap-3 text-xl font-bold text-primary sm:text-2xl"
        >
          <Snowflake aria-hidden className="shrink-0" />
          {de
            ? "Unsere Sprechzeiten zum Jahreswechsel"
            : "Christmas and New Year opening hours"}
        </h2>
        <div className="mt-4 grid gap-4 leading-relaxed md:grid-cols-2 md:gap-8">
          <div className="space-y-2">
            {de ? (
              <>
                <p>
                  Am <strong>21. und 22. Dezember 2026</strong> sind wir wie
                  gewohnt für Sie da.
                </p>
                <p>
                  Vom <strong>23. bis 25. Dezember</strong> und vom{" "}
                  <strong>28. bis 31. Dezember</strong> bleibt unsere Praxis
                  geschlossen.
                </p>
                <p>
                  Ab <strong>Montag, 4. Januar 2027</strong>, sind wir wieder
                  für Sie da.
                </p>
              </>
            ) : (
              <>
                <p>
                  We are open as usual on{" "}
                  <strong>21 and 22 December 2026</strong>.
                </p>
                <p>
                  Our practice will be closed from{" "}
                  <strong>23 to 25 December</strong> and from{" "}
                  <strong>28 to 31 December</strong>.
                </p>
                <p>
                  We reopen on <strong>Monday, 4 January 2027</strong>.
                </p>
              </>
            )}
          </div>
          <div className="space-y-2 border-t border-primary/20 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            {de ? (
              <>
                <p>
                  <strong>Bei Lebensgefahr</strong> rufen Sie sofort {emergency}{" "}
                  an.
                </p>
                <p>
                  Bei dringenden, nicht lebensbedrohlichen Beschwerden erreichen
                  Sie den ärztlichen Bereitschaftsdienst unter {doctor}.
                </p>
                <p>
                  Bei akuten gynäkologischen Notfällen wenden Sie sich an die
                  gynäkologische Rettungsstelle eines Krankenhauses.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>In a life-threatening emergency</strong>, call{" "}
                  {emergency} immediately.
                </p>
                <p>
                  For urgent medical problems that are not life-threatening,
                  call the out-of-hours medical service on {doctor}.
                </p>
                <p>
                  For a gynaecological emergency, go to a hospital with a
                  gynaecological emergency department.
                </p>
              </>
            )}
          </div>
        </div>
        <p className="mt-4 font-semibold text-primary">
          {de
            ? "Wir wünschen Ihnen allen frohe Weihnachten und einen guten Rutsch ins neue Jahr!"
            : "We wish you all a Merry Christmas and a Happy New Year!"}
          <span className="mt-1 block font-medium">
            {de
              ? "Ihr Praxisteam Ganna Shcherban"
              : "Ganna Shcherban and the practice team"}
          </span>
        </p>
      </div>
    </aside>
  )
}
