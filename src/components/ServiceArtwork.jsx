import React from 'react';

/**
 * Official NOVASTREAM Logo:
 * Thin circular border + warm cream-to-cyan gradient Play triangle + NOVA (white) STREAM (#00D4FF)
 */
export function NovaStreamLogo({ size = 'md', showText = true }) {
  const iconSizes = {
    sm: 'w-7 h-7 sm:w-8 sm:h-8',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-11 h-11',
  };
  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-2 select-none group">
      <div className={`relative shrink-0 transition-transform duration-300 group-hover:scale-105 ${iconSizes[size] || iconSizes.md}`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(0,212,255,0.32)]">
          <defs>
            <linearGradient id="novaLogoPlayGrad" x1="22" y1="32" x2="46" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE5CF" />
              <stop offset="42%" stopColor="#D6F6FF" />
              <stop offset="100%" stopColor="#00D4FF" />
            </linearGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="27"
            fill="rgba(10,10,10,0.88)"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.3"
          />
          <path
            d="M25.5 20.4C25.5 19.15 26.85 18.38 27.93 19.01L45.1 29.01C46.16 29.63 46.16 31.17 45.1 31.79L27.93 41.79C26.85 42.42 25.5 41.65 25.5 40.4V20.4Z"
            transform="translate(0, 1.6)"
            fill="url(#novaLogoPlayGrad)"
          />
        </svg>
      </div>
      {showText && (
        <span className={`font-extrabold tracking-tight leading-none ${textSizes[size] || textSizes.md}`}>
          <span className="text-white">NOVA</span>
          <span className="text-[#00D4FF]">STREAM</span>
        </span>
      )}
    </div>
  );
}

/**
 * Brand palette & SVG glyph definitions for every streaming, TV, music, design & AI service
 */
export const BRAND_STYLES = {
  netflix: {
    glow: 'rgba(229, 9, 20, 0.56)',
    rim: 'rgba(229, 9, 20, 0.45)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/5 h-3/5">
        <path d="M18 12H26.5V52H18V12Z" fill="#B1060F" />
        <path d="M37.5 12H46V52H37.5V12Z" fill="#B1060F" />
        <path d="M18 12H26.8L46 52H37.2L18 12Z" fill="#E50914" />
      </svg>
    ),
  },
  disney: {
    glow: 'rgba(0, 150, 255, 0.58)',
    rim: 'rgba(0, 212, 255, 0.48)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="disneyArc" x1="12" y1="24" x2="66" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        <path
          d="M16 26C25 13 51 12 62 27"
          stroke="url(#disneyArc)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <text
          x="36"
          y="43"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.5"
        >
          Disney
        </text>
        <path d="M66 32V42M61 37H71" stroke="#00D4FF" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
  },
  prime: {
    glow: 'rgba(0, 168, 225, 0.54)',
    rim: 'rgba(0, 168, 225, 0.44)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <text
          x="40"
          y="33"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.5"
        >
          prime
        </text>
        <path
          d="M18 41C29 48 50 48 61 40"
          stroke="#00A8E1"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M56 38.5L62.5 39.5L59.5 45"
          stroke="#00A8E1"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  flujo: {
    glow: 'rgba(255, 107, 0, 0.54)',
    rim: 'rgba(255, 138, 0, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="flujoGrad" x1="12" y1="14" x2="52" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9E00" />
            <stop offset="55%" stopColor="#FF4D00" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <rect x="11" y="16" width="42" height="32" rx="9" stroke="url(#flujoGrad)" strokeWidth="3.2" fill="rgba(255,90,0,0.14)" />
        <path d="M27 25L40 32L27 39V25Z" fill="url(#flujoGrad)" />
        <circle cx="46" cy="22" r="2.6" fill="#00D4FF" />
      </svg>
    ),
  },
  max: {
    glow: 'rgba(59, 82, 255, 0.6)',
    rim: 'rgba(96, 120, 255, 0.48)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <text
          x="40"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="23"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-1"
        >
          max
        </text>
        <circle cx="52.5" cy="32.5" r="3" fill="#3B82F6" />
      </svg>
    ),
  },
  paramount: {
    glow: 'rgba(0, 114, 255, 0.56)',
    rim: 'rgba(56, 189, 248, 0.45)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle cx="32" cy="33" r="20" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="3 3.5" fill="none" />
        <path d="M16 44L32 19L48 44H16Z" fill="rgba(0,140,255,0.28)" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M26 35L32 25L38 35L34.5 33L32 36L29.5 33L26 35Z" fill="#00D4FF" />
      </svg>
    ),
  },
  capcut: {
    glow: 'rgba(0, 212, 255, 0.5)',
    rim: 'rgba(255, 255, 255, 0.38)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <path
          d="M15 23C15 19.7 17.7 17 21 17H36C38.8 17 41 19.2 41 22V23.5L22 34.5H19C16.8 34.5 15 32.7 15 30.5V23Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />
        <path
          d="M15 41C15 44.3 17.7 47 21 47H36C38.8 47 41 44.8 41 42V40.5L22 29.5H19C16.8 29.5 15 31.3 15 33.5V41Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />
        <path d="M21 24.5L49 40.5M21 39.5L49 23.5" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" />
      </svg>
    ),
  },
  canva: {
    glow: 'rgba(139, 92, 246, 0.58)',
    rim: 'rgba(0, 212, 255, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="canvaOrb" x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7D2AE8" />
            <stop offset="52%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="22" fill="url(#canvaOrb)" />
        <text
          x="32"
          y="36.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13.5"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          Canva
        </text>
      </svg>
    ),
  },
  gemini: {
    glow: 'rgba(56, 189, 248, 0.6)',
    rim: 'rgba(129, 140, 248, 0.52)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="geminiStar" x1="12" y1="32" x2="52" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F7BFF" />
            <stop offset="55%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#7CF7FF" />
          </linearGradient>
        </defs>
        <path
          d="M32 9C33.8 23.2 40.8 30.2 55 32C40.8 33.8 33.8 40.8 32 55C30.2 40.8 23.2 33.8 9 32C23.2 30.2 30.2 23.2 32 9Z"
          fill="url(#geminiStar)"
        />
      </svg>
    ),
  },
  spotify: {
    glow: 'rgba(30, 215, 96, 0.54)',
    rim: 'rgba(30, 215, 96, 0.44)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle cx="32" cy="32" r="21" fill="#1ED760" />
        <path d="M20 26.5C28 24 38 24.8 44.5 28.5" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M22 33C28.5 31 36.5 31.6 42 34.8" stroke="#0A0A0A" strokeWidth="3.1" strokeLinecap="round" fill="none" />
        <path d="M24 39.2C29.2 37.7 35.4 38.2 39.6 40.6" stroke="#0A0A0A" strokeWidth="2.7" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  youtube: {
    glow: 'rgba(255, 0, 51, 0.54)',
    rim: 'rgba(255, 59, 92, 0.44)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <rect x="10" y="17" width="44" height="30" rx="9" fill="#FF0033" />
        <path d="M27.5 25L39.5 32L27.5 39V25Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  applemusic: {
    glow: 'rgba(250, 35, 59, 0.56)',
    rim: 'rgba(251, 92, 116, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="amGrad" x1="16" y1="50" x2="48" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FA233B" />
            <stop offset="100%" stopColor="#FF6B8B" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="21" fill="url(#amGrad)" />
        <path
          d="M27 40V23.5L41 20.5V37"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="24" cy="40.5" r="3.6" fill="#FFFFFF" />
        <circle cx="38" cy="37.5" r="3.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  appletv: {
    glow: 'rgba(255, 255, 255, 0.34)',
    rim: 'rgba(255, 255, 255, 0.36)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <text
          x="39"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="22"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.5"
        >
          tv+
        </text>
      </svg>
    ),
  },
  universal: {
    glow: 'rgba(250, 204, 21, 0.48)',
    rim: 'rgba(0, 212, 255, 0.44)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <circle cx="38" cy="32" r="16" stroke="#38BDF8" strokeWidth="2" fill="rgba(56,189,248,0.12)" />
        <ellipse cx="38" cy="32" rx="24" ry="8" transform="rotate(-14 38 32)" stroke="#FACC15" strokeWidth="2.2" fill="none" />
        <text x="38" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
          U+
        </text>
      </svg>
    ),
  },
  dramabox: {
    glow: 'rgba(255, 46, 99, 0.54)',
    rim: 'rgba(255, 122, 89, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="dramaGrad" x1="12" y1="14" x2="52" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF2E63" />
            <stop offset="100%" stopColor="#FF8E53" />
          </linearGradient>
        </defs>
        <rect x="13" y="14" width="38" height="36" rx="10" fill="url(#dramaGrad)" />
        <path d="M27 24.5L40 32L27 39.5V24.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  crunchyroll: {
    glow: 'rgba(244, 117, 33, 0.56)',
    rim: 'rgba(244, 117, 33, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <path
          d="M32 12C20.95 12 12 20.95 12 32C12 43.05 20.95 52 32 52C41.8 52 49.9 44.9 51.6 35.6C49.5 41.8 43.6 46.2 36.7 46.2C28 46.2 21 39.2 21 30.5C21 21.8 28 14.8 36.7 14.8C40.7 14.8 44.3 16.3 47.1 18.8C43.4 14.6 38 12 32 12Z"
          fill="#F47521"
        />
        <circle cx="38" cy="31" r="7.5" fill="#F47521" />
        <circle cx="40.5" cy="29" r="2.7" fill="#FFFFFF" />
      </svg>
    ),
  },
  viki: {
    glow: 'rgba(12, 155, 255, 0.54)',
    rim: 'rgba(0, 212, 255, 0.44)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <text
          x="40"
          y="39"
          textAnchor="middle"
          fill="#38BDF8"
          fontSize="22"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          VIKI
        </text>
      </svg>
    ),
  },
  vix: {
    glow: 'rgba(255, 90, 0, 0.56)',
    rim: 'rgba(255, 158, 0, 0.46)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="vixGrad" x1="15" y1="20" x2="65" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D00" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
        </defs>
        <text
          x="40"
          y="40"
          textAnchor="middle"
          fill="url(#vixGrad)"
          fontSize="25"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          ViX
        </text>
      </svg>
    ),
  },
  stella: {
    glow: 'rgba(139, 92, 246, 0.54)',
    rim: 'rgba(167, 139, 250, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <path
          d="M32 14L36.5 25.5L49 26.8L39.5 35L42.3 47.2L32 40.8L21.7 47.2L24.5 35L15 26.8L27.5 25.5L32 14Z"
          fill="rgba(139,92,246,0.35)"
          stroke="#C4B5FD"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  telelatino: {
    glow: 'rgba(255, 59, 48, 0.54)',
    rim: 'rgba(255, 149, 0, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <rect x="11" y="17" width="42" height="31" rx="8" fill="#FF3B30" />
        <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
          TL+
        </text>
      </svg>
    ),
  },
  oleada: {
    glow: 'rgba(0, 212, 255, 0.56)',
    rim: 'rgba(0, 212, 255, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle cx="32" cy="32" r="20" stroke="#00D4FF" strokeWidth="2.8" fill="rgba(0,212,255,0.12)" />
        <path
          d="M17 34C21 28 26 28 30 34C34 40 39 40 47 31"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  adobecc: {
    glow: 'rgba(255, 0, 68, 0.56)',
    rim: 'rgba(255, 75, 145, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="ccGrad" x1="10" y1="14" x2="54" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF0000" />
            <stop offset="55%" stopColor="#FF2E93" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect x="11" y="13" width="42" height="38" rx="10" fill="url(#ccGrad)" />
        <path
          d="M27 38C22.8 38 19.5 34.8 19.5 30.8C19.5 26.8 22.8 23.6 27 23.6C29.5 23.6 31.5 24.8 33.2 26.8L35.8 30C37.5 32 39.2 33 41.2 33C43.6 33 45.5 31.2 45.5 28.8C45.5 26.4 43.6 24.6 41.2 24.6C39.6 24.6 38.2 25.4 37.2 26.7"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  adobeexpress: {
    glow: 'rgba(168, 85, 247, 0.56)',
    rim: 'rgba(244, 114, 182, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="axGrad" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <rect x="11" y="13" width="42" height="38" rx="10" fill="url(#axGrad)" />
        <text x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
          Ax
        </text>
      </svg>
    ),
  },
  chatgpt: {
    glow: 'rgba(16, 163, 127, 0.56)',
    rim: 'rgba(52, 211, 153, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle cx="32" cy="32" r="20" fill="rgba(16,163,127,0.22)" stroke="#10A37F" strokeWidth="2.4" />
        <g stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round">
          <circle cx="32" cy="24" r="7" />
          <circle cx="39" cy="28" r="7" />
          <circle cx="39" cy="36" r="7" />
          <circle cx="32" cy="40" r="7" />
          <circle cx="25" cy="36" r="7" />
          <circle cx="25" cy="28" r="7" />
        </g>
      </svg>
    ),
  },
  claude: {
    glow: 'rgba(217, 119, 87, 0.56)',
    rim: 'rgba(244, 162, 97, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <g stroke="#E07A5F" strokeWidth="3.8" strokeLinecap="round">
          <line x1="32" y1="13" x2="32" y2="51" />
          <line x1="13" y1="32" x2="51" y2="32" />
          <line x1="18.5" y1="18.5" x2="45.5" y2="45.5" />
          <line x1="45.5" y1="18.5" x2="18.5" y2="45.5" />
          <line x1="23" y1="15" x2="41" y2="49" />
          <line x1="49" y1="23" x2="15" y2="41" />
        </g>
      </svg>
    ),
  },
  default: {
    glow: 'rgba(0, 212, 255, 0.48)',
    rim: 'rgba(0, 212, 255, 0.42)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/5 h-3/5">
        <path d="M24 19L45 32L24 45V19Z" fill="#00D4FF" />
      </svg>
    ),
  },
};

export function SingleSquircle({ iconKey, sizeClass = 'w-16 h-16 rounded-[18px]' }) {
  const brand = BRAND_STYLES[iconKey] || BRAND_STYLES.default;
  return (
    <div
      className={`squircle-3d flex items-center justify-center shrink-0 ${sizeClass}`}
      style={{ borderColor: brand.rim }}
    >
      {brand.render()}
    </div>
  );
}

/**
 * Renders 3D Glass Squircle App Icon or Multi-Service Combo 3D Cluster
 * Optimized for 2-column mobile grid ('card'), hero banner ('banner'), quick-view ('modal'), or cart ('compact').
 */
export function ServiceArtwork({ icons = ['default'], compact = false, mode = 'card' }) {
  const effectiveMode = compact ? 'compact' : mode;
  const primary = BRAND_STYLES[icons[0]] || BRAND_STYLES.default;
  const secondary = icons[1] ? BRAND_STYLES[icons[1]] || primary : primary;

  // 1. Compact thumbnail mode (Cart Drawer & Quick-View list items)
  if (effectiveMode === 'compact') {
    return (
      <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
        <div
          className="absolute inset-0 rounded-xl blur-md opacity-60"
          style={{ background: primary.glow }}
        />
        {icons.length > 1 ? (
          <div className="relative w-11 h-11 flex items-center justify-center">
            <div className="transform -translate-x-1.5 -rotate-6">
              <SingleSquircle iconKey={icons[0]} sizeClass="w-7 h-7 rounded-lg" />
            </div>
            <div className="transform translate-x-1.5 translate-y-0.5 rotate-6 z-10">
              <SingleSquircle iconKey={icons[1]} sizeClass="w-7 h-7 rounded-lg" />
            </div>
          </div>
        ) : (
          <SingleSquircle iconKey={icons[0]} sizeClass="w-10 h-10 rounded-xl" />
        )}
      </div>
    );
  }

  // 2. Hero Promo Banner mode (Large floating levitating 3D icons)
  if (effectiveMode === 'banner') {
    const tertiary = icons[2] ? BRAND_STYLES[icons[2]] || secondary : secondary;
    return (
      <div className="relative flex items-center justify-center select-none animate-float-3d">
        <div
          className="absolute w-36 sm:w-52 h-28 sm:h-36 rounded-full blur-3xl opacity-85 pointer-events-none"
          style={{
            background: `linear-gradient(110deg, ${primary.glow} 0%, ${secondary.glow} 55%, ${tertiary.glow} 100%)`,
          }}
        />
        {icons.length >= 3 ? (
          <div className="relative flex items-center justify-center">
            <div className="transform -rotate-12 translate-x-2.5 translate-y-1.5">
              <SingleSquircle iconKey={icons[0]} sizeClass="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[22px]" />
            </div>
            <div className="relative z-10 transform -translate-y-1.5 scale-110">
              <SingleSquircle iconKey={icons[1]} sizeClass="w-16 h-16 sm:w-24 sm:h-24 rounded-[20px] sm:rounded-[26px]" />
            </div>
            <div className="transform rotate-12 -translate-x-2.5 translate-y-1.5">
              <SingleSquircle iconKey={icons[2]} sizeClass="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[22px]" />
            </div>
          </div>
        ) : icons.length === 2 ? (
          <div className="relative flex items-center justify-center">
            <div className="transform -rotate-6 translate-x-2">
              <SingleSquircle iconKey={icons[0]} sizeClass="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[20px] sm:rounded-[24px]" />
            </div>
            <div className="z-20 -mx-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#0A0A0A] border border-[#00D4FF] text-[#00D4FF] text-xs font-black flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.65)]">
              +
            </div>
            <div className="transform rotate-6 -translate-x-2 z-10">
              <SingleSquircle iconKey={icons[1]} sizeClass="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[20px] sm:rounded-[24px]" />
            </div>
          </div>
        ) : (
          <SingleSquircle iconKey={icons[0]} sizeClass="w-20 h-20 sm:w-24 sm:h-24 rounded-[24px]" />
        )}
      </div>
    );
  }

  // 3. Default 2x2 Mobile-First Card & Quick-View Modal Showcase
  const isModal = effectiveMode === 'modal';

  if (icons.length >= 3) {
    const tertiary = BRAND_STYLES[icons[2]] || secondary;
    return (
      <div className={`relative ${isModal ? 'h-28' : 'h-20 sm:h-24'} w-full flex items-center justify-center select-none`}>
        <div
          className="absolute w-28 sm:w-36 h-16 sm:h-24 rounded-full blur-2xl opacity-75 pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
          style={{
            background: `linear-gradient(90deg, ${primary.glow} 0%, ${secondary.glow} 50%, ${tertiary.glow} 100%)`,
          }}
        />
        <div className="relative flex items-center justify-center">
          <div className="transform -rotate-12 translate-x-2.5 translate-y-1 transition-transform duration-300 group-hover:translate-x-1">
            <SingleSquircle
              iconKey={icons[0]}
              sizeClass={isModal ? 'w-14 h-14 rounded-2xl' : 'w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-xl sm:rounded-2xl'}
            />
          </div>
          <div className="relative z-10 transform -translate-y-1 scale-105 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1.5">
            <SingleSquircle
              iconKey={icons[1]}
              sizeClass={isModal ? 'w-16 h-16 rounded-[20px]' : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'}
            />
          </div>
          <div className="transform rotate-12 -translate-x-2.5 translate-y-1 transition-transform duration-300 group-hover:-translate-x-1">
            <SingleSquircle
              iconKey={icons[2]}
              sizeClass={isModal ? 'w-14 h-14 rounded-2xl' : 'w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-xl sm:rounded-2xl'}
            />
          </div>
        </div>
      </div>
    );
  }

  if (icons.length === 2) {
    return (
      <div className={`relative ${isModal ? 'h-28' : 'h-20 sm:h-24'} w-full flex items-center justify-center select-none`}>
        <div
          className="absolute w-24 sm:w-32 h-16 sm:h-24 rounded-full blur-2xl opacity-75 pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
          style={{
            background: `linear-gradient(110deg, ${primary.glow} 0%, ${secondary.glow} 100%)`,
          }}
        />
        <div className="relative flex items-center justify-center">
          <div className="transform -rotate-6 translate-x-1.5 transition-transform duration-300 group-hover:translate-x-0.5">
            <SingleSquircle
              iconKey={icons[0]}
              sizeClass={isModal ? 'w-16 h-16 rounded-[20px]' : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'}
            />
          </div>
          <div className="z-20 -mx-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#0A0A0A] border border-[#00D4FF]/70 text-[#00D4FF] text-[10px] sm:text-xs font-extrabold flex items-center justify-center shadow-[0_0_12px_rgba(0,212,255,0.55)]">
            +
          </div>
          <div className="transform rotate-6 -translate-x-1.5 transition-transform duration-300 group-hover:-translate-x-0.5 z-10">
            <SingleSquircle
              iconKey={icons[1]}
              sizeClass={isModal ? 'w-16 h-16 rounded-[20px]' : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${isModal ? 'h-28' : 'h-20 sm:h-24'} w-full flex items-center justify-center select-none`}>
      <div
        className="absolute w-20 sm:w-24 h-20 sm:h-24 rounded-full blur-2xl opacity-80 pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
        style={{ background: primary.glow }}
      />
      <div className="relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
        <SingleSquircle
          iconKey={icons[0]}
          sizeClass={isModal ? 'w-20 h-20 rounded-[22px]' : 'w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-[18px] sm:rounded-[22px]'}
        />
      </div>
    </div>
  );
}
