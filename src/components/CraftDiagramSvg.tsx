interface CraftDiagramSvgProps {
  type: 'sculpture' | 'decoration' | 'wearable';
}

export default function CraftDiagramSvg({ type }: CraftDiagramSvgProps) {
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
