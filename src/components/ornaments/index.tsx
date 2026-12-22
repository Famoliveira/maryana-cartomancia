import { useId } from "react";

type SvgProps = {
  className?: string;
};

/**
 * Authorial MQ Monogram: M nestled inside Q with crescent moon tail & 4-point star.
 */
export function MonogramMQ({ className = "h-10 w-10" }: SvgProps) {
  const uid = useId();
  const silverId = `mq-s-${uid}`;
  const lilacId = `mq-l-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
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
          <stop offset="0%" stopColor="#f4f3f8" />
          <stop offset="52%" stopColor="#c9c9cf" />
          <stop offset="100%" stopColor="#8e8c98" />
        </linearGradient>
        <linearGradient
          id={lilacId}
          x1="36"
          y1="40"
          x2="56"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#dfd3fa" />
          <stop offset="100%" stopColor="#a78de3" />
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
        strokeOpacity="0.35"
        strokeWidth="0.75"
      />
      {/* Serif M inside Q */}
      <path
        d="M20.2 39.2V21.5L30 33.4L39.8 21.5V39.2M18.2 39.2H22.6M37.4 39.2H41.8M18.6 21.5H22M38 21.5H41.4"
        stroke={`url(#${silverId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crescent moon tail */}
      <path
        d="M38.8 46.8C43.4 51.6 51.2 51.3 55.2 46.2C51.2 48.2 46.2 46.9 43.7 43.3C42 44.8 40.5 45.9 38.8 46.8Z"
        fill={`url(#${lilacId})`}
      />
      {/* 4-point star */}
      <path
        d="M50.5 11.5L51.7 15.1L55.3 16.3L51.7 17.5L50.5 21.1L49.3 17.5L45.7 16.3L49.3 15.1L50.5 11.5Z"
        fill="#ecebf2"
      />
    </svg>
  );
}

/**
 * Ornate symmetrical baroque oval frame overlay for the Hero portrait.
 */
export function BaroqueOvalFrame({ className = "" }: SvgProps) {
  const uid = useId();
  const silverId = `bof-s-${uid}`;
  const lilacId = `bof-l-${uid}`;

  return (
    <svg
      viewBox="0 0 360 460"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={silverId}
          x1="40"
          y1="20"
          x2="320"
          y2="440"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f0eff5" />
          <stop offset="35%" stopColor="#bab9c2" />
          <stop offset="68%" stopColor="#e8e7ee" />
          <stop offset="100%" stopColor="#8d8b96" />
        </linearGradient>
        <linearGradient
          id={lilacId}
          x1="150"
          y1="14"
          x2="210"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e4dbFA" />
          <stop offset="100%" stopColor="#b39de6" />
        </linearGradient>
      </defs>

      {/* Outer thin hairline oval */}
      <ellipse
        cx="180"
        cy="230"
        rx="154"
        ry="198"
        stroke={`url(#${silverId})`}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      {/* Primary molded oval */}
      <ellipse
        cx="180"
        cy="230"
        rx="145"
        ry="188"
        stroke={`url(#${silverId})`}
        strokeWidth="2.2"
      />
      {/* Delicate inner beaded oval */}
      <ellipse
        cx="180"
        cy="230"
        rx="139"
        ry="182"
        stroke={`url(#${silverId})`}
        strokeWidth="0.9"
        strokeDasharray="2 4.5"
        strokeOpacity="0.7"
      />

      {/* Top baroque crest + crescent + 4-point star */}
      <g stroke={`url(#${silverId})`} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M180 18C168 29 152 34 134 32C146 41 159 44 170 40C174 39 177 36 180 32C183 36 186 39 190 40C201 44 214 41 226 32C208 34 192 29 180 18Z"
          strokeWidth="1.4"
          fill="#0a090d"
        />
        <path
          d="M134 32C116 33 102 42 93 55C108 48 122 46 138 49"
          strokeWidth="1.1"
          strokeOpacity="0.8"
        />
        <path
          d="M226 32C244 33 258 42 267 55C252 48 238 46 222 49"
          strokeWidth="1.1"
          strokeOpacity="0.8"
        />
        <path d="M150 26C159 17 170 14 180 12C190 14 201 17 210 26" strokeWidth="0.9" strokeOpacity="0.6" />
      </g>
      <path
        d="M180 5.5L181.6 10.6L186.8 12.2L181.6 13.8L180 18.9L178.4 13.8L173.2 12.2L178.4 10.6L180 5.5Z"
        fill={`url(#${lilacId})`}
      />
      <path
        d="M174.5 29.5C176.2 33 183.8 33 185.5 29.5C182.6 31.2 177.4 31.2 174.5 29.5Z"
        fill={`url(#${lilacId})`}
      />

      {/* Bottom baroque finial */}
      <g stroke={`url(#${silverId})`} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M180 442C168 431 152 426 134 428C146 419 159 416 170 420C174 421 177 424 180 428C183 424 186 421 190 420C201 416 214 419 226 428C208 426 192 431 180 442Z"
          strokeWidth="1.4"
          fill="#0a090d"
        />
        <path
          d="M134 428C116 427 102 418 93 405C108 412 122 414 138 411"
          strokeWidth="1.1"
          strokeOpacity="0.8"
        />
        <path
          d="M226 428C244 427 258 418 267 405C252 412 238 414 222 411"
          strokeWidth="1.1"
          strokeOpacity="0.8"
        />
      </g>
      <circle cx="180" cy="447" r="2.2" fill={`url(#${lilacId})`} />

      {/* Left & right baroque acanthus clasps */}
      <g stroke={`url(#${silverId})`} strokeWidth="1.15" strokeLinecap="round">
        <path d="M26 230C17 221 17 205 26 196M26 230C17 239 17 255 26 264M19 230H31" />
        <path d="M334 230C343 221 343 205 334 196M334 230C343 239 343 255 334 264M329 230H341" />
      </g>
      <circle cx="24" cy="230" r="2" fill="#e8e8ee" />
      <circle cx="336" cy="230" r="2" fill="#e8e8ee" />
    </svg>
  );
}

/**
 * Detailed Silver Triple Moon transition band between Hero and Sobre.
 */
export function TripleMoonDivider({ className = "w-full" }: SvgProps) {
  const uid = useId();
  const silverId = `tm-s-${uid}`;
  const fullMoonId = `tm-f-${uid}`;

  return (
    <div
      className={`flex items-center justify-center gap-4 sm:gap-6 ${className}`}
      aria-hidden="true"
    >
      <div className="flex flex-1 flex-col gap-[3px]">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c9c9c9]/40 to-[#e8e8e8]/75" />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#b39de6]/25 to-[#c9c9c9]/30" />
      </div>

      <svg
        viewBox="0 0 200 64"
        fill="none"
        className="h-12 w-36 shrink-0 sm:h-14 sm:w-44"
      >
        <defs>
          <linearGradient
            id={silverId}
            x1="20"
            y1="8"
            x2="180"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9d9ba6" />
            <stop offset="35%" stopColor="#f1f0f6" />
            <stop offset="65%" stopColor="#c7c6ce" />
            <stop offset="100%" stopColor="#9491a0" />
          </linearGradient>
          <radialGradient id={fullMoonId} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#f6f4fc" />
            <stop offset="62%" stopColor="#cbc8d4" />
            <stop offset="100%" stopColor="#858194" />
          </radialGradient>
        </defs>

        {/* Waxing crescent (left) */}
        <path
          d="M64 14C52 16 44 24 44 32C44 40 52 48 64 50C57 45 54 39 54 32C54 25 57 19 64 14Z"
          fill={`url(#${silverId})`}
        />
        <path
          d="M61 17C53 20 49 26 49 32C49 38 53 44 61 47"
          stroke="#070709"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />

        {/* Central full moon with celestial halo */}
        <circle
          cx="100"
          cy="32"
          r="23"
          stroke={`url(#${silverId})`}
          strokeOpacity="0.4"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        <circle cx="100" cy="32" r="18" fill={`url(#${fullMoonId})`} />
        <circle
          cx="100"
          cy="32"
          r="15"
          stroke="#050505"
          strokeOpacity="0.22"
          strokeWidth="0.7"
        />
        {/* Subtle engraved star inside full moon */}
        <path
          d="M100 22L101.6 29.2L108.8 32L101.6 34.8L100 42L98.4 34.8L91.2 32L98.4 29.2L100 22Z"
          fill="#0a0910"
          fillOpacity="0.28"
        />

        {/* Waning crescent (right) */}
        <path
          d="M136 14C148 16 156 24 156 32C156 40 148 48 136 50C143 45 146 39 146 32C146 25 143 19 136 14Z"
          fill={`url(#${silverId})`}
        />
        <path
          d="M139 17C147 20 151 26 151 32C151 38 147 44 139 47"
          stroke="#070709"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />

        {/* Flanking 4-point stars */}
        <path
          d="M22 27L23.2 30.8L27 32L23.2 33.2L22 37L20.8 33.2L17 32L20.8 30.8L22 27Z"
          fill="#b39de6"
          fillOpacity="0.9"
        />
        <path
          d="M178 27L179.2 30.8L183 32L179.2 33.2L178 37L176.8 33.2L173 32L176.8 30.8L178 27Z"
          fill="#b39de6"
          fillOpacity="0.9"
        />
      </svg>

      <div className="flex flex-1 flex-col gap-[3px]">
        <div className="h-px w-full bg-gradient-to-l from-transparent via-[#c9c9c9]/40 to-[#e8e8e8]/75" />
        <div className="h-px w-full bg-gradient-to-l from-transparent via-[#b39de6]/25 to-[#c9c9c9]/30" />
      </div>
    </div>
  );
}

/**
 * Botanical silver leafy branch divider for sections and cards.
 */
export function LeafyBranchDivider({
  className = "w-40",
  compact = false,
}: SvgProps & { compact?: boolean }) {
  const uid = useId();
  const gradId = `lb-${uid}`;

  return (
    <svg
      viewBox="0 0 220 26"
      fill="none"
      className={`mx-auto ${compact ? "h-4 w-28" : "h-6 w-48 sm:w-56"} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="13"
          x2="210"
          y2="13"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#c9c9c9" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#ecebf2" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#c9c9c9" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Main stem */}
      <path
        d="M16 13H96M124 13H204"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Left leaves */}
      <path
        d="M84 13C78 7 70 5 64 7C70 11 76 13 84 13Z M84 13C78 19 70 21 64 19C70 15 76 13 84 13Z M62 13C57 8.5 51 7 46 8.5C51 11.5 56 13 62 13Z M62 13C57 17.5 51 19 46 17.5C51 14.5 56 13 62 13Z M42 13C38 10 34 9 30 10C34 12 38 13 42 13Z M42 13C38 16 34 17 30 16C34 14 38 13 42 13Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.72"
      />
      {/* Right leaves */}
      <path
        d="M136 13C142 7 150 5 156 7C150 11 144 13 136 13Z M136 13C142 19 150 21 156 19C150 15 144 13 136 13Z M158 13C163 8.5 169 7 174 8.5C169 11.5 164 13 158 13Z M158 13C163 17.5 169 19 174 17.5C169 14.5 164 13 158 13Z M178 13C182 10 186 9 190 10C186 12 182 13 178 13Z M178 13C182 16 186 17 190 16C186 14 182 13 178 13Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.72"
      />
      {/* Central diamond star */}
      <path
        d="M110 4.5L112.1 10.9L118.5 13L112.1 15.1L110 21.5L107.9 15.1L101.5 13L107.9 10.9L110 4.5Z"
        fill="#b39de6"
      />
    </svg>
  );
}

/**
 * Small lunar chapter header accent flanking Roman numerals.
 */
export function LunarChapterMark({ roman }: { roman: string }) {
  return (
    <div className="mb-3.5 flex items-center justify-center gap-3.5">
      <svg
        viewBox="0 0 36 14"
        fill="none"
        className="h-4 w-10 text-[#d2d1d9]/80"
        aria-hidden="true"
      >
        <path d="M2 7H22" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.6" />
        <path
          d="M31 2.5C27.8 3.2 25.8 5 25.8 7C25.8 9 27.8 10.8 31 11.5C29.2 10.2 28.4 8.7 28.4 7C28.4 5.3 29.2 3.8 31 2.5Z"
          fill="currentColor"
        />
      </svg>
      <span className="pl-[0.28em] font-label text-xs font-medium tracking-[0.28em] text-[#c8b6f5] uppercase sm:text-sm">
        {roman}
      </span>
      <svg
        viewBox="0 0 36 14"
        fill="none"
        className="h-4 w-10 text-[#d2d1d9]/80"
        aria-hidden="true"
      >
        <path d="M14 7H34" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.6" />
        <path
          d="M5 2.5C8.2 3.2 10.2 5 10.2 7C10.2 9 8.2 10.8 5 11.5C6.8 10.2 7.6 8.7 7.6 7C7.6 5.3 6.8 3.8 5 2.5Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

/**
 * Baroque ornamental corner piece for Jogo Anual & consultation cards.
 * Uses CSS transforms for rotation so strokes stay crisp at any aspect ratio.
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
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none absolute select-none text-[#d7d6de]/70 ${
        size === "sm" ? "h-7 w-7" : "h-10 w-10 sm:h-12 sm:w-12"
      } ${posClasses[position]}`}
      aria-hidden="true"
    >
      <path
        d="M3 45V11C3 6.5 6.5 3 11 3H45"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M8 38V14C8 10.5 10.5 8 14 8H38"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <path
        d="M6 19C12 19 19 12 19 6M11 26C16 21 21 16 26 11"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="11.5" cy="11.5" r="1.8" fill="#b39de6" />
    </svg>
  );
}

/**
 * Subtle nocturnal engraving (mountains, crescent moon, stars & fine hatching)
 * rendered behind the Jogo Anual editorial plate.
 */
export function AnnualNightEngraving({ className = "" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 900 420"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
      aria-hidden="true"
    >
      {/* Fine celestial arcs */}
      <circle
        cx="450"
        cy="170"
        r="155"
        stroke="#e8e8ee"
        strokeOpacity="0.07"
        strokeWidth="0.9"
        strokeDasharray="3 6"
      />
      <circle
        cx="450"
        cy="170"
        r="230"
        stroke="#b39de6"
        strokeOpacity="0.07"
        strokeWidth="0.8"
      />

      {/* Crescent moon upper right */}
      <path
        d="M735 66C718 70 706 85 708 102C710 119 725 131 742 129C730 123 723 111 724 98C725 85 730 74 735 66Z"
        fill="#e8e8ee"
        fillOpacity="0.14"
      />

      {/* Stars & constellation threads */}
      <g stroke="#e8e8ee" strokeOpacity="0.08" strokeWidth="0.7">
        <path d="M138 92L194 128L252 104L296 146" />
        <path d="M620 118L668 92L718 112" />
      </g>
      {[
        [138, 92, 2.2],
        [194, 128, 1.8],
        [252, 104, 2.4],
        [296, 146, 1.5],
        [370, 74, 1.6],
        [528, 66, 2.1],
        [620, 118, 1.7],
        [668, 92, 2.3],
        [782, 148, 1.6],
        [98, 168, 1.4],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill={i % 3 === 0 ? "#b39de6" : "#ecebf2"}
          fillOpacity="0.22"
        />
      ))}

      {/* Back mountain ridge */}
      <path
        d="M0 370L135 265L245 318L385 232L518 308L652 246L780 310L900 258V420H0V370Z"
        fill="#ffffff"
        fillOpacity="0.025"
        stroke="#d8d7e0"
        strokeOpacity="0.11"
        strokeWidth="1"
      />
      {/* Front mountain ridge with etched hatch lines */}
      <path
        d="M0 400L168 308L310 356L460 282L618 352L764 294L900 355V420H0V400Z"
        fill="#050505"
        fillOpacity="0.55"
        stroke="#c9c9cf"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <g stroke="#c9c9cf" strokeOpacity="0.08" strokeWidth="0.8">
        <path d="M168 308L148 368M168 308L184 374M460 282L432 372M460 282L488 378M764 294L742 376M764 294L792 380" />
      </g>
    </svg>
  );
}

/**
 * Grimoire wax-seal / ornate antique padlock icon for coming_soon chapters.
 */
export function GrimoireSealIcon({ className = "h-11 w-11" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="28"
        cy="28"
        r="25"
        stroke="#c9c9cf"
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <circle
        cx="28"
        cy="28"
        r="21"
        fill="#0c0a12"
        stroke="#b39de6"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Shackle */}
      <path
        d="M22 25.5V21C22 17.7 24.7 15 28 15C31.3 15 34 17.7 34 21V25.5"
        stroke="#e8e8ee"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Lock body */}
      <rect
        x="18.5"
        y="25.5"
        width="19"
        height="14.5"
        rx="2.5"
        fill="#13101b"
        stroke="#d8d7e0"
        strokeWidth="1.4"
      />
      {/* Keyhole */}
      <circle cx="28" cy="31.5" r="2" fill="#b39de6" />
      <path d="M28 33.2V36.4" stroke="#b39de6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Authorial pentagram star for feedback ratings.
 * Crisp fine outline when empty; luminous silver-lilac pentagram when filled.
 */
export function PentagramStar({
  filled,
  className = "h-5 w-5",
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="12"
        stroke={filled ? "#b39de6" : "#787582"}
        strokeOpacity={filled ? 0.72 : 0.45}
        strokeWidth={filled ? 1.15 : 0.9}
        fill={filled ? "rgba(179, 157, 230, 0.14)" : "transparent"}
      />
      {/* Continuous 5-point pentagram path */}
      <path
        d="M14 4.2L19.7 21.8L4.8 11H23.2L8.3 21.8L14 4.2Z"
        stroke={filled ? "#ecebf4" : "#8b8896"}
        strokeWidth={filled ? 1.35 : 1.05}
        strokeLinejoin="round"
        fill={filled ? "rgba(216, 204, 245, 0.28)" : "none"}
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
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
