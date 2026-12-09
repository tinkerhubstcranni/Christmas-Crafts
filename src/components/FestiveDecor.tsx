export function FestiveGarlandDivider() {
  return (
    <div
      className="pointer-events-none flex items-center justify-center gap-4 py-1 text-[#143628]"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-[#D6CEBE]" />
      <svg viewBox="0 0 120 28" className="h-6 w-28 shrink-0">
        {/* Left pine & holly sprig */}
        <path
          d="M 52 14 C 38 14, 24 8, 12 14 C 24 16, 36 20, 52 14 Z"
          fill="#1D4A35"
          opacity="0.88"
        />
        <path
          d="M 46 14 C 36 6, 26 4, 18 7 C 26 11, 34 13, 46 14 Z"
          fill="#275C43"
          opacity="0.85"
        />
        {/* Right pine & holly sprig */}
        <path
          d="M 68 14 C 82 14, 96 8, 108 14 C 96 16, 84 20, 68 14 Z"
          fill="#1D4A35"
          opacity="0.88"
        />
        <path
          d="M 74 14 C 84 6, 94 4, 102 7 C 94 11, 86 13, 74 14 Z"
          fill="#275C43"
          opacity="0.85"
        />
        {/* Center gold paper star & holly berries */}
        <polygon
          points="60,4 62.6,10.5 69.5,11 64.2,15.5 65.9,22.2 60,18.5 54.1,22.2 55.8,15.5 50.5,11 57.4,10.5"
          fill="#C8963E"
        />
        <circle cx="49" cy="15.5" r="2.6" fill="#A3262A" />
        <circle cx="71" cy="15.5" r="2.6" fill="#A3262A" />
      </svg>
      <span className="h-px flex-1 bg-[#D6CEBE]" />
    </div>
  );
}

export function HollyCornerAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      {/* Holly leaves */}
      <path
        d="M 10 34 C 14 22, 24 18, 34 22 C 30 30, 22 36, 10 34 Z"
        fill="#1B4D36"
      />
      <path
        d="M 32 10 C 42 14, 46 24, 40 34 C 32 30, 28 20, 32 10 Z"
        fill="#246145"
      />
      {/* Berries */}
      <circle cx="33" cy="27" r="3.4" fill="#A3262A" />
      <circle cx="39" cy="31" r="3.1" fill="#B83236" />
      <circle cx="31" cy="34" r="2.9" fill="#8C1E22" />
    </svg>
  );
}

const SNOWFLAKES = [
  { left: '6%', size: 12, delay: '0s', duration: '14s', opacity: 0.35 },
  { left: '15%', size: 9, delay: '3s', duration: '18s', opacity: 0.28 },
  { left: '26%', size: 14, delay: '1.5s', duration: '16s', opacity: 0.32 },
  { left: '38%', size: 10, delay: '5s', duration: '20s', opacity: 0.25 },
  { left: '51%', size: 13, delay: '2s', duration: '15s', opacity: 0.34 },
  { left: '64%', size: 9, delay: '6s', duration: '19s', opacity: 0.26 },
  { left: '77%', size: 14, delay: '0.8s', duration: '17s', opacity: 0.32 },
  { left: '89%', size: 11, delay: '4s', duration: '15s', opacity: 0.3 },
];

export function GentleSnowfall() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
          className="christmas-snowflake absolute -top-6 text-[#A3262A]/40"
        >
          <path
            d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
