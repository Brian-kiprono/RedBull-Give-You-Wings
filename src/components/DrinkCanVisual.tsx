import type { DrinkVariant } from '../data/redbullData';

interface DrinkCanVisualProps {
  variant: DrinkVariant;
}

export function DrinkCanVisual({ variant }: DrinkCanVisualProps) {
  return (
    <div className="relative flex items-center justify-center py-8">
      {/* Subtle metallic ambient glow behind the can matching the active edition */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-30 blur-3xl transition-colors duration-300"
        style={{ backgroundColor: variant.accentHex }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 180 340"
        className="relative h-72 w-auto drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)] transition-transform duration-300"
        role="img"
        aria-label={`${variant.name} 250ml aluminum can`}
      >
        <defs>
          <linearGradient id={`canBody-${variant.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={variant.canPrimaryColor} />
            <stop offset="28%" stopColor={variant.canSecondaryColor} />
            <stop offset="52%" stopColor={variant.canPrimaryColor} />
            <stop offset="82%" stopColor={variant.canSecondaryColor} />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
          <linearGradient id="canRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="35%" stopColor="#F8FAFC" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* Top Rim */}
        <path d="M36 22 L144 22 L138 36 L42 36 Z" fill="url(#canRim)" />
        <ellipse cx="90" cy="22" rx="54" ry="7" fill="#CBD5E1" />
        <ellipse cx="90" cy="21" rx="44" ry="4.5" fill="#475569" />

        {/* Main Cylindrical Body */}
        <path
          d="M36 36 L144 36 L144 306 L136 322 L44 322 L36 306 Z"
          fill={`url(#canBody-${variant.id})`}
        />

        {/* Diagonal Graphic Panel for Classic / Sugarfree split contrast */}
        <polygon
          points="36,115 144,68 144,210 36,258"
          fill={variant.canSecondaryColor}
          fillOpacity="0.22"
        />

        {/* Specular Vertical Highlight */}
        <rect x="50" y="36" width="10" height="270" fill="#FFFFFF" fillOpacity="0.18" />
        <rect x="64" y="36" width="3" height="270" fill="#FFFFFF" fillOpacity="0.1" />

        {/* Wordmark & Solar Disc Mark */}
        <text
          x="90"
          y="96"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="700"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="1"
        >
          Red Bull
        </text>

        {/* Twin-Bull Sun Crest */}
        <circle cx="90" cy="148" r="22" fill="#FFCC00" />
        <path
          d="M44 162 C56 150, 68 144, 82 147 L88 156 C76 154, 62 158, 52 167 Z"
          fill="#DB0A40"
        />
        <path
          d="M136 162 C124 150, 112 144, 98 147 L92 156 C104 154, 118 158, 128 167 Z"
          fill="#DB0A40"
        />

        {/* Edition Label */}
        <text
          x="90"
          y="214"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="12"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="0.8"
        >
          {variant.editionLabel.toUpperCase()}
        </text>
        <text
          x="90"
          y="292"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="11"
          fontWeight="500"
          fontFamily="DM Sans, sans-serif"
        >
          {variant.stats.volume}
        </text>

        {/* Bottom Aluminum Foot */}
        <path d="M44 322 L136 322 L130 330 L50 330 Z" fill="url(#canRim)" />
      </svg>
    </div>
  );
}
