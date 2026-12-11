import React from 'react';
import type {
  GuitarBand,
  MaracaFill,
  SizeLevel,
  StrikerType,
  TrumpetLength,
} from '../audio/physicalSoundBank';

export const PaperPlateSVG: React.FC<{ size?: number }> = ({ size = 128 }) => {
  const flutes = Array.from({ length: 28 }, (_, i) => {
    const angle = (i * 360) / 28;
    return (
      <line
        key={i}
        x1="100"
        y1="14"
        x2="100"
        y2="34"
        stroke="#D6D3CD"
        strokeWidth="2.4"
        strokeLinecap="round"
        transform={`rotate(${angle} 100 100)`}
      />
    );
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <defs>
        <radialGradient id="paperBase" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F5F3EE" />
          <stop offset="100%" stopColor="#E6E2D8" />
        </radialGradient>
        <radialGradient id="paperInner" cx="48%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EFECE4" />
        </radialGradient>
      </defs>
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="url(#paperBase)"
        stroke="#C9C4B9"
        strokeWidth="3"
      />
      {flutes}
      <circle
        cx="100"
        cy="100"
        r="62"
        fill="url(#paperInner)"
        stroke="#DDD9CE"
        strokeWidth="2.5"
      />
      <circle
        cx="100"
        cy="100"
        r="54"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.9"
      />
    </svg>
  );
};

export const PlasticPlateSVG: React.FC<{ size?: number }> = ({ size = 128 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    aria-hidden="true"
    className="drop-shadow-sm"
  >
    <defs>
      <linearGradient id="plasticOuter" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="48%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <radialGradient id="plasticWell" cx="38%" cy="34%" r="65%">
        <stop offset="0%" stopColor="#BAE6FD" />
        <stop offset="55%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </radialGradient>
    </defs>
    <circle
      cx="100"
      cy="100"
      r="90"
      fill="url(#plasticOuter)"
      stroke="#0369A1"
      strokeWidth="3"
    />
    <circle
      cx="100"
      cy="100"
      r="64"
      fill="url(#plasticWell)"
      stroke="#E0F2FE"
      strokeWidth="2.5"
      opacity="0.95"
    />
    <path
      d="M44 68 A68 68 0 0 1 132 38"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      opacity="0.6"
    />
    <path
      d="M66 138 A48 48 0 0 0 138 122"
      fill="none"
      stroke="#075985"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.35"
    />
  </svg>
);

export const MetalPieTinSVG: React.FC<{ size?: number }> = ({ size = 128 }) => {
  const crimps = Array.from({ length: 36 }, (_, i) => {
    const angle = (i * 360) / 36;
    return (
      <rect
        key={i}
        x="97"
        y="9"
        width="6"
        height="16"
        rx="2"
        fill={i % 2 === 0 ? '#E2E8F0' : '#94A3B8'}
        transform={`rotate(${angle} 100 100)`}
      />
    );
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="foilOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="30%" stopColor="#CBD5E1" />
          <stop offset="55%" stopColor="#FFFFFF" />
          <stop offset="80%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="foilBase" x1="20%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="38%" stopColor="#F8FAFC" />
          <stop offset="68%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <circle
        cx="100"
        cy="100"
        r="92"
        fill="url(#foilOuter)"
        stroke="#64748B"
        strokeWidth="2.5"
      />
      {crimps}
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="url(#foilBase)"
        stroke="#64748B"
        strokeWidth="2"
      />
      <circle
        cx="100"
        cy="100"
        r="58"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        opacity="0.8"
      />
      <circle
        cx="100"
        cy="100"
        r="40"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2"
        opacity="0.7"
      />
      <path
        d="M52 74 L132 48"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};

export const StrikerIconSVG: React.FC<{ striker: StrikerType; size?: number }> =
  ({ striker, size = 32 }) => {
    if (striker === 'hand') {
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M15 22V10a2 2 0 1 1 4 0v9m0-11a2 2 0 1 1 4 0v11m0-9a2 2 0 1 1 4 0v10m0-7a2 2 0 1 1 4 0v11c0 6-4.2 10-10 10h-2.5c-4.2 0-7.4-2.5-9.2-6.1l-2.6-5.2a2.1 2.1 0 0 1 3.5-2.3L15 22z"
            fill="#FDBA74"
            stroke="#9A3412"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    if (striker === 'spoon') {
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <ellipse
            cx="26"
            cy="12"
            rx="7"
            ry="9.5"
            transform="rotate(38 26 12)"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          <path
            d="M20 18 L8 32"
            stroke="#0284C7"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M20 18 L8 32"
            stroke="#BAE6FD"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M7 33 L32 8"
          stroke="#92400E"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M7 33 L32 8"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M11 35 L35 16"
          stroke="#78350F"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.82"
        />
      </svg>
    );
  };

export const PlasticCupSVG: React.FC<{
  sizeLevel: SizeLevel;
  pixelSize?: number;
  inverted?: boolean;
}> = ({ sizeLevel, pixelSize, inverted = false }) => {
  const defaultPx = { small: 74, medium: 102, large: 132 }[sizeLevel];
  const px = pixelSize ?? defaultPx;
  const palette = {
    small: { top: '#FB7185', mid: '#E11D48', dark: '#9F1239', rim: '#FFF1F2' },
    medium: { top: '#FBBF24', mid: '#D97706', dark: '#92400E', rim: '#FFFBEB' },
    large: { top: '#818CF8', mid: '#4338CA', dark: '#312E81', rim: '#EEF2FF' },
  }[sizeLevel];

  const gradId = `cupGrad-${sizeLevel}-${inverted ? 'inv' : 'up'}`;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 140 140"
      aria-hidden="true"
      className="drop-shadow-sm"
      style={inverted ? { transform: 'rotate(180deg)' } : undefined}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={palette.dark} />
          <stop offset="32%" stopColor={palette.top} />
          <stop offset="68%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.dark} />
        </linearGradient>
      </defs>
      {/* Cup body */}
      <path
        d="M26 24 L40 120 C42 128 98 128 100 120 L114 24 Z"
        fill={`url(#${gradId})`}
        stroke={palette.dark}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Horizontal cup ridges */}
      <path
        d="M32 54 Q70 62 108 54"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        opacity="0.4"
      />
      <path
        d="M35 76 Q70 84 105 76"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        opacity="0.35"
      />
      {/* Vertical glossy highlight */}
      <path
        d="M46 34 L53 112"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.32"
      />
      {/* Rolled rim */}
      <ellipse
        cx="70"
        cy="24"
        rx="46"
        ry="11"
        fill={palette.rim}
        stroke={palette.dark}
        strokeWidth="2.8"
      />
      <ellipse
        cx="70"
        cy="24"
        rx="37"
        ry="7"
        fill={palette.dark}
        opacity="0.22"
      />
    </svg>
  );
};

export const SpoonEggMaracaSVG: React.FC<{
  fill: MaracaFill;
  hasSpoonHandle: boolean;
}> = ({ fill, hasSpoonHandle }) => {
  return (
    <svg
      width="176"
      height="196"
      viewBox="0 0 180 200"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="eggGrad" x1="20%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
        <linearGradient id="spoonPlastic" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      {/* Two plastic spoons taped around the egg */}
      {hasSpoonHandle && (
        <g>
          {/* Left spoon hugging egg */}
          <path
            d="M42 78 C36 42 54 18 76 16 L84 116 L84 186 C84 191 74 191 74 186 L72 118 C54 112 45 96 42 78 Z"
            fill="url(#spoonPlastic)"
            stroke="#0284C7"
            strokeWidth="2.8"
          />
          {/* Right spoon hugging egg */}
          <path
            d="M138 78 C144 42 126 18 104 16 L96 116 L96 186 C96 191 106 191 106 186 L108 118 C126 112 135 96 138 78 Z"
            fill="url(#spoonPlastic)"
            stroke="#0284C7"
            strokeWidth="2.8"
          />
        </g>
      )}

      {/* Yellow Plastic Egg */}
      <ellipse
        cx="90"
        cy="72"
        rx="44"
        ry="54"
        fill="url(#eggGrad)"
        stroke="#A16207"
        strokeWidth="3"
      />
      {/* Egg seam */}
      <path
        d="M46 72 Q90 82 134 72"
        fill="none"
        stroke="#A16207"
        strokeWidth="2.4"
        strokeDasharray="5 3"
      />
      {/* Cutaway acoustic window showing filling */}
      <ellipse
        cx="90"
        cy="74"
        rx="28"
        ry="24"
        fill="#FFFBEB"
        stroke="#CA8A04"
        strokeWidth="2"
      />

      {fill === 'rice' && (
        <g fill="#E7E5E4" stroke="#A8A29E" strokeWidth="0.9">
          <ellipse cx="76" cy="74" rx="4.5" ry="2" transform="rotate(-22 76 74)" />
          <ellipse cx="86" cy="68" rx="4.5" ry="2" transform="rotate(15 86 68)" />
          <ellipse cx="98" cy="70" rx="4.5" ry="2" transform="rotate(-35 98 70)" />
          <ellipse cx="106" cy="77" rx="4.5" ry="2" transform="rotate(24 106 77)" />
          <ellipse cx="82" cy="82" rx="4.5" ry="2" transform="rotate(12 82 82)" />
          <ellipse cx="94" cy="84" rx="4.5" ry="2" transform="rotate(-14 94 84)" />
          <ellipse cx="73" cy="83" rx="4.5" ry="2" transform="rotate(35 73 83)" />
          <ellipse cx="102" cy="86" rx="4.5" ry="2" transform="rotate(-8 102 86)" />
          <ellipse cx="90" cy="76" rx="4.5" ry="2" transform="rotate(42 90 76)" />
        </g>
      )}

      {fill === 'beans' && (
        <g>
          <ellipse
            cx="78"
            cy="72"
            rx="9"
            ry="6"
            transform="rotate(-20 78 72)"
            fill="#9A3412"
            stroke="#431407"
            strokeWidth="1.5"
          />
          <ellipse
            cx="98"
            cy="69"
            rx="9"
            ry="6"
            transform="rotate(22 98 69)"
            fill="#B45309"
            stroke="#451A03"
            strokeWidth="1.5"
          />
          <ellipse
            cx="88"
            cy="84"
            rx="9.5"
            ry="6"
            transform="rotate(-8 88 84)"
            fill="#7C2D12"
            stroke="#431407"
            strokeWidth="1.5"
          />
          <ellipse
            cx="104"
            cy="83"
            rx="8.5"
            ry="5.5"
            transform="rotate(32 104 83)"
            fill="#9A3412"
            stroke="#431407"
            strokeWidth="1.5"
          />
        </g>
      )}

      {fill === 'beads' && (
        <g>
          <circle cx="77" cy="72" r="6.5" fill="#E11D48" stroke="#881337" strokeWidth="1.4" />
          <circle cx="92" cy="66" r="6.5" fill="#0D9488" stroke="#134E4A" strokeWidth="1.4" />
          <circle cx="105" cy="75" r="6.5" fill="#4338CA" stroke="#1E1B4B" strokeWidth="1.4" />
          <circle cx="84" cy="84" r="6.5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.4" />
          <circle cx="98" cy="85" r="6.5" fill="#EC4899" stroke="#831843" strokeWidth="1.4" />
          <circle cx="75" cy="70" r="1.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx="90" cy="64" r="1.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx="103" cy="73" r="1.8" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}

      {/* Masking tape wraps when handle is attached */}
      {hasSpoonHandle && (
        <g>
          {/* Upper tape around egg and spoon bowls */}
          <rect
            x="40"
            y="84"
            width="100"
            height="14"
            rx="4"
            fill="#F5E6C4"
            stroke="#C2A774"
            strokeWidth="2"
            opacity="0.94"
          />
          {/* Neck tape */}
          <rect
            x="70"
            y="126"
            width="40"
            height="16"
            rx="3"
            fill="#F5E6C4"
            stroke="#C2A774"
            strokeWidth="2"
          />
          {/* Handle base tape */}
          <rect
            x="71"
            y="162"
            width="38"
            height="15"
            rx="3"
            fill="#F5E6C4"
            stroke="#C2A774"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
};

export const PaperTrumpetSVG: React.FC<{ length: TrumpetLength }> = ({
  length,
}) => {
  if (length === 'short') {
    return (
      <svg
        width="210"
        height="136"
        viewBox="0 0 220 140"
        aria-hidden="true"
        className="drop-shadow-sm"
      >
        <defs>
          <linearGradient id="coneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="48%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#BE123C" />
          </linearGradient>
        </defs>
        {/* Mouthpiece */}
        <ellipse
          cx="46"
          cy="70"
          rx="9"
          ry="16"
          fill="#FFE4E6"
          stroke="#9F1239"
          strokeWidth="2.6"
        />
        {/* Rolled Paper Cone */}
        <path
          d="M46 54 L164 20 L164 120 L46 86 Z"
          fill="url(#coneGrad)"
          stroke="#9F1239"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Masking tape holding cone */}
        <rect
          x="104"
          y="42"
          width="14"
          height="56"
          rx="3"
          fill="#F5E6C4"
          stroke="#C2A774"
          strokeWidth="2"
          transform="rotate(-8 111 70)"
        />
        {/* Bell opening */}
        <ellipse
          cx="164"
          cy="70"
          rx="20"
          ry="50"
          fill="#881337"
          stroke="#9F1239"
          strokeWidth="3"
        />
        <ellipse cx="160" cy="70" rx="13" ry="38" fill="#4C0519" opacity="0.6" />
        {/* Sound puff */}
        <path
          d="M192 48 L208 40 M195 70 L213 70 M192 92 L208 100"
          stroke="#E11D48"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="256"
      height="136"
      viewBox="0 0 264 140"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="tubeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6CCB2" />
          <stop offset="45%" stopColor="#C89F74" />
          <stop offset="100%" stopColor="#9C6644" />
        </linearGradient>
        <linearGradient id="longBell" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A5B4FC" />
          <stop offset="50%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>
      {/* Long paper towel roll */}
      <rect
        x="22"
        y="48"
        width="148"
        height="44"
        rx="4"
        fill="url(#tubeGrad)"
        stroke="#7F4F24"
        strokeWidth="2.8"
      />
      {/* Cardboard spiral seams */}
      <path
        d="M52 48 L68 92 M96 48 L112 92 M140 48 L156 92"
        stroke="#7F4F24"
        strokeWidth="1.8"
        opacity="0.45"
      />
      {/* Mouthpiece ring */}
      <ellipse
        cx="22"
        cy="70"
        rx="8"
        ry="22"
        fill="#7F4F24"
        stroke="#582F0E"
        strokeWidth="2.5"
      />
      {/* Taped cone bell */}
      <path
        d="M164 48 L220 18 L220 122 L164 92 Z"
        fill="url(#longBell)"
        stroke="#312E81"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="156"
        y="45"
        width="16"
        height="50"
        rx="3"
        fill="#F5E6C4"
        stroke="#C2A774"
        strokeWidth="2"
      />
      <ellipse
        cx="220"
        cy="70"
        rx="18"
        ry="52"
        fill="#1E1B4B"
        stroke="#312E81"
        strokeWidth="3"
      />
      <path
        d="M244 46 L258 38 M247 70 L261 70 M244 94 L258 102"
        stroke="#4338CA"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const CupGuitarSVG: React.FC<{
  band: GuitarBand;
  plucking: boolean;
}> = ({ band, plucking }) => {
  const isThin = band === 'thin';
  return (
    <svg
      width="176"
      height="184"
      viewBox="0 0 180 190"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="guitarCup" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="35%" stopColor="#2DD4BF" />
          <stop offset="72%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#115E59" />
        </linearGradient>
      </defs>
      {/* Cup body */}
      <path
        d="M34 34 L50 156 C52 166 128 166 130 156 L146 34 Z"
        fill="url(#guitarCup)"
        stroke="#134E4A"
        strokeWidth="3"
      />
      {/* Cup opening (sound hole) */}
      <ellipse
        cx="90"
        cy="34"
        rx="56"
        ry="15"
        fill="#CCFBF1"
        stroke="#134E4A"
        strokeWidth="3"
      />
      <ellipse cx="90" cy="35" rx="46" ry="10" fill="#134E4A" opacity="0.65" />
      {/* Back rubber band loop */}
      <path
        d="M84 22 C84 14 96 14 96 22"
        fill="none"
        stroke={isThin ? '#F59E0B' : '#EA580C'}
        strokeWidth={isThin ? 4 : 9}
        strokeLinecap="round"
      />
      {/* Front pluckable rubber band stretched vertically across opening & cup */}
      <g className={plucking ? 'animate-string-pluck' : ''}>
        <line
          x1="90"
          y1="21"
          x2="90"
          y2="165"
          stroke={isThin ? '#F59E0B' : '#DC2626'}
          strokeWidth={isThin ? 4.5 : 11}
          strokeLinecap="round"
        />
        <line
          x1="89"
          y1="24"
          x2="89"
          y2="162"
          stroke="#FEF3C7"
          strokeWidth={isThin ? 1.4 : 2.5}
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
    </svg>
  );
};
