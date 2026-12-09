interface CraftDiagramSvgProps {
  type: 'trees' | 'ornaments' | 'santa' | 'sculpture' | 'decoration' | 'wearable';
}

export function HeroBlueprintSvg() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#EFEAE0]">
      <svg
        viewBox="0 0 560 420"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Geometric maker-blueprint illustration featuring layered newspaper Christmas trees, a paper star ornament, a Santa tube figure, and brass craft scissors"
        role="img"
      >
        <defs>
          <pattern
            id="grid-hero-blueprint"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#D6CEBE"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="560" height="420" fill="url(#grid-hero-blueprint)" />

        {/* Subtle drafting border marks */}
        <g stroke="#B8AF9E" strokeWidth="1" fill="none">
          <path d="M 24 38 V 24 H 38" />
          <path d="M 522 24 H 536 V 38" />
          <path d="M 24 342 V 356 H 38" />
          <path d="M 522 356 H 536 V 342" />
        </g>

        <text
          x="36"
          y="42"
          fill="#5C625D"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="0.06em"
        >
          FIG. 00 · CHRISTMAS CRAFTS WORKBENCH BLUEPRINT
        </text>

        {/* Left: Layered Newspaper Pine Tree */}
        <g
          stroke="#143628"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="150,92 106,154 194,154" fill="#E3D9C6" />
          <polygon points="150,136 86,216 214,216" fill="#D8CCB4" />
          <polygon points="150,192 66,286 234,286" fill="#E3D9C6" />
          <rect
            x="132"
            y="286"
            width="36"
            height="42"
            fill="#B8862D"
            fillOpacity="0.35"
          />
          <line
            x1="150"
            y1="92"
            x2="150"
            y2="328"
            stroke="#9A9182"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          {/* Gold Topper Star */}
          <polygon
            points="150,62 156,75 170,76 159,85 162,98 150,90 138,98 141,85 130,76 144,75"
            fill="#B8862D"
            fillOpacity="0.65"
            stroke="#9E2A2B"
            strokeWidth="1.5"
          />
        </g>

        {/* Center-Top: Folded Bethlehem Paper Star & Bottle Cap Ornament */}
        <g
          stroke="#143628"
          strokeWidth="1.85"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line
            x1="310"
            y1="54"
            x2="310"
            y2="88"
            stroke="#9E2A2B"
            strokeDasharray="3 3"
            strokeWidth="1.4"
          />
          <polygon
            points="310,88 327,134 374,152 327,170 310,216 293,170 246,152 293,134"
            fill="#E3D9C6"
          />
          <line
            x1="310"
            y1="88"
            x2="310"
            y2="216"
            stroke="#9A9182"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <line
            x1="246"
            y1="152"
            x2="374"
            y2="152"
            stroke="#9A9182"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <circle cx="310" cy="152" r="9" fill="#9E2A2B" fillOpacity="0.28" />
        </g>

        {/* Right: Cardboard-Tube & Paper-Cone Santa Figure */}
        <g
          stroke="#143628"
          strokeWidth="1.85"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect
            x="408"
            y="194"
            width="72"
            height="76"
            rx="5"
            fill="#9E2A2B"
            fillOpacity="0.22"
          />
          <line x1="408" y1="234" x2="480" y2="234" strokeWidth="2.4" />
          <rect
            x="434"
            y="225"
            width="20"
            height="17"
            fill="#B8862D"
            fillOpacity="0.55"
          />
          <circle cx="444" cy="168" r="24" fill="#E3D9C6" />
          <polygon points="424,174 464,174 444,206" fill="#FAF8F3" />
          <polygon
            points="444,108 412,158 476,158"
            fill="#9E2A2B"
            fillOpacity="0.3"
          />
          <rect x="410" y="152" width="68" height="10" rx="5" fill="#FAF8F3" />
          <circle cx="444" cy="105" r="7" fill="#FAF8F3" />
        </g>

        {/* Lower-Center-Right: Craft Scissors & Dashed Cut Line Blueprint */}
        <g
          stroke="#143628"
          strokeWidth="1.75"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line
            x1="256"
            y1="296"
            x2="378"
            y2="296"
            stroke="#9E2A2B"
            strokeDasharray="6 5"
            strokeWidth="1.8"
          />
          <circle cx="384" cy="296" r="4" fill="#9E2A2B" stroke="none" />
          {/* Geometric Scissors */}
          <path d="M 332 296 L 282 276 L 318 296 Z" fill="#D8CCB4" />
          <path d="M 332 296 L 282 316 L 318 296 Z" fill="#E3D9C6" />
          <circle cx="336" cy="283" r="11" fill="#B8862D" fillOpacity="0.35" />
          <circle cx="336" cy="309" r="11" fill="#B8862D" fillOpacity="0.35" />
          <circle cx="322" cy="296" r="3.5" fill="#143628" />

          {/* Bottle Cap Medallion */}
          <circle cx="456" cy="310" r="22" fill="#DFD5C0" strokeDasharray="4 3" />
          <circle cx="456" cy="310" r="14" fill="#9E2A2B" fillOpacity="0.18" />
          <circle cx="456" cy="310" r="5" fill="#B8862D" fillOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

export default function CraftDiagramSvg({ type }: CraftDiagramSvgProps) {
  if (type === 'trees') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <defs>
            <pattern
              id="grid-trees"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#D6CEBE"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-trees)" />
          {/* Layered Newspaper Pine Trees Blueprint */}
          <g
            stroke="#143628"
            strokeWidth="1.65"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Main Layered Pine Tree */}
            <polygon points="125,36 102,68 148,68" fill="#E3D9C6" />
            <polygon points="125,58 92,98 158,98" fill="#D8CCB4" />
            <polygon points="125,84 82,128 168,128" fill="#E3D9C6" />
            <rect x="116" y="128" width="18" height="20" fill="#B8862D" fillOpacity="0.35" />
            {/* Center fold guide & star topper */}
            <line x1="125" y1="36" x2="125" y2="148" stroke="#9A9182" strokeDasharray="3 3" strokeWidth="1" />
            <polygon points="125,22 128,28 135,28 129,32 131,38 125,34 119,38 121,32 115,28 122,28" fill="#B8862D" fillOpacity="0.65" stroke="#9E2A2B" strokeWidth="1.2" />

            {/* Accordion Cone Tree Companion */}
            <polygon points="222,52 192,134 252,134" fill="#9E2A2B" fillOpacity="0.16" />
            <line x1="222" y1="52" x2="222" y2="134" strokeDasharray="3 3" />
            <line x1="207" y1="94" x2="237" y2="94" stroke="#9A9182" strokeDasharray="3 3" strokeWidth="1" />
            <rect x="215" y="134" width="14" height="14" fill="#DFD5C0" />
          </g>
          <text
            x="24"
            y="164"
            fill="#5C625D"
            fontSize="10"
            fontFamily="monospace"
          >
            FIG. 01 · LAYERED PAPER PINES
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'ornaments') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <defs>
            <pattern
              id="grid-ornaments"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#D6CEBE"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-ornaments)" />
          {/* Paper Star & Bottle Cap Ornament Blueprint */}
          <g
            stroke="#143628"
            strokeWidth="1.65"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Hanging Star */}
            <line x1="112" y1="16" x2="112" y2="38" stroke="#9E2A2B" strokeDasharray="2 2" strokeWidth="1.2" />
            <polygon
              points="112,38 125,74 162,88 125,102 112,138 99,102 62,88 99,74"
              fill="#E3D9C6"
            />
            <line x1="112" y1="38" x2="112" y2="138" stroke="#9A9182" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="62" y1="88" x2="162" y2="88" stroke="#9A9182" strokeDasharray="3 3" strokeWidth="1" />
            <circle cx="112" cy="88" r="7" fill="#9E2A2B" fillOpacity="0.24" />

            {/* Bottle Cap Bauble */}
            <line x1="222" y1="16" x2="222" y2="48" stroke="#9E2A2B" strokeDasharray="2 2" strokeWidth="1.2" />
            <circle cx="222" cy="52" r="5" fill="#B8862D" fillOpacity="0.45" />
            <circle cx="222" cy="92" r="34" fill="#DFD5C0" strokeDasharray="4 3" />
            <circle cx="222" cy="92" r="24" fill="#9E2A2B" fillOpacity="0.18" />
            <circle cx="222" cy="92" r="10" fill="#B8862D" fillOpacity="0.4" />
          </g>
          <text
            x="24"
            y="164"
            fill="#5C625D"
            fontSize="10"
            fontFamily="monospace"
          >
            FIG. 02 · PAPER STAR &amp; BOTTLE CAP
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'santa') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <defs>
            <pattern
              id="grid-santa"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#D6CEBE"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-santa)" />
          {/* Cardboard Tube & Paper Cone Santa Blueprint */}
          <g
            stroke="#143628"
            strokeWidth="1.65"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Tube Body */}
            <rect x="116" y="88" width="56" height="58" rx="4" fill="#9E2A2B" fillOpacity="0.2" />
            {/* Belt & Buckle */}
            <line x1="116" y1="118" x2="172" y2="118" strokeWidth="2" />
            <rect x="137" y="112" width="14" height="12" fill="#B8862D" fillOpacity="0.5" />
            {/* Head & Beard */}
            <circle cx="144" cy="70" r="18" fill="#E3D9C6" />
            <polygon points="128,74 160,74 144,98" fill="#FAF8F3" />
            {/* Folded Cone Hat */}
            <polygon points="144,24 120,62 168,62" fill="#9E2A2B" fillOpacity="0.28" />
            <rect x="118" y="58" width="52" height="8" rx="4" fill="#FAF8F3" />
            <circle cx="144" cy="22" r="5" fill="#FAF8F3" />

            {/* Side Gift/Tag Shape */}
            <rect x="206" y="102" width="42" height="44" rx="2" fill="#DFD5C0" />
            <line x1="227" y1="102" x2="227" y2="146" stroke="#9E2A2B" />
            <line x1="206" y1="124" x2="248" y2="124" stroke="#9E2A2B" />
            <circle cx="221" cy="96" r="5" fill="#9E2A2B" fillOpacity="0.2" />
            <circle cx="233" cy="96" r="5" fill="#9E2A2B" fillOpacity="0.2" />
          </g>
          <text
            x="24"
            y="164"
            fill="#5C625D"
            fontSize="10"
            fontFamily="monospace"
          >
            FIG. 03 · PAPER CONE &amp; TUBE SANTA
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'sculpture') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="grid-sculpture"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#D6CEBE"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-sculpture)" />
          {/* Geometric folded reindeer sculpture blueprint */}
          <g
            stroke="#143628"
            strokeWidth="1.75"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Body */}
            <polygon points="110,95 190,95 205,120 105,120" fill="#E3D9C6" />
            {/* Neck & Head */}
            <polygon points="178,95 204,58 228,62 214,82 194,95" fill="#D8CCB4" />
            {/* Antlers */}
            <path d="M204,58 L194,32 M199,45 L186,42 M204,58 L216,30 M210,44 L222,40" stroke="#9E2A2B" />
            {/* Legs */}
            <line x1="115" y1="120" x2="108" y2="152" />
            <line x1="130" y1="120" x2="132" y2="152" />
            <line x1="184" y1="120" x2="180" y2="152" />
            <line x1="198" y1="120" x2="205" y2="152" />
            {/* Fold & cut guides */}
            <line x1="90" y1="152" x2="225" y2="152" stroke="#9A9182" strokeDasharray="4 4" strokeWidth="1" />
          </g>
          <text
            x="24"
            y="164"
            fill="#5C625D"
            fontSize="10"
            fontFamily="monospace"
          >
            FIG. 04 · CARDBOARD &amp; WIRE FORM
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'decoration') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="grid-decor"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#D6CEBE"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-decor)" />
          {/* Hanging Garland & Lantern Blueprint */}
          <path
            d="M 24 38 Q 160 88 296 38"
            fill="none"
            stroke="#5C4D3B"
            strokeWidth="1.5"
          />
          <g stroke="#143628" strokeWidth="1.5">
            <polygon points="84,56 72,90 96,90" fill="#DFD5C0" />
            <polygon points="160,64 142,114 178,114" fill="#9E2A2B" fillOpacity="0.18" />
            <line x1="160" y1="64" x2="160" y2="114" strokeDasharray="3 3" />
            <circle cx="236" cy="76" r="18" fill="#DFD5C0" />
            <path d="M236,58 L236,94 M218,76 L254,76" stroke="#9A9182" strokeWidth="1" />
          </g>
          <text
            x="24"
            y="164"
            fill="#5C625D"
            fontSize="10"
            fontFamily="monospace"
          >
            FIG. 05 · GARLAND &amp; LANTERN RIG
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#EFEAE0]">
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id="grid-wearable"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#D6CEBE"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="320" height="180" fill="url(#grid-wearable)" />
        {/* Pleated crown & upcycled fabric brooch */}
        <g stroke="#143628" strokeWidth="1.6" fill="none">
          <polygon
            points="72,118 82,62 114,88 144,48 174,88 206,62 216,118"
            fill="#E3D9C6"
          />
          <line x1="82" y1="62" x2="96" y2="118" strokeDasharray="3 3" />
          <line x1="144" y1="48" x2="144" y2="118" strokeDasharray="3 3" />
          <line x1="206" y1="62" x2="192" y2="118" strokeDasharray="3 3" />
          <circle cx="250" cy="86" r="22" fill="#9E2A2B" fillOpacity="0.16" />
          <circle cx="250" cy="86" r="8" fill="#B8862D" fillOpacity="0.45" />
        </g>
        <text
          x="24"
          y="164"
          fill="#5C625D"
          fontSize="10"
          fontFamily="monospace"
        >
          FIG. 06 · PLEATED CROWN &amp; BROOCH
        </text>
      </svg>
    </div>
  );
}
