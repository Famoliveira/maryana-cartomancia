import { useId } from "react";

type SvgProps = {
  className?: string;
};

/**
 * Authorial MQ Monogram in pure aged & living silver.
 */
export function MonogramMQ({ className = "h-10 w-10" }: SvgProps) {
  const uid = useId();
  const silverId = `mq-s-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={silverId}
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f2f2f2" />
          <stop offset="50%" stopColor="#c9c9c9" />
          <stop offset="100%" stopColor="#8c8c8c" />
        </linearGradient>
      </defs>
      <circle
        cx="30"
        cy="30"
        r="21"
        stroke={`url(#${silverId})`}
        strokeWidth="1.8"
      />
      <circle
        cx="30"
        cy="30"
        r="17.5"
        stroke={`url(#${silverId})`}
        strokeOpacity="0.38"
        strokeWidth="0.75"
      />
      {/* Serif M nestled inside Q */}
      <path
        d="M20.2 39.2V21.5L30 33.4L39.8 21.5V39.2M18.2 39.2H22.6M37.4 39.2H41.8M18.6 21.5H22M38 21.5H41.4"
        stroke={`url(#${silverId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crescent moon tail of Q with restrained amethyst sheen */}
      <path
        d="M38.8 46.8C43.4 51.6 51.2 51.3 55.2 46.2C51.2 48.2 46.2 46.9 43.7 43.3C42 44.8 40.5 45.9 38.8 46.8Z"
        fill="#b39de6"
      />
      {/* 4-point star */}
      <path
        d="M50.5 11.5L51.7 15.1L55.3 16.3L51.7 17.5L50.5 21.1L49.3 17.5L45.7 16.3L49.3 15.1L50.5 11.5Z"
        fill="#efefef"
      />
    </svg>
  );
}

/**
 * Rich gothic/baroque silver oval portrait frame with symmetrical acanthus volutes,
 * crescent & 4-point star crown, beaded inner ring, and side filigree clasps.
 */
export function BaroqueOvalFrame({ className = "" }: SvgProps) {
  const uid = useId();
  const silverId = `bof-s-${uid}`;
  const silverSoftId = `bof-ss-${uid}`;

  return (
    <svg
      viewBox="0 0 380 480"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={silverId}
          x1="36"
          y1="20"
          x2="344"
          y2="460"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f2f2f2" />
          <stop offset="32%" stopColor="#b8b8b8" />
          <stop offset="65%" stopColor="#ebebeb" />
          <stop offset="100%" stopColor="#858585" />
        </linearGradient>
        <linearGradient
          id={silverSoftId}
          x1="190"
          y1="0"
          x2="190"
          y2="480"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e4e4e4" />
          <stop offset="50%" stopColor="#a6a6a6" />
          <stop offset="100%" stopColor="#d8d8d8" />
        </linearGradient>
      </defs>

      {/* Outer hairline oval */}
      <ellipse
        cx="190"
        cy="240"
        rx="161"
        ry="203"
        stroke={`url(#${silverSoftId})`}
        strokeWidth="1"
        strokeOpacity="0.58"
      />
      {/* Main engraved silver molding */}
      <ellipse
        cx="190"
        cy="240"
        rx="153"
        ry="194"
        stroke={`url(#${silverId})`}
        strokeWidth="2.4"
      />
      {/* Secondary inner molding */}
      <ellipse
        cx="190"
        cy="240"
        rx="148"
        ry="189"
        stroke={`url(#${silverSoftId})`}
        strokeWidth="0.85"
        strokeOpacity="0.6"
      />
      {/* Delicate pearl/beaded inner border */}
      <ellipse
        cx="190"
        cy="240"
        rx="143.5"
        ry="184.5"
        stroke="#d8d8d8"
        strokeWidth="1.2"
        strokeDasharray="1.5 5"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />

      {/* Top baroque crest, scrollwork volutes, crescent moon & star */}
      <g
        stroke={`url(#${silverId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M190 22C177 35 160 40 138 38C151 48 166 51 178 46C183 44 187 41 190 36C193 41 197 44 202 46C214 51 229 48 242 38C220 40 203 35 190 22Z"
          strokeWidth="1.45"
          fill="#070707"
        />
        {/* Outer sweeping acanthus tendrils */}
        <path
          d="M138 38C118 39 101 49 88 66C106 57 123 55 142 58M124 44C116 36 105 35 98 42C94 46 97 52 103 51"
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
        <path
          d="M242 38C262 39 279 49 292 66C274 57 257 55 238 58M256 44C264 36 275 35 282 42C286 46 283 52 277 51"
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
        {/* Crown arch */}
        <path
          d="M156 32C166 21 178 16 190 14C202 16 214 21 224 32"
          strokeWidth="0.95"
          strokeOpacity="0.7"
        />
      </g>
      {/* Top 4-point star */}
      <path
        d="M190 4L191.9 10.1L198 12L191.9 13.9L190 20L188.1 13.9L182 12L188.1 10.1L190 4Z"
        fill="#efefef"
      />
      {/* Small crescent inside top crest */}
      <path
        d="M183.5 32.5C185.6 36.8 194.4 36.8 196.5 32.5C193 34.4 187 34.4 183.5 32.5Z"
        fill="#e4e4e4"
      />

      {/* Bottom baroque symmetrical cartouche & volutes */}
      <g
        stroke={`url(#${silverId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M190 458C177 445 160 440 138 442C151 432 166 429 178 434C183 436 187 439 190 444C193 439 197 436 202 434C214 429 229 432 242 442C220 440 203 445 190 458Z"
          strokeWidth="1.45"
          fill="#070707"
        />
        <path
          d="M138 442C118 441 101 431 88 414C106 423 123 425 142 422M124 436C116 444 105 445 98 438C94 434 97 428 103 429"
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
        <path
          d="M242 442C262 441 279 431 292 414C274 423 257 425 238 422M256 436C264 444 275 445 282 438C286 434 283 428 277 429"
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
      </g>
      <path
        d="M190 461L192.4 466L190 471L187.6 466L190 461Z"
        fill="#e4e4e4"
      />

      {/* Left & right baroque filigree clasps */}
      <g stroke={`url(#${silverId})`} strokeWidth="1.15" strokeLinecap="round">
        <path d="M29 240C18 228 18 208 31 196M29 240C18 252 18 272 31 284M16 240H35" />
        <path d="M24 222C15 224 12 232 16 240C12 248 15 256 24 258" strokeOpacity="0.7" />
        <path d="M351 240C362 228 362 208 349 196M351 240C362 252 362 272 349 284M345 240H364" />
        <path d="M356 222C365 224 368 232 364 240C368 248 365 256 356 258" strokeOpacity="0.7" />
      </g>
      <path d="M26 236L29.5 240L26 244L22.5 240L26 236Z" fill="#e4e4e4" />
      <path d="M354 236L357.5 240L354 244L350.5 240L354 236Z" fill="#e4e4e4" />
    </svg>
  );
}

/**
 * Elaborate engraved Silver Triple Moon transition band bounded by classic double rules.
 */
export function TripleMoonDivider({ className = "w-full" }: SvgProps) {
  const uid = useId();
  const silverId = `tm-s-${uid}`;
  const fullMoonId = `tm-f-${uid}`;

  return (
    <div
      className={`pointer-events-none select-none border-y-4 border-double border-[#c9c9c9]/30 bg-[#070707]/60 py-5 sm:py-6 ${className}`}
      aria-hidden="true"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-4 px-4 sm:gap-7">
        <div className="flex flex-1 flex-col gap-[3px]">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c9c9c9]/45 to-[#e4e4e4]/80" />
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c9c9c9]/20 to-[#c9c9c9]/35" />
        </div>

        <svg
          viewBox="0 0 260 76"
          fill="none"
          className="h-14 w-48 shrink-0 sm:h-16 sm:w-60"
        >
          <defs>
            <linearGradient
              id={silverId}
              x1="20"
              y1="10"
              x2="240"
              y2="66"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#949494" />
              <stop offset="30%" stopColor="#efefef" />
              <stop offset="55%" stopColor="#c4c4c4" />
              <stop offset="80%" stopColor="#e8e8e8" />
              <stop offset="100%" stopColor="#8c8c8c" />
            </linearGradient>
            <radialGradient id={fullMoonId} cx="42%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#f5f5f5" />
              <stop offset="58%" stopColor="#cbcbcb" />
              <stop offset="100%" stopColor="#7a7a7a" />
            </radialGradient>
          </defs>

          {/* Subtle baroque flanking arabesques */}
          <path
            d="M14 38C24 28 36 26 48 30M14 38C24 48 36 50 48 46M246 38C236 28 224 26 212 30M246 38C236 48 224 50 212 46"
            stroke={`url(#${silverId})`}
            strokeWidth="0.95"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />

          {/* Waxing crescent (left) */}
          <path
            d="M84 15C69 18 59 27 59 38C59 49 69 58 84 61C76 55 72 47 72 38C72 29 76 21 84 15Z"
            fill={`url(#${silverId})`}
          />
          <path
            d="M80 19C70 23 65 30 65 38C65 46 70 53 80 57"
            stroke="#050505"
            strokeOpacity="0.35"
            strokeWidth="0.85"
          />

          {/* Central Full Moon with filigree halo rings & engraved texture */}
          <circle
            cx="130"
            cy="38"
            r="31"
            stroke={`url(#${silverId})`}
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
          <circle
            cx="130"
            cy="38"
            r="27"
            stroke={`url(#${silverId})`}
            strokeOpacity="0.58"
            strokeWidth="0.9"
            strokeDasharray="2 3.5"
          />
          <circle cx="130" cy="38" r="21" fill={`url(#${fullMoonId})`} />
          <circle
            cx="130"
            cy="38"
            r="17.5"
            stroke="#050505"
            strokeOpacity="0.28"
            strokeWidth="0.8"
          />
          {/* Engraved lunar arcs & central compass star */}
          <path
            d="M120 31C123 27 129 26 134 29M124 46C129 49 136 47 139 42"
            stroke="#050505"
            strokeOpacity="0.24"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <path
            d="M130 25L131.9 35.1L142 38L131.9 40.9L130 51L128.1 40.9L118 38L128.1 35.1L130 25Z"
            fill="#080808"
            fillOpacity="0.32"
          />
          {/* Cardinal micro-stars around central halo */}
          <circle cx="130" cy="7" r="1.4" fill="#e4e4e4" />
          <circle cx="130" cy="69" r="1.4" fill="#e4e4e4" />

          {/* Waning crescent (right) */}
          <path
            d="M176 15C191 18 201 27 201 38C201 49 191 58 176 61C184 55 188 47 188 38C188 29 184 21 176 15Z"
            fill={`url(#${silverId})`}
          />
          <path
            d="M180 19C190 23 195 30 195 38C195 46 190 53 180 57"
            stroke="#050505"
            strokeOpacity="0.35"
            strokeWidth="0.85"
          />

          {/* 4-point flanking stars with subtle amethyst accent */}
          <path
            d="M36 32L37.4 36.6L42 38L37.4 39.4L36 44L34.6 39.4L30 38L34.6 36.6L36 32Z"
            fill="#b39de6"
          />
          <path
            d="M224 32L225.4 36.6L230 38L225.4 39.4L224 44L222.6 39.4L218 38L222.6 36.6L224 32Z"
            fill="#b39de6"
          />
        </svg>

        <div className="flex flex-1 flex-col gap-[3px]">
          <div className="h-px w-full bg-gradient-to-l from-transparent via-[#c9c9c9]/45 to-[#e4e4e4]/80" />
          <div className="h-px w-full bg-gradient-to-l from-transparent via-[#c9c9c9]/20 to-[#c9c9c9]/35" />
        </div>
      </div>
    </div>
  );
}

/**
 * Asymmetric botanical silver leafy branch divider (organic curved sprig, pure silver).
 */
export function LeafyBranchDivider({
  className = "",
  compact = false,
}: SvgProps & { compact?: boolean }) {
  const uid = useId();
  const gradId = `lb-${uid}`;

  return (
    <svg
      viewBox="0 0 240 32"
      fill="none"
      className={`pointer-events-none mx-auto select-none ${
        compact ? "h-5 w-32" : "h-7 w-52 sm:w-64"
      } ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="12"
          y1="16"
          x2="228"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#c9c9c9" stopOpacity="0.2" />
          <stop offset="45%" stopColor="#efefef" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#c9c9c9" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Organic subtly arched asymmetrical stem */}
      <path
        d="M16 18C62 21 104 12 146 14C178 15.5 204 18 226 13"
        stroke={`url(#${gradId})`}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Alternating botanical leaves along the curved sprig */}
      <path
        d="M48 18.5C42 12 34 10 27 12C33 16 40 18.5 48 18.5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.72"
      />
      <path
        d="M70 18C63 24 55 26 48 24C55 20 62 18 70 18Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.76"
      />
      <path
        d="M96 15.5C88 8 79 6 71 8.5C79 13 87 15.5 96 15.5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.82"
      />
      <path
        d="M118 14.5C112 22 103 25 95 23C103 18.5 110 15.5 118 14.5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.85"
      />
      <path
        d="M144 14C138 7 129 5.5 121 7.5C129 11.5 136 14 144 14Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.84"
      />
      <path
        d="M166 15C160 22 152 24.5 144 23C152 19 158 16 166 15Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.78"
      />
      <path
        d="M190 15.5C184 9.5 177 8 170 9.8C176 13 183 15 190 15.5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.72"
      />
      <path
        d="M210 15.2C205 20.5 199 22 192 20.8C198 17.8 204 16 210 15.2Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.65"
      />
      {/* Tiny silver & amethyst botanical buds */}
      <circle cx="84" cy="11.5" r="1.35" fill="#e4e4e4" />
      <circle cx="132" cy="19.5" r="1.6" fill="#b39de6" />
      <circle cx="178" cy="12" r="1.25" fill="#e4e4e4" />
      <path
        d="M226 13C229 10 232 9 235 10C232 12.5 229 13.5 226 13Z"
        fill="#d4d4d4"
        fillOpacity="0.68"
      />
    </svg>
  );
}

/**
 * Engraved chapter numeral in amethyst flanked by fine silver rules.
 */
export function LunarChapterMark({ roman }: { roman: string }) {
  return (
    <div className="pointer-events-none mb-4 flex items-center justify-center gap-4 select-none">
      <div className="flex items-center gap-2">
        <span className="block h-px w-10 bg-gradient-to-r from-transparent to-[#c9c9c9]/65 sm:w-14" />
        <span className="text-[9px] text-[#b39de6]" aria-hidden="true">
          ✦
        </span>
      </div>
      <span className="pl-[0.34em] font-label text-xs font-medium tracking-[0.34em] text-[#cbbaf1] uppercase sm:text-sm">
        {roman}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-[9px] text-[#b39de6]" aria-hidden="true">
          ✦
        </span>
        <span className="block h-px w-10 bg-gradient-to-l from-transparent to-[#c9c9c9]/65 sm:w-14" />
      </div>
    </div>
  );
}

/**
 * Pure silver baroque corner ornament (zero purple).
 */
export function BaroqueCorner({
  position,
  size = "md",
}: {
  position: "tl" | "tr" | "bl" | "br";
  size?: "sm" | "md";
}) {
  const posClasses: Record<"tl" | "tr" | "bl" | "br", string> = {
    tl: "top-2 left-2",
    tr: "top-2 right-2 -scale-x-100",
    bl: "bottom-2 left-2 -scale-y-100",
    br: "bottom-2 right-2 -scale-x-100 -scale-y-100",
  };

  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className={`pointer-events-none absolute select-none text-[#c9c9c9]/80 ${
        size === "sm" ? "h-8 w-8" : "h-11 w-11 sm:h-14 sm:w-14"
      } ${posClasses[position]}`}
      aria-hidden="true"
    >
      <path d="M2 50V10C2 5.6 5.6 2 10 2H50" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M7 42V13C7 9.7 9.7 7 13 7H42"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <path
        d="M5 20C12 20 20 12 20 5M11 28C17 22 22 17 28 11"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M11 8.5L13.5 11L11 13.5L8.5 11L11 8.5Z"
        fill="#b39de6"
      />
    </svg>
  );
}

/**
 * Top & bottom centered silver filigree crest for Consultations vertical plates.
 */
export function PlateCrest({ className = "h-4 w-28" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 18"
      fill="none"
      className={`pointer-events-none mx-auto select-none text-[#c9c9c9]/75 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 9H46M74 9H114"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.5"
      />
      <path
        d="M46 9C50 4 55 4 60 9C65 14 70 14 74 9M46 9C50 14 55 14 60 9C65 4 70 4 74 9"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.78"
      />
      <path d="M60 4L62.5 9L60 14L57.5 9L60 4Z" fill="#e4e4e4" />
    </svg>
  );
}

/**
 * Monochrome nocturnal woodcut engraving for Jogo Anual 2027:
 * mountains with diagonal etching, pine silhouettes, crescent moon, and stars (opacity 0.14).
 */
export function AnnualNightEngraving({ className = "" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 900 440"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none opacity-[0.14] ${className}`}
      aria-hidden="true"
    >
      {/* Celestial woodcut arcs */}
      <circle
        cx="450"
        cy="170"
        r="158"
        stroke="#e4e4e4"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="3 6"
      />
      <circle
        cx="450"
        cy="170"
        r="238"
        stroke="#c9c9c9"
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />

      {/* Crescent moon upper right */}
      <path
        d="M736 58C716 63 702 80 704 100C706 120 723 134 743 132C729 125 721 111 722 96C723 81 729 68 736 58Z"
        fill="#efefef"
        fillOpacity="0.85"
      />

      {/* Constellation lines & 4-point woodcut stars */}
      <g stroke="#d4d4d4" strokeOpacity="0.45" strokeWidth="0.7">
        <path d="M126 88L188 124L250 98L298 144" />
        <path d="M614 114L664 86L716 108" />
      </g>
      {[
        [126, 88],
        [250, 98],
        [450, 44],
        [664, 86],
        [790, 140],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 6}L${x + 1.5} ${y - 1.5}L${x + 6} ${y}L${x + 1.5} ${y + 1.5}L${x} ${y + 6}L${x - 1.5} ${y + 1.5}L${x - 6} ${y}L${x - 1.5} ${y - 1.5}Z`}
          fill="#efefef"
        />
      ))}
      {[
        [188, 124, 1.8],
        [298, 144, 1.5],
        [364, 72, 1.6],
        [540, 68, 2],
        [614, 114, 1.7],
        [96, 166, 1.5],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#e4e4e4" />
      ))}

      {/* Far mountain ridge */}
      <path
        d="M0 368L130 256L242 312L386 220L522 302L656 238L784 306L900 250V440H0V368Z"
        fill="#d4d4d4"
        fillOpacity="0.16"
        stroke="#e4e4e4"
        strokeOpacity="0.65"
        strokeWidth="1.1"
      />
      {/* Woodcut diagonal hatching on far mountain slopes */}
      <g stroke="#e4e4e4" strokeOpacity="0.4" strokeWidth="0.85">
        <path d="M130 256L108 338M146 270L128 342M386 220L352 332M404 234L374 336M420 246L396 338M656 238L624 336M674 252L648 340" />
      </g>

      {/* Foreground mountain ridge */}
      <path
        d="M0 398L164 306L308 358L458 282L616 352L764 294L900 356V440H0V398Z"
        fill="#050505"
        fillOpacity="0.72"
        stroke="#e4e4e4"
        strokeOpacity="0.75"
        strokeWidth="1.1"
      />

      {/* Silhouetted pine trees along lower woodcut ridge */}
      <g fill="#e4e4e4" fillOpacity="0.58">
        {[
          [58, 390, 1],
          [86, 376, 1.2],
          [116, 384, 0.9],
          [214, 372, 1.1],
          [242, 380, 0.85],
          [328, 382, 1],
          [582, 378, 1.05],
          [614, 386, 0.9],
          [706, 368, 1.15],
          [738, 378, 0.95],
          [818, 376, 1.15],
          [852, 388, 0.9],
        ].map(([x, y, s], idx) => (
          <path
            key={idx}
            d={`M${x} ${y - 26 * s}L${x - 8 * s} ${y - 10 * s}H${x - 4 * s}L${x - 11 * s} ${y + 4 * s}H${x - 6 * s}L${x - 13 * s} ${y + 18 * s}H${x + 13 * s}L${x + 6 * s} ${y + 4 * s}H${x + 11 * s}L${x + 4 * s} ${y - 10 * s}H${x + 8 * s}Z`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Grimoire wax-seal / ornate antique padlock icon in silver.
 * Permitted amethyst point #2: restrained amethyst gem at the exact center of the seal.
 */
export function GrimoireSealIcon({ className = "h-14 w-14" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer wax-seal scalloped ring */}
      <circle
        cx="30"
        cy="30"
        r="27"
        stroke="#c9c9c9"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <circle
        cx="30"
        cy="30"
        r="22.5"
        fill="#0b0b0b"
        stroke="#c9c9c9"
        strokeOpacity="0.62"
        strokeWidth="1.25"
      />
      {/* Antique silver shackle */}
      <path
        d="M23.5 27V22C23.5 18.4 26.4 15.5 30 15.5C33.6 15.5 36.5 18.4 36.5 22V27"
        stroke="#e4e4e4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Engraved padlock body */}
      <rect
        x="19.5"
        y="27"
        width="21"
        height="15.5"
        rx="1.5"
        fill="#111111"
        stroke="#d4d4d4"
        strokeWidth="1.35"
      />
      {/* Restrained amethyst gem ONLY at the center of the seal */}
      <circle
        cx="30"
        cy="33.5"
        r="3.2"
        fill="#7f68b8"
        fillOpacity="0.35"
      />
      <circle cx="30" cy="33.5" r="2" fill="#b39de6" />
      <path
        d="M30 35.5V39"
        stroke="#b39de6"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Inverted pentagram star (point facing DOWN).
 * Empty: thin muted silver outline. Filled: living silver star with subtle amethyst halo ring.
 */
export function PentagramStar({
  filled,
  className = "h-6 w-6",
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="12"
        stroke={filled ? "#b39de6" : "#8a8a8a"}
        strokeOpacity={filled ? 0.85 : 0.45}
        strokeWidth={filled ? 1.25 : 0.9}
        fill={filled ? "rgba(179, 157, 230, 0.14)" : "transparent"}
      />
      {/* Inverted 5-point pentagram (bottom apex at 14, 24) */}
      <path
        d="M14 24L8.1 5.9L23.5 17.1H4.5L19.9 5.9L14 24Z"
        stroke={filled ? "#efefef" : "#8a8a8a"}
        strokeOpacity={filled ? 1 : 0.65}
        strokeWidth={filled ? 1.8 : 1.0}
        strokeLinejoin="round"
        fill={filled ? "rgba(239, 239, 239, 0.16)" : "none"}
      />
    </svg>
  );
}

/**
 * Static antique star-chart 4-point silver margin stars (pointer-events-none).
 */
export function CelestialMarginStars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="hidden lg:block absolute top-14 left-6 h-5 w-5 text-[#c9c9c9]/30"
      >
        <path
          d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="hidden lg:block absolute top-24 right-8 h-3.5 w-3.5 text-[#e4e4e4]/25"
      >
        <path
          d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="hidden lg:block absolute bottom-16 right-10 h-4 w-4 text-[#c9c9c9]/25"
      >
        <path
          d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
