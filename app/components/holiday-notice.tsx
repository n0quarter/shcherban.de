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
      className="mx-auto my-6 max-w-6xl px-4"
    >
      <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-b from-[#e7f2fc] to-[#f6faff] px-5 py-6 sm:px-10 sm:py-8 sm:text-center">
        {["left-0", "right-0 -scale-x-100"].map((side) => (
          <svg
            key={side}
            aria-hidden="true"
            viewBox="0 0 165 320"
            className={`absolute bottom-0 -z-10 hidden w-[14%] lg:block ${side}`}
          >
            <path fill="#dbeaf8" d="M0 245 Q70 260 165 320 H0Z" />
            {[
              [64, 266, 0.65],
              [13, 295, 1.1],
              [107, 316, 0.43],
            ].map(([x, y, k]) => (
              <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
                <path
                  fill="#c2dbf1"
                  d="M-3 0v-30h6V0z M0-192l-32 69h14l-26 52h18l-30 52H56L26-71h18l-26-52h14Z"
                />
                <path fill="#afcee9" d="M0-192l32 69H18l26 52H26l30 52H0Z" />
              </g>
            ))}
            {[
              [36, 42],
              [86, 100],
              [120, 49],
              [130, 184],
              [54, 144],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={`translate(${x} ${y})`}
                fill={x === 86 ? "#e8b950" : "#97bcdf"}
                d="M0-10Q1 0 8 0Q1 1 0 10Q-1 1-8 0Q-1 0 0-10"
              />
            ))}
          </svg>
        ))}
        <h2
          id="holiday-title"
          className="flex items-center gap-3 text-xl font-bold text-balance text-primary sm:justify-center sm:text-2xl"
        >
          <Snowflake aria-hidden className="shrink-0" />
          {de
            ? "Unsere Sprechzeiten zum Jahreswechsel"
            : "Christmas and New Year opening hours"}
        </h2>
        <div className="mx-auto mt-4 max-w-3xl leading-relaxed text-pretty sm:text-balance">
          <div className="space-y-1 sm:text-lg">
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
          <div className="mt-4 text-[0.95rem] text-slate-700 [&_a]:text-primary [&_p]:inline [&_p]:after:content-['_']">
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
        <p className="mt-5 font-semibold text-balance text-primary">
          {de
            ? "Wir wünschen Ihnen allen frohe Weihnachten und einen guten Rutsch ins neue Jahr!"
            : "We wish you all a Merry Christmas and a Happy New Year!"}
          <span className="mt-1 block font-normal italic">
            {de
              ? "Ihr Praxisteam Ganna Shcherban"
              : "Ganna Shcherban and the practice team"}
          </span>
        </p>
      </div>
    </aside>
  )
}
