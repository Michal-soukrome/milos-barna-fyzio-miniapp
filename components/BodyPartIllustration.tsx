import Link from "next/link";

export default function BodyPartIllustration({
  situationSlug,
  accent = "#0e6b66",
}: {
  situationSlug: string;
  /** Joint colour – the situation's tone. */
  accent?: string;
}) {
  return (
    // Desktop only: on phones the list above is quicker and the drawing just adds scrolling.
    <figure className="hidden md:block">
      <svg
        aria-labelledby="body-map-title body-map-description"
        className="mx-auto block h-112 w-full lg:h-128"
        role="group"
        viewBox="0 0 360 530"
      >
        <title id="body-map-title">Ortopedické oblasti</title>
        <desc id="body-map-description">
          Schematický pohled zepředu na kostru se zvýrazněným ramenem, kyčlí a
          kolenem.
        </desc>

        <g
          fill="none"
          stroke="#b3aa98"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        >
          <path d="M140 24c-20 0-31 16-28 37l4 16 10 15 14 6 14-6 10-15 4-16c3-21-8-37-28-37Z" />
          <path d="M127 60h7m19 0h7m-20 6-3 10 3 2m-11 5q11 8 22 0" />
          <path d="M133 99v13m14-13v13" />
          <path d="M140 112c-13 0-25 4-37 12m37-12c13 0 25 4 37 12" />
          <path d="M140 112v121m0-107c-12 0-23 5-30 14m30-14c12 0 23 5 30 14m-60 0c7 11 18 15 30 15m30-15c-7 11-18 15-30 15m-30 0c7 11 18 15 30 15m30-15c-7 11-18 15-30 15m-28 1c8 11 17 14 28 14m28-14c-8 11-17 14-28 14" />
          <path d="M103 124 84 190l-12 57m106-123 19 66 12 57" />
          <path d="m81 195-19 55m24-58-15 59m125-56 19 55m-24-58 15 59" />
          <path d="m62 250-4 30m7-30 4 31m137-31-4 30m7-30-4 31" />
          <path d="M140 233c-11 7-20 14-26 22l10 12 16-9 16 9 10-12c-6-8-15-15-26-22Z" />
          <path d="m124 252 8 106m24-106-8 106m-16 0c-6 10-6 15 0 21m16-21c6 10 6 15 0 21" />
          <path d="m132 379-4 99m16-99 4 99m-18-97-10 94m36-94 10 94" />
          <path d="m128 478-12 13 22 3m10-16 12 13-22 3" />
          <path d="M140 114c-14-2-26 2-37 10m74 0c-11-8-23-12-37-10" />
        </g>

        <g fill="#b3aa98">
          {[118, 130, 142, 154, 166, 178, 190, 202, 214, 226, 238].map((y) => (
            <circle key={y} cx="140" cy={y} r="2.5" />
          ))}
        </g>

        <Link
          href={`/${situationSlug}/rameno`}
          aria-label="Vybrat rameno"
          className="body-map-link"
        >
          <circle className="body-map-hit-area" cx="103" cy="124" r="22" />
          <circle className="body-map-hit-area" cx="177" cy="124" r="22" />
          <g
            className="body-map-joint"
            fill="#ffffff"
            stroke={accent}
            strokeWidth="3"
          >
            <circle cx="103" cy="124" r="9" />
            <circle cx="177" cy="124" r="9" />
          </g>
          <g fill={accent}>
            <circle cx="103" cy="124" r="3" />
            <circle cx="177" cy="124" r="3" />
          </g>
          <path
            d="M188 124h25"
            fill="none"
            stroke={accent}
            strokeLinecap="round"
            strokeWidth="2"
          />
          <text className="body-map-label" x="220" y="129">
            Rameno
          </text>
        </Link>
        <Link
          href={`/${situationSlug}/kycel`}
          aria-label="Vybrat kyčel"
          className="body-map-link"
        >
          <circle className="body-map-hit-area" cx="124" cy="251" r="22" />
          <circle className="body-map-hit-area" cx="156" cy="251" r="22" />
          <g
            className="body-map-joint"
            fill="#ffffff"
            stroke={accent}
            strokeWidth="3"
          >
            <circle cx="124" cy="251" r="9" />
            <circle cx="156" cy="251" r="9" />
          </g>
          <g fill={accent}>
            <circle cx="124" cy="251" r="3" />
            <circle cx="156" cy="251" r="3" />
          </g>
          <path
            d="M166 251h47"
            fill="none"
            stroke={accent}
            strokeLinecap="round"
            strokeWidth="2"
          />
          <text className="body-map-label" x="220" y="255">
            Kyčel
          </text>
        </Link>
        <Link
          href={`/${situationSlug}/koleno`}
          aria-label="Vybrat koleno"
          className="body-map-link"
        >
          <circle className="body-map-hit-area" cx="132" cy="368" r="22" />
          <circle className="body-map-hit-area" cx="148" cy="368" r="22" />
          <g
            className="body-map-joint"
            fill="#ffffff"
            stroke={accent}
            strokeWidth="3"
          >
            <circle cx="131" cy="368" r="7" />
            <circle cx="149" cy="368" r="7" />
          </g>
          <g fill={accent}>
            <circle cx="131" cy="368" r="2.5" />
            <circle cx="149" cy="368" r="2.5" />
          </g>
          <path
            d="M157 368h56"
            fill="none"
            stroke={accent}
            strokeLinecap="round"
            strokeWidth="2"
          />
          <text className="body-map-label" x="220" y="372">
            Koleno
          </text>
        </Link>
      </svg>
    </figure>
  );
}
