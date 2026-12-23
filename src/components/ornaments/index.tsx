import { useId } from "react";

type SvgProps = {
  className?: string;
};

/**
 * Authorial MQ Monogram in silver with restrained amethyst crescent tail.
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
          <stop offset="0%" stopColor="#f1eef6" />
          <stop offset="50%" stopColor="#c6c1ce" />
          <stop offset="100%" stopColor="#8c8696" />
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
      <path
        d="M20.2 39.2V21.5L30 33.4L39.8 21.5V39.2M18.2 39.2H22.6M37.4 39.2H41.8M18.6 21.5H22M38 21.5H41.4"
        stroke={`url(#${silverId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38.8 46.8C43.4 51.6 51.2 51.3 55.2 46.2C51.2 48.2 46.2 46.9 43.7 43.3C42 44.8 40.5 45.9 38.8 46.8Z"
        fill="#b39de6"
      />
      <path
        d="M50.5 11.5L51.7 15.1L55.3 16.3L51.7 17.5L50.5 21.1L49.3 17.5L45.7 16.3L49.3 15.1L50.5 11.5Z"
        fill="#f1eef6"
      />
    </svg>
  );
}

/**
 * Heavy black baroque oval portrait frame engraved for the cream parchment Light Folio 1.
 */
export function BaroqueOvalFrame({
  className = "",
  variant = "ink",
}: SvgProps & { variant?: "ink" | "silver" }) {
  const uid = useId();
  const mainId = `bof-m-${uid}`;
  const isInk = variant === "ink";
  const accent = isInk ? "#664a91" : "#b39de6";
  const fillBg = isInk ? "#f3efe7" : "#08080a";

  return (
    <svg
      viewBox="0 0 380 480"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={mainId}
          x1="30"
          y1="20"
          x2="350"
          y2="460"
          gradientUnits="userSpaceOnUse"
        >
          {isInk ? (
            <>
              <stop offset="0%" stopColor="#16141a" />
              <stop offset="45%" stopColor="#2e2936" />
              <stop offset="75%" stopColor="#121016" />
              <stop offset="100%" stopColor="#352f3d" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#f1eef6" />
              <stop offset="50%" stopColor="#c6c1ce" />
              <stop offset="100%" stopColor="#8d8799" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Outer heavy engraved molding */}
      <ellipse
        cx="190"
        cy="240"
        rx="163"
        ry="205"
        stroke={`url(#${mainId})`}
        strokeWidth={isInk ? "2.4" : "1.2"}
        strokeOpacity={isInk ? "0.78" : "0.6"}
      />
      {/* Sculptural primary baroque oval band */}
      <ellipse
        cx="190"
        cy="240"
        rx="154"
        ry="195"
        stroke={`url(#${mainId})`}
        strokeWidth={isInk ? "5.2" : "2.4"}
      />
      {/* Inner recessed hairline */}
      <ellipse
        cx="190"
        cy="240"
        rx="147.5"
        ry="188.5"
        stroke={`url(#${mainId})`}
        strokeWidth="1.15"
        strokeOpacity="0.72"
      />
      {/* Pearl/beaded inner filigree */}
      <ellipse
        cx="190"
        cy="240"
        rx="143"
        ry="184"
        stroke={isInk ? "#2a2630" : "#e4e1ea"}
        strokeWidth="1.5"
        strokeDasharray="1.5 5.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />

      {/* Heavy baroque crown crest, sweeping acanthus volutes & crescent */}
      <g
        stroke={`url(#${mainId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M190 19C175 34 157 40 132 37C147 49 164 53 178 47C183 45 187 41 190 36C193 41 197 45 202 47C216 53 233 49 248 37C223 40 205 34 190 19Z"
          strokeWidth={isInk ? "2.4" : "1.45"}
          fill={fillBg}
        />
        <path
          d="M132 37C111 38 94 49 80 68C100 58 119 56 140 60M120 44C111 34 99 33 91 41C87 46 91 53 98 51"
          strokeWidth={isInk ? "2.1" : "1.15"}
        />
        <path
          d="M248 37C269 38 286 49 300 68C280 58 261 56 240 60M260 44C269 34 281 33 289 41C293 46 289 53 282 51"
          strokeWidth={isInk ? "2.1" : "1.15"}
        />
        <path
          d="M152 31C163 19 176 14 190 12C204 14 217 19 228 31"
          strokeWidth={isInk ? "1.6" : "0.95"}
        />
      </g>
      {/* 4-point crown star */}
      <path
        d="M190 3L192.2 9.8L199 12L192.2 14.2L190 21L187.8 14.2L181 12L187.8 9.8L190 3Z"
        fill={isInk ? "#16141a" : "#f1eef6"}
      />
      {/* Amethyst crescent inside top crest */}
      <path
        d="M183.5 32.5C185.6 36.8 194.4 36.8 196.5 32.5C193 34.4 187 34.4 183.5 32.5Z"
        fill={accent}
      />

      {/* Heavy bottom baroque cartouche & volutes */}
      <g
        stroke={`url(#${mainId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M190 461C175 446 157 440 132 443C147 431 164 427 178 433C183 435 187 439 190 444C193 439 197 435 202 433C216 427 233 431 248 443C223 440 205 446 190 461Z"
          strokeWidth={isInk ? "2.4" : "1.45"}
          fill={fillBg}
        />
        <path
          d="M132 443C111 442 94 431 80 412C100 422 119 424 140 420M120 436C111 446 99 447 91 439C87 434 91 427 98 429"
          strokeWidth={isInk ? "2.1" : "1.15"}
        />
        <path
          d="M248 443C269 442 286 431 300 412C280 422 261 424 240 420M260 436C269 446 281 447 289 439C293 434 289 427 282 429"
          strokeWidth={isInk ? "2.1" : "1.15"}
        />
      </g>
      <path d="M190 462L193 467.5L190 473L187 467.5L190 462Z" fill={accent} />

      {/* Left & right heavy baroque clasps */}
      <g stroke={`url(#${mainId})`} strokeWidth={isInk ? "2" : "1.15"} strokeLinecap="round">
        <path d="M27 240C15 227 15 207 29 194M27 240C15 253 15 273 29 286M14 240H34" />
        <path d="M353 240C365 227 365 207 351 194M353 240C365 253 365 273 351 286M346 240H366" />
      </g>
      <path d="M24 236L28 240L24 244L20 240L24 236Z" fill={accent} />
      <path d="M356 236L360 240L356 244L352 240L356 236Z" fill={accent} />
    </svg>
  );
}

/**
 * Engraved graphite ritual dagger divider between Hero and Sobre (Light Folio 1).
 */
export function DaggerDivider({ className = "w-full" }: SvgProps) {
  return (
    <div
      className={`pointer-events-none mx-auto flex max-w-4xl items-center justify-center gap-4 px-4 py-3 select-none sm:gap-6 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#857f8c]/55 to-[#2a2630]/75" />
      <svg
        viewBox="0 0 220 42"
        fill="none"
        className="h-9 w-44 max-w-full shrink-0 text-[#2a2630] sm:h-10 sm:w-52"
      >
        {/* Horizontal engraved ritual dagger */}
        {/* Blade pointing right */}
        <path
          d="M92 21L206 21L192 16.5L92 16.5V21Z"
          fill="#2a2630"
          fillOpacity="0.88"
        />
        <path
          d="M92 21L206 21L192 25.5L92 25.5V21Z"
          fill="#595261"
          fillOpacity="0.72"
        />
        <path d="M94 21H200" stroke="#f3efe7" strokeWidth="0.8" strokeOpacity="0.6" />
        {/* Engraved crossguard */}
        <path
          d="M90 6C87 12 87 16 88 21C87 26 87 30 90 36C93 30 94 26 94 21C94 16 93 12 90 6Z"
          fill="#16141a"
        />
        <path
          d="M90 8C83 11 79 15 79 21C79 27 83 31 90 34"
          stroke="#2a2630"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Grip with diagonal leather binding */}
        <rect x="44" y="18" width="43" height="6" rx="1.5" fill="#2a2630" />
        <path
          d="M52 18L56 24M61 18L65 24M70 18L74 24M79 18L83 24"
          stroke="#f3efe7"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        {/* Pommel crescent + amethyst stone */}
        <circle cx="34" cy="21" r="7" stroke="#16141a" strokeWidth="1.6" fill="#eae4d8" />
        <circle cx="34" cy="21" r="2.6" fill="#664a91" />
        <path
          d="M22 15C18 17 16 19 16 21C16 23 18 25 22 27C19.8 25 19 23 19 21C19 19 19.8 17 22 15Z"
          fill="#2a2630"
        />
        {/* Delicate stars above & below crossguard */}
        <path d="M90 1L90.8 3.2L93 4L90.8 4.8L90 7L89.2 4.8L87 4L89.2 3.2L90 1Z" fill="#664a91" />
        <path d="M90 35L90.8 37.2L93 38L90.8 38.8L90 41L89.2 38.8L87 38L89.2 37.2L90 35Z" fill="#664a91" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#857f8c]/55 to-[#2a2630]/75" />
    </div>
  );
}

/**
 * Engraved Triple Moon divider (supports dark ink on cream parchment & silver on dark linen).
 */
export function TripleMoonDivider({
  className = "w-full",
  variant = "ink",
}: SvgProps & { variant?: "ink" | "silver" }) {
  const uid = useId();
  const mainId = `tm-m-${uid}`;
  const fullId = `tm-f-${uid}`;
  const isInk = variant === "ink";

  return (
    <div
      className={`pointer-events-none select-none py-6 sm:py-8 ${className}`}
      aria-hidden="true"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-4 px-4 sm:gap-7">
        <div className="flex flex-1 flex-col gap-[3px]">
          <div
            className={`h-px w-full ${
              isInk
                ? "bg-gradient-to-r from-transparent via-[#857f8c]/60 to-[#2a2630]/80"
                : "bg-gradient-to-r from-transparent via-[#c6c1ce]/40 to-[#e4e1ea]/75"
            }`}
          />
          <div
            className={`h-px w-full ${
              isInk
                ? "bg-gradient-to-r from-transparent via-[#857f8c]/25 to-[#2a2630]/35"
                : "bg-gradient-to-r from-transparent via-[#c6c1ce]/20 to-[#c6c1ce]/35"
            }`}
          />
        </div>

        <svg
          viewBox="0 0 260 76"
          fill="none"
          className="h-14 w-48 max-w-full shrink-0 sm:h-16 sm:w-60"
        >
          <defs>
            <linearGradient
              id={mainId}
              x1="20"
              y1="10"
              x2="240"
              y2="66"
              gradientUnits="userSpaceOnUse"
            >
              {isInk ? (
                <>
                  <stop offset="0%" stopColor="#3a3542" />
                  <stop offset="50%" stopColor="#16141a" />
                  <stop offset="100%" stopColor="#3a3542" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#9d96a8" />
                  <stop offset="50%" stopColor="#f1eef6" />
                  <stop offset="100%" stopColor="#9d96a8" />
                </>
              )}
            </linearGradient>
            <radialGradient id={fullId} cx="42%" cy="38%" r="60%">
              {isInk ? (
                <>
                  <stop offset="0%" stopColor="#3c3747" />
                  <stop offset="65%" stopColor="#1f1c25" />
                  <stop offset="100%" stopColor="#121016" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#f5f3fa" />
                  <stop offset="60%" stopColor="#c6c1ce" />
                  <stop offset="100%" stopColor="#7a7485" />
                </>
              )}
            </radialGradient>
          </defs>

          <path
            d="M14 38C24 28 36 26 48 30M14 38C24 48 36 50 48 46M246 38C236 28 224 26 212 30M246 38C236 48 224 50 212 46"
            stroke={`url(#${mainId})`}
            strokeWidth="1.05"
            strokeOpacity="0.72"
            strokeLinecap="round"
          />

          {/* Waxing crescent */}
          <path
            d="M84 15C69 18 59 27 59 38C59 49 69 58 84 61C76 55 72 47 72 38C72 29 76 21 84 15Z"
            fill={`url(#${mainId})`}
          />

          {/* Central Full Moon with engraved concentric rings */}
          <circle
            cx="130"
            cy="38"
            r="31"
            stroke={`url(#${mainId})`}
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          <circle
            cx="130"
            cy="38"
            r="27"
            stroke={`url(#${mainId})`}
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeDasharray="2 3.5"
          />
          <circle cx="130" cy="38" r="21" fill={`url(#${fullId})`} />
          <circle
            cx="130"
            cy="38"
            r="17.2"
            stroke={isInk ? "#f3efe7" : "#08080a"}
            strokeOpacity="0.32"
            strokeWidth="0.85"
          />
          <path
            d="M130 25L131.9 35.1L142 38L131.9 40.9L130 51L128.1 40.9L118 38L128.1 35.1L130 25Z"
            fill={isInk ? "#f3efe7" : "#08080a"}
            fillOpacity={isInk ? "0.42" : "0.32"}
          />
          <circle cx="130" cy="7" r="1.5" fill={isInk ? "#2a2630" : "#e4e1ea"} />
          <circle cx="130" cy="69" r="1.5" fill={isInk ? "#2a2630" : "#e4e1ea"} />

          {/* Waning crescent */}
          <path
            d="M176 15C191 18 201 27 201 38C201 49 191 58 176 61C184 55 188 47 188 38C188 29 184 21 176 15Z"
            fill={`url(#${mainId})`}
          />

          {/* Amethyst flanking 4-point stars */}
          <path
            d="M36 32L37.4 36.6L42 38L37.4 39.4L36 44L34.6 39.4L30 38L34.6 36.6L36 32Z"
            fill={isInk ? "#664a91" : "#b39de6"}
          />
          <path
            d="M224 32L225.4 36.6L230 38L225.4 39.4L224 44L222.6 39.4L218 38L222.6 36.6L224 32Z"
            fill={isInk ? "#664a91" : "#b39de6"}
          />
        </svg>

        <div className="flex flex-1 flex-col gap-[3px]">
          <div
            className={`h-px w-full ${
              isInk
                ? "bg-gradient-to-l from-transparent via-[#857f8c]/60 to-[#2a2630]/80"
                : "bg-gradient-to-l from-transparent via-[#c6c1ce]/40 to-[#e4e1ea]/75"
            }`}
          />
          <div
            className={`h-px w-full ${
              isInk
                ? "bg-gradient-to-l from-transparent via-[#857f8c]/25 to-[#2a2630]/35"
                : "bg-gradient-to-l from-transparent via-[#c6c1ce]/20 to-[#c6c1ce]/35"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Bookbinding double rule marking each of the 3 transitions between Light & Dark folios.
 */
export function FolioBindingDivider({
  direction,
}: {
  direction: "light-to-dark" | "dark-to-light";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full select-none"
    >
      <div
        className={`h-1 w-full ${
          direction === "light-to-dark" ? "bg-[#2a2630]/80" : "bg-[#17151f]"
        }`}
      />
      <div className="h-[3px] w-full bg-[#664a91]/35" />
      <div
        className={`h-px w-full ${
          direction === "light-to-dark"
            ? "bg-[rgba(215,211,222,0.32)]"
            : "bg-[#2a2630]/50"
        }`}
      />
    </div>
  );
}

/**
 * Asymmetric botanical leafy branch divider (supports light & dark folios).
 */
export function LeafyBranchDivider({
  className = "",
  compact = false,
  tone = "dark",
}: SvgProps & { compact?: boolean; tone?: "light" | "dark" }) {
  const uid = useId();
  const gradId = `lb-${uid}`;
  const isLight = tone === "light";

  return (
    <svg
      viewBox="0 0 240 32"
      fill="none"
      className={`pointer-events-none mx-auto max-w-full select-none ${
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
          {isLight ? (
            <>
              <stop offset="0%" stopColor="#595261" stopOpacity="0.25" />
              <stop offset="45%" stopColor="#2a2630" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#595261" stopOpacity="0.25" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#c6c1ce" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#f1eef6" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#c6c1ce" stopOpacity="0.25" />
            </>
          )}
        </linearGradient>
      </defs>

      <path
        d="M16 18C62 21 104 12 146 14C178 15.5 204 18 226 13"
        stroke={`url(#${gradId})`}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path d="M48 18.5C42 12 34 10 27 12C33 16 40 18.5 48 18.5Z" fill={`url(#${gradId})`} fillOpacity="0.72" />
      <path d="M70 18C63 24 55 26 48 24C55 20 62 18 70 18Z" fill={`url(#${gradId})`} fillOpacity="0.76" />
      <path d="M96 15.5C88 8 79 6 71 8.5C79 13 87 15.5 96 15.5Z" fill={`url(#${gradId})`} fillOpacity="0.82" />
      <path d="M118 14.5C112 22 103 25 95 23C103 18.5 110 15.5 118 14.5Z" fill={`url(#${gradId})`} fillOpacity="0.85" />
      <path d="M144 14C138 7 129 5.5 121 7.5C129 11.5 136 14 144 14Z" fill={`url(#${gradId})`} fillOpacity="0.84" />
      <path d="M166 15C160 22 152 24.5 144 23C152 19 158 16 166 15Z" fill={`url(#${gradId})`} fillOpacity="0.78" />
      <path d="M190 15.5C184 9.5 177 8 170 9.8C176 13 183 15 190 15.5Z" fill={`url(#${gradId})`} fillOpacity="0.72" />
      <path d="M210 15.2C205 20.5 199 22 192 20.8C198 17.8 204 16 210 15.2Z" fill={`url(#${gradId})`} fillOpacity="0.65" />
      <circle cx="84" cy="11.5" r="1.35" fill={isLight ? "#2a2630" : "#e4e1ea"} />
      <circle cx="132" cy="19.5" r="1.6" fill={isLight ? "#664a91" : "#b39de6"} />
      <circle cx="178" cy="12" r="1.25" fill={isLight ? "#2a2630" : "#e4e1ea"} />
    </svg>
  );
}

/**
 * Engraved chapter Roman numeral mark calibrated for Light and Dark folios.
 */
export function LunarChapterMark({
  roman,
  tone = "dark",
}: {
  roman: string;
  tone?: "light" | "dark";
}) {
  const isLight = tone === "light";

  return (
    <div className="pointer-events-none mb-4 flex items-center justify-center gap-4 select-none">
      <div className="flex items-center gap-2">
        <span
          className={`block h-px w-10 sm:w-14 ${
            isLight
              ? "bg-gradient-to-r from-transparent to-[#2a2630]/80"
              : "bg-gradient-to-r from-transparent to-[#c6c1ce]/70"
          }`}
        />
        <span
          className={`text-[10px] ${isLight ? "text-[#4e3675]" : "text-[#b39de6]"}`}
          aria-hidden="true"
        >
          ✦
        </span>
      </div>
      <span
        className={`pl-[0.32em] font-label text-[13px] font-bold tracking-[0.32em] uppercase sm:text-[15px] ${
          isLight ? "text-[#4e3675]" : "text-[#b39de6]"
        }`}
      >
        {roman}
      </span>
      <div className="flex items-center gap-2">
        <span
          className={`text-[10px] ${isLight ? "text-[#4e3675]" : "text-[#b39de6]"}`}
          aria-hidden="true"
        >
          ✦
        </span>
        <span
          className={`block h-px w-10 sm:w-14 ${
            isLight
              ? "bg-gradient-to-l from-transparent to-[#2a2630]/80"
              : "bg-gradient-to-l from-transparent to-[#c6c1ce]/70"
          }`}
        />
      </div>
    </div>
  );
}

/**
 * Baroque engraving corner piece (supports Light & Dark folios).
 */
export function BaroqueCorner({
  position,
  size = "md",
  tone = "dark",
}: {
  position: "tl" | "tr" | "bl" | "br";
  size?: "sm" | "md";
  tone?: "light" | "dark";
}) {
  const posClasses: Record<"tl" | "tr" | "bl" | "br", string> = {
    tl: "top-2 left-2",
    tr: "top-2 right-2 -scale-x-100",
    bl: "bottom-2 left-2 -scale-y-100",
    br: "bottom-2 right-2 -scale-x-100 -scale-y-100",
  };
  const isLight = tone === "light";

  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className={`pointer-events-none absolute select-none ${
        isLight ? "text-[#2a2630]/55" : "text-[#c6c1ce]/75"
      } ${size === "sm" ? "h-8 w-8" : "h-11 w-11 sm:h-13 sm:w-13"} ${
        posClasses[position]
      }`}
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
        fill={isLight ? "#664a91" : "#b39de6"}
      />
    </svg>
  );
}

/**
 * Top & bottom centered silver filigree crest for Consultations vertical plates.
 */
export function PlateCrest({ className = "h-3.5 w-28" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 18"
      fill="none"
      className={`pointer-events-none mx-auto max-w-full select-none text-[#c6c1ce]/75 ${className}`}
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
      <path d="M60 4L62.5 9L60 14L57.5 9L60 4Z" fill="#e4e1ea" />
    </svg>
  );
}

/**
 * Dedicated nocturnal woodcut engraving panel for Jogo Anual 2027:
 * etched mountains, pine forest silhouettes, crescent moon, celestial rings & stars.
 * Designed as a crisp framed illustration (side panel on desktop, top band on mobile).
 */
export function AnnualNightEngraving({ className = "" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 460 310"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none h-full w-full select-none ${className}`}
      aria-hidden="true"
    >
      {/* Framed bookplate canvas so zero artwork elements are ever clipped */}
      <rect
        x="2"
        y="2"
        width="456"
        height="306"
        rx="4"
        fill="#0b0a10"
        stroke="#c6c1ce"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <rect
        x="8"
        y="8"
        width="444"
        height="294"
        rx="2"
        stroke="#c6c1ce"
        strokeOpacity="0.14"
        strokeWidth="0.85"
      />

      {/* Subtle night sky hatching lines */}
      <g stroke="#d7d3de" strokeOpacity="0.06" strokeWidth="0.7">
        <path d="M12 42H448M12 68H448M12 94H448M12 120H448M12 146H448M12 172H448" />
      </g>

      {/* Celestial astrolabe arcs */}
      <circle
        cx="230"
        cy="122"
        r="88"
        stroke="#e4e1ea"
        strokeOpacity="0.18"
        strokeWidth="0.9"
        strokeDasharray="3 5"
      />
      <circle
        cx="230"
        cy="122"
        r="116"
        stroke="#b39de6"
        strokeOpacity="0.18"
        strokeWidth="0.85"
      />

      {/* Luminous engraved crescent moon */}
      <path
        d="M250 48C228 53 214 73 218 95C221 117 241 130 263 127C247 120 237 104 238 87C239 70 243 57 250 48Z"
        fill="#e4e1ea"
        fillOpacity="0.92"
      />
      <path
        d="M245 55C229 62 222 78 224 95C227 110 239 120 253 123"
        stroke="#08080a"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Constellation threads & 4-point woodcut stars */}
      <g stroke="#c6c1ce" strokeOpacity="0.32" strokeWidth="0.75">
        <path d="M68 74L116 100L160 80" />
        <path d="M306 90L348 64L392 92" />
      </g>
      {[
        [68, 74, "#e4e1ea"],
        [160, 80, "#b39de6"],
        [348, 64, "#e4e1ea"],
        [392, 92, "#b39de6"],
        [136, 48, "#e4e1ea"],
        [312, 126, "#e4e1ea"],
      ].map(([x, y, fill], i) => {
        const nx = Number(x);
        const ny = Number(y);
        return (
          <path
            key={i}
            d={`M${nx} ${ny - 6}L${nx + 1.5} ${ny - 1.5}L${nx + 6} ${ny}L${nx + 1.5} ${ny + 1.5}L${nx} ${ny + 6}L${nx - 1.5} ${ny + 1.5}L${nx - 6} ${ny}L${nx - 1.5} ${ny - 1.5}Z`}
            fill={String(fill)}
            fillOpacity="0.86"
          />
        );
      })}
      {[
        [116, 100, 1.8],
        [306, 90, 1.7],
        [184, 124, 1.5],
        [90, 134, 1.6],
        [374, 136, 1.5],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#d7d3de" fillOpacity="0.68" />
      ))}

      {/* Back mountain range with diagonal woodcut hatching (bounded inside plate) */}
      <path
        d="M10 242L90 162L166 204L244 146L324 202L396 158L450 198V300H10V242Z"
        fill="#17151f"
        stroke="#c6c1ce"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <g stroke="#c6c1ce" strokeOpacity="0.34" strokeWidth="0.9">
        <path d="M90 162L70 222M102 172L84 226M114 182L98 228M244 146L218 220M258 158L236 222M272 168L254 224M396 158L372 222M410 168L390 224" />
      </g>

      {/* Foreground mountain ridge */}
      <path
        d="M10 264L114 202L216 244L322 194L450 246V300H10V264Z"
        fill="#0b0a0f"
        stroke="#e4e1ea"
        strokeOpacity="0.66"
        strokeWidth="1.25"
      />

      {/* Silhouetted pine forest seated cleanly above lower frame border */}
      <g fill="#d7d3de" fillOpacity="0.76">
        {[
          [38, 274, 0.85],
          [64, 266, 1.0],
          [92, 274, 0.78],
          [140, 268, 0.94],
          [168, 276, 0.74],
          [246, 272, 0.86],
          [278, 264, 1.0],
          [310, 274, 0.84],
          [362, 266, 0.98],
          [394, 274, 0.86],
          [422, 270, 0.9],
        ].map(([x, y, s], idx) => (
          <path
            key={idx}
            d={`M${x} ${y - 26 * s}L${x - 7.5 * s} ${y - 9 * s}H${x - 3.8 * s}L${x - 10.5 * s} ${y + 5 * s}H${x - 5.5 * s}L${x - 12.5 * s} ${y + 18 * s}H${x + 12.5 * s}L${x + 5.5 * s} ${y + 5 * s}H${x + 10.5 * s}L${x + 3.8 * s} ${y - 9 * s}H${x + 7.5 * s}Z`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Grimoire wax-seal / ornate antique silver padlock with amethyst wax gem.
 */
export function GrimoireSealIcon({ className = "h-14 w-14" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="30"
        cy="30"
        r="27"
        stroke="#c6c1ce"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <circle
        cx="30"
        cy="30"
        r="22.5"
        fill="#17151f"
        stroke="#8a6ec4"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <path
        d="M23.5 27V22C23.5 18.4 26.4 15.5 30 15.5C33.6 15.5 36.5 18.4 36.5 22V27"
        stroke="#e4e1ea"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="19.5"
        y="27"
        width="21"
        height="15.5"
        rx="2"
        fill="#111016"
        stroke="#d7d3de"
        strokeWidth="1.35"
      />
      <circle cx="30" cy="33.5" r="3.4" fill="#8a6ec4" fillOpacity="0.35" />
      <circle cx="30" cy="33.5" r="2.1" fill="#b39de6" />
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
 * Empty: muted silver outline. Filled: living silver star with subtle amethyst halo ring.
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
        stroke={filled ? "#b39de6" : "#a7a1b3"}
        strokeOpacity={filled ? 0.85 : 0.4}
        strokeWidth={filled ? 1.25 : 0.9}
        fill={filled ? "rgba(179, 157, 230, 0.14)" : "transparent"}
      />
      <path
        d="M14 24L8.1 5.9L23.5 17.1H4.5L19.9 5.9L14 24Z"
        stroke={filled ? "#f1eef6" : "#a7a1b3"}
        strokeOpacity={filled ? 1 : 0.6}
        strokeWidth={filled ? 1.8 : 1.0}
        strokeLinejoin="round"
        fill={filled ? "rgba(241, 238, 246, 0.16)" : "none"}
      />
    </svg>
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
