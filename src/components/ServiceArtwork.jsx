import React from 'react';

/**
 * Official NOVASTREAM Brand Logo
 */
export function NovaStreamLogo({ size = 'md', showText = true, compactMobile = false }) {
  const iconSizes = {
    xs: 'w-7 h-7',
    sm: 'w-7 h-7 sm:w-8 sm:h-8',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-11 h-11',
  };
  const textSizes = {
    xs: 'text-xs sm:text-[13px]',
    sm: 'text-xs sm:text-sm',
    md: 'text-base sm:text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-2 select-none group">
      <div
        className={`relative shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          iconSizes[size] || iconSizes.md
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(0,212,255,0.32)]"
        >
          <defs>
            <linearGradient
              id="novaLogoPlayGrad"
              x1="22"
              y1="32"
              x2="46"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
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
        <span
          className={`${
            compactMobile ? 'hidden sm:inline-block font-bold tracking-wider opacity-90' : 'font-extrabold tracking-tight'
          } leading-none ${textSizes[size] || textSizes.md}`}
        >
          <span className="text-white">NOVA</span>
          <span className="text-[#00D4FF]">STREAM</span>
        </span>
      )}
    </div>
  );
}

/**
 * Vector SVG Official Brand Logos & Ambient Glow Palettes
 * Covers all 38 platforms across Streaming, Live TV, Music, Design & AI.
 */
export const BRAND_STYLES = {
  netflix: {
    glow: 'rgba(229, 9, 20, 0.56)',
    rim: 'rgba(229, 9, 20, 0.45)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/5 h-3/5">
        <path d="M18 11H26.5V53H18V11Z" fill="#B1060F" />
        <path d="M37.5 11H46V53H37.5V11Z" fill="#B1060F" />
        <path d="M18 11H26.8L46 53H37.2L18 11Z" fill="#E50914" />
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
          d="M15 26C25 12.5 51 11.5 62 27"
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
  universal: {
    glow: 'rgba(56, 189, 248, 0.5)',
    rim: 'rgba(250, 204, 21, 0.45)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <circle cx="40" cy="32" r="15" stroke="#38BDF8" strokeWidth="2" fill="rgba(56,189,248,0.14)" />
        <ellipse
          cx="40"
          cy="32"
          rx="25"
          ry="8.5"
          transform="rotate(-14 40 32)"
          stroke="#FACC15"
          strokeWidth="2.2"
          fill="none"
        />
        <text
          x="40"
          y="36"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="900"
          letterSpacing="0.5"
        >
          UNIVERSAL+
        </text>
      </svg>
    ),
  },
  dramabox: {
    glow: 'rgba(255, 46, 99, 0.55)',
    rim: 'rgba(255, 122, 89, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="dramaGrad" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF2E63" />
            <stop offset="100%" stopColor="#FF8E53" />
          </linearGradient>
        </defs>
        <rect x="12" y="12" width="40" height="40" rx="11" fill="url(#dramaGrad)" />
        <rect x="17" y="17" width="4" height="5" rx="1.2" fill="rgba(255,255,255,0.45)" />
        <rect x="17" y="42" width="4" height="5" rx="1.2" fill="rgba(255,255,255,0.45)" />
        <path d="M27 23.5L41 32L27 40.5V23.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  max: {
    glow: 'rgba(59, 82, 255, 0.62)',
    rim: 'rgba(96, 120, 255, 0.5)',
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
        <circle cx="52.5" cy="32.5" r="2.8" fill="#3B82F6" />
      </svg>
    ),
  },
  crunchyroll: {
    glow: 'rgba(244, 117, 33, 0.58)',
    rim: 'rgba(244, 117, 33, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <path
          d="M32 11C20.4 11 11 20.4 11 32C11 43.6 20.4 53 32 53C42.2 53 50.7 45.7 52.5 36C50.3 42.3 44.3 46.8 37.1 46.8C28.1 46.8 20.8 39.5 20.8 30.5C20.8 21.5 28.1 14.2 37.1 14.2C41.3 14.2 45.1 15.8 48 18.4C44.2 13.9 38.4 11 32 11Z"
          fill="#F47521"
        />
        <circle cx="38.2" cy="31" r="7.8" fill="#F47521" />
        <circle cx="40.8" cy="28.8" r="2.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  appletv: {
    glow: 'rgba(255, 255, 255, 0.36)',
    rim: 'rgba(255, 255, 255, 0.38)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        {/* Minimalist Apple emblem + tv+ */}
        <path
          d="M24.2 27.8C24.2 24.9 26.5 23.4 26.7 23.3C25.3 21.3 23.2 21 22.5 20.9C20.7 20.7 19 22 18.1 22C17.2 22 15.8 21 14.3 21C12.3 21 10.5 22.2 9.5 23.9C7.4 27.5 9 32.8 11 35.7C12 37.1 13.1 38.7 14.7 38.6C16.2 38.5 16.8 37.6 18.5 37.6C20.2 37.6 20.7 38.6 22.3 38.6C23.9 38.6 24.9 37.2 25.9 35.8C27 34.1 27.5 32.5 27.5 32.4C27.4 32.3 24.2 31.1 24.2 27.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M21.2 18.5C22 17.5 22.6 16.1 22.4 14.7C21.2 14.8 19.7 15.5 18.9 16.5C18.1 17.4 17.5 18.8 17.7 20.2C19 20.3 20.4 19.5 21.2 18.5Z"
          fill="#FFFFFF"
        />
        <text
          x="53"
          y="38"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="22"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.6"
        >
          tv+
        </text>
      </svg>
    ),
  },
  viki: {
    glow: 'rgba(12, 155, 255, 0.56)',
    rim: 'rgba(0, 212, 255, 0.46)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <text
          x="40"
          y="37"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="21"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="0.5"
        >
          VIKI
        </text>
        <path d="M22 44H58" stroke="#00D4FF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  paramount: {
    glow: 'rgba(0, 114, 255, 0.58)',
    rim: 'rgba(56, 189, 248, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle
          cx="32"
          cy="33"
          r="20"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeDasharray="2.8 3.4"
          fill="none"
        />
        <path
          d="M16 44L32 19L48 44H16Z"
          fill="rgba(0,140,255,0.3)"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M26 35L32 25L38 35L34.5 33L32 36L29.5 33L26 35Z" fill="#00D4FF" />
      </svg>
    ),
  },
  vix: {
    glow: 'rgba(255, 90, 0, 0.58)',
    rim: 'rgba(255, 158, 0, 0.48)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="vixGrad" x1="15" y1="18" x2="65" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D00" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
        </defs>
        <text
          x="40"
          y="41"
          textAnchor="middle"
          fill="url(#vixGrad)"
          fontSize="26"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          ViX
        </text>
      </svg>
    ),
  },

  /* ==================== NUEVAS PLATAFORMAS DE STREAMING ==================== */
  atresplayer: {
    glow: 'rgba(255, 0, 122, 0.56)',
    rim: 'rgba(217, 70, 239, 0.5)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="atresGrad" x1="12" y1="14" x2="68" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF007A" />
            <stop offset="100%" stopColor="#8B2CF5" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="25" r="12" fill="url(#atresGrad)" />
        <path d="M37 20L45.5 25L37 30V20Z" fill="#FFFFFF" />
        <text
          x="40"
          y="48"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="-0.2"
        >
          atresplayer
        </text>
      </svg>
    ),
  },
  dazn: {
    glow: 'rgba(255, 255, 255, 0.36)',
    rim: 'rgba(255, 255, 255, 0.45)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <rect
          x="12"
          y="12"
          width="40"
          height="40"
          rx="3"
          fill="#0B0C0E"
          stroke="#FFFFFF"
          strokeWidth="3.2"
        />
        <text
          x="32"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15.5"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="2"
        >
          DA
        </text>
        <text
          x="32"
          y="45"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15.5"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="2"
        >
          ZN
        </text>
      </svg>
    ),
  },
  flixole: {
    glow: 'rgba(227, 6, 19, 0.56)',
    rim: 'rgba(255, 199, 44, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <text
          x="42"
          y="38"
          textAnchor="middle"
          fontSize="19"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.5"
        >
          <tspan fill="#FFFFFF">Flix</tspan>
          <tspan fill="#E30613">Ol</tspan>
          <tspan fill="#FFC72C">é</tspan>
        </text>
        <path d="M22 44H62" stroke="#E30613" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  gagaoolala: {
    glow: 'rgba(255, 59, 141, 0.56)',
    rim: 'rgba(255, 138, 0, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="gagaGrad" x1="12" y1="20" x2="72" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3B8D" />
            <stop offset="52%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFD000" />
          </linearGradient>
        </defs>
        <text
          x="42"
          y="31"
          textAnchor="middle"
          fill="url(#gagaGrad)"
          fontSize="17"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          Gaga
        </text>
        <text
          x="42"
          y="46"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="0.5"
        >
          OOLala
        </text>
      </svg>
    ),
  },
  f1tv: {
    glow: 'rgba(225, 6, 0, 0.62)',
    rim: 'rgba(225, 6, 0, 0.52)',
    render: () => (
      <svg viewBox="0 0 88 64" className="w-4/5 h-4/5">
        {/* Iconic Official F1 Racing Wings + TV */}
        <path d="M11 40L24 23H47L42.5 28.5H26.5L17.5 40H11Z" fill="#E10600" />
        <path d="M22 40L29 31H41L37 36H30.5L27.5 40H22Z" fill="#E10600" />
        <path d="M41.5 40L54 23H61L48.5 40H41.5Z" fill="#E10600" />
        <text
          x="71"
          y="39.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          TV
        </text>
      </svg>
    ),
  },
  passionflix: {
    glow: 'rgba(217, 4, 41, 0.58)',
    rim: 'rgba(255, 77, 109, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="passionGrad" x1="18" y1="14" x2="66" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D6D" />
            <stop offset="100%" stopColor="#C9184A" />
          </linearGradient>
        </defs>
        <path
          d="M42 36.5C42 36.5 29 28.5 29 21.2C29 17.5 32 15 35.4 15C38.1 15 40.5 16.6 42 18.9C43.5 16.6 45.9 15 48.6 15C52 15 55 17.5 55 21.2C55 28.5 42 36.5 42 36.5Z"
          fill="url(#passionGrad)"
        />
        <text
          x="42"
          y="49"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.8"
          fontWeight="900"
          letterSpacing="0.9"
        >
          PASSIONFLIX
        </text>
      </svg>
    ),
  },
  peacock: {
    glow: 'rgba(0, 177, 64, 0.45)',
    rim: 'rgba(255, 201, 6, 0.45)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <text
          x="36"
          y="37"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.3"
        >
          peacock
        </text>
        {/* Official 6 NBC Peacock Rainbow Dots */}
        <circle cx="71" cy="17" r="2.2" fill="#FFC906" />
        <circle cx="71" cy="23" r="2.2" fill="#F37021" />
        <circle cx="71" cy="29" r="2.2" fill="#E01A4F" />
        <circle cx="71" cy="35" r="2.2" fill="#8B38A6" />
        <circle cx="71" cy="41" r="2.2" fill="#0089D0" />
        <circle cx="71" cy="47" r="2.2" fill="#00B140" />
      </svg>
    ),
  },
  plex: {
    glow: 'rgba(229, 160, 13, 0.58)',
    rim: 'rgba(229, 160, 13, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <text
          x="33"
          y="40"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="22"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.6"
        >
          ple
        </text>
        {/* Official Plex golden chevron X */}
        <path d="M53 23H59.5L67 32.5L59.5 42H53L60.5 32.5L53 23Z" fill="#E5A00D" />
        <path d="M72 23H66L61.5 29L65 33.5L72 23Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M72 42H66L61.5 36L65 31.5L72 42Z" fill="#FFFFFF" opacity="0.9" />
      </svg>
    ),
  },
  youku: {
    glow: 'rgba(0, 193, 255, 0.56)',
    rim: 'rgba(255, 94, 98, 0.48)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        {/* Official Youku Blue & Red-Orange Play Chevron */}
        <path
          d="M27 17L47 28.5"
          stroke="#00C1FF"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M27 40L47 28.5"
          stroke="#FF4B55"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <circle cx="27" cy="28.5" r="3.6" fill="#00C1FF" />
        <text
          x="40"
          y="53"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="900"
          letterSpacing="1.2"
        >
          YOUKU
        </text>
      </svg>
    ),
  },
  mangotv: {
    glow: 'rgba(255, 106, 0, 0.58)',
    rim: 'rgba(255, 160, 0, 0.5)',
    render: () => (
      <svg viewBox="0 0 80 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="mangoGrad" x1="16" y1="12" x2="64" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB000" />
            <stop offset="100%" stopColor="#FF5500" />
          </linearGradient>
        </defs>
        <rect x="20" y="11" width="40" height="29" rx="9" fill="url(#mangoGrad)" />
        <path
          d="M28 33L33 18L40 28L47 18L52 33"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <text
          x="40"
          y="52"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="0.4"
        >
          MangoTV
        </text>
      </svg>
    ),
  },
  iqiyi: {
    glow: 'rgba(0, 220, 90, 0.58)',
    rim: 'rgba(0, 220, 90, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <rect x="10" y="16" width="64" height="32" rx="10" fill="#00CC4C" />
        <text
          x="42"
          y="38.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18.5"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="0.6"
        >
          iQIYI
        </text>
      </svg>
    ),
  },
  kocowa: {
    glow: 'rgba(255, 46, 147, 0.56)',
    rim: 'rgba(0, 212, 255, 0.48)',
    render: () => (
      <svg viewBox="0 0 84 64" className="w-4/5 h-4/5">
        <defs>
          <linearGradient id="kocowaGrad" x1="12" y1="16" x2="72" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF2E93" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <path
          d="M31 15V35M31 25L45 15M35 23L47 35"
          stroke="url(#kocowaGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M53 21V29M49 25H57" stroke="#00D4FF" strokeWidth="3" strokeLinecap="round" />
        <text
          x="42"
          y="50"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="900"
          letterSpacing="1"
        >
          KOCOWA+
        </text>
      </svg>
    ),
  },

  /* ==================== TV EN VIVO ==================== */
  flujo: {
    glow: 'rgba(255, 107, 0, 0.56)',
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
        <rect
          x="11"
          y="16"
          width="42"
          height="32"
          rx="9"
          stroke="url(#flujoGrad)"
          strokeWidth="3.2"
          fill="rgba(255,90,0,0.14)"
        />
        <path d="M27 25L40 32L27 39V25Z" fill="url(#flujoGrad)" />
        <circle cx="46" cy="22" r="2.6" fill="#00D4FF" />
      </svg>
    ),
  },
  telelatino: {
    glow: 'rgba(255, 59, 48, 0.56)',
    rim: 'rgba(255, 149, 0, 0.48)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient id="tlGrad" x1="10" y1="14" x2="54" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3B30" />
            <stop offset="100%" stopColor="#FF9500" />
          </linearGradient>
        </defs>
        <rect x="11" y="16" width="42" height="32" rx="9" fill="url(#tlGrad)" />
        <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="900">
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
        <circle cx="32" cy="32" r="20" stroke="#00D4FF" strokeWidth="2.8" fill="rgba(0,212,255,0.14)" />
        <path
          d="M17 34C21 27.5 26 27.5 30 34C34 40.5 39 40.5 47 30.5"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },

  /* ==================== MÚSICA (INCLUYE DEEZER Y TIDAL) ==================== */
  youtube: {
    glow: 'rgba(255, 0, 51, 0.56)',
    rim: 'rgba(255, 59, 92, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <rect x="10" y="17" width="44" height="30" rx="9" fill="#FF0033" />
        <path d="M27.5 25L39.5 32L27.5 39V25Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  spotify: {
    glow: 'rgba(30, 215, 96, 0.56)',
    rim: 'rgba(30, 215, 96, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle cx="32" cy="32" r="21" fill="#1ED760" />
        <path
          d="M20 26.5C28 24 38 24.8 44.5 28.5"
          stroke="#0A0A0A"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M22 33C28.5 31 36.5 31.6 42 34.8"
          stroke="#0A0A0A"
          strokeWidth="3.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M24 39.2C29.2 37.7 35.4 38.2 39.6 40.6"
          stroke="#0A0A0A"
          strokeWidth="2.7"
          strokeLinecap="round"
          fill="none"
        />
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
  deezer: {
    glow: 'rgba(162, 56, 255, 0.6)',
    rim: 'rgba(192, 132, 252, 0.5)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        {/* Official Deezer Purple Heart-Wave Emblem */}
        <defs>
          <linearGradient id="deezerGrad" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#A238FF" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
        </defs>
        <path
          d="M32 49C32 49 14 38.2 14 24.8C14 19.3 18.2 15 23.4 15C27.2 15 30.4 17.3 32 20.7C33.6 17.3 36.8 15 40.6 15C45.8 15 50 19.3 50 24.8C50 38.2 32 49 32 49Z"
          fill="url(#deezerGrad)"
        />
        {/* Equalizer pulse bars inside heart */}
        <path
          d="M24 27V33M28 24V35M32 26V37M36 24V35M40 27V33"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  tidal: {
    glow: 'rgba(0, 212, 255, 0.42)',
    rim: 'rgba(255, 255, 255, 0.44)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        {/* Official TIDAL 4-Diamond Constellation */}
        <polygon points="20,20 26,26 20,32 14,26" fill="#FFFFFF" />
        <polygon points="32,20 38,26 32,32 26,26" fill="#FFFFFF" />
        <polygon points="44,20 50,26 44,32 38,26" fill="#FFFFFF" />
        <polygon points="32,32 38,38 32,44 26,38" fill="#FFFFFF" />
      </svg>
    ),
  },

  /* ==================== DISEÑO Y EDICIÓN ==================== */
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
        <path
          d="M21 24.5L49 40.5M21 39.5L49 23.5"
          stroke="#FFFFFF"
          strokeWidth="4.6"
          strokeLinecap="round"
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

  /* ==================== INTELIGENCIA ARTIFICIAL ==================== */
  chatgpt: {
    glow: 'rgba(16, 163, 127, 0.56)',
    rim: 'rgba(52, 211, 153, 0.46)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <circle
          cx="32"
          cy="32"
          r="20"
          fill="rgba(16,163,127,0.22)"
          stroke="#10A37F"
          strokeWidth="2.4"
        />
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
  gemini: {
    glow: 'rgba(56, 189, 248, 0.6)',
    rim: 'rgba(129, 140, 248, 0.52)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-3/4 h-3/4">
        <defs>
          <linearGradient
            id="geminiStar"
            x1="12"
            y1="32"
            x2="52"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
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

/**
 * Infers official brand icon key automatically if a new row is added in Google Sheets
 */
export function inferBrandIconsFromIdOrName(id = '', name = '') {
  const text = `${id} ${name}`.toLowerCase();
  const map = [
    ['netflix', 'netflix'],
    ['disney', 'disney'],
    ['prime', 'prime'],
    ['universal', 'universal'],
    ['dramabox', 'dramabox'],
    ['max', 'max'],
    ['hbo', 'max'],
    ['crunchyroll', 'crunchyroll'],
    ['apple-tv', 'appletv'],
    ['apple tv', 'appletv'],
    ['viki', 'viki'],
    ['paramount', 'paramount'],
    ['vix', 'vix'],
    ['atresplayer', 'atresplayer'],
    ['dazn', 'dazn'],
    ['flixole', 'flixole'],
    ['flixolé', 'flixole'],
    ['gaga', 'gagaoolala'],
    ['formula', 'f1tv'],
    ['f1', 'f1tv'],
    ['passionflix', 'passionflix'],
    ['peacock', 'peacock'],
    ['plex', 'plex'],
    ['youku', 'youku'],
    ['mango', 'mangotv'],
    ['iqiyi', 'iqiyi'],
    ['kocowa', 'kocowa'],
    ['flujo', 'flujo'],
    ['tele-latino', 'telelatino'],
    ['tele latino', 'telelatino'],
    ['oleada', 'oleada'],
    ['youtube', 'youtube'],
    ['spotify', 'spotify'],
    ['apple-music', 'applemusic'],
    ['apple music', 'applemusic'],
    ['deezer', 'deezer'],
    ['tidal', 'tidal'],
    ['canva', 'canva'],
    ['capcut', 'capcut'],
    ['creative cloud', 'adobecc'],
    ['adobe-cc', 'adobecc'],
    ['express', 'adobeexpress'],
    ['chatgpt', 'chatgpt'],
    ['claude', 'claude'],
    ['gemini', 'gemini'],
  ];

  const found = [];
  for (const [needle, iconKey] of map) {
    if (text.includes(needle) && !found.includes(iconKey)) {
      found.push(iconKey);
    }
  }
  return found.length > 0 ? found.slice(0, 3) : ['default'];
}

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
 */
export function ServiceArtwork({ icons = ['default'], compact = false, mode = 'card' }) {
  const effectiveMode = compact ? 'compact' : mode;
  const primary = BRAND_STYLES[icons[0]] || BRAND_STYLES.default;
  const secondary = icons[1] ? BRAND_STYLES[icons[1]] || primary : primary;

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
              <SingleSquircle
                iconKey={icons[0]}
                sizeClass="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[22px]"
              />
            </div>
            <div className="relative z-10 transform -translate-y-1.5 scale-110">
              <SingleSquircle
                iconKey={icons[1]}
                sizeClass="w-16 h-16 sm:w-24 sm:h-24 rounded-[20px] sm:rounded-[26px]"
              />
            </div>
            <div className="transform rotate-12 -translate-x-2.5 translate-y-1.5">
              <SingleSquircle
                iconKey={icons[2]}
                sizeClass="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[22px]"
              />
            </div>
          </div>
        ) : icons.length === 2 ? (
          <div className="relative flex items-center justify-center">
            <div className="transform -rotate-6 translate-x-2">
              <SingleSquircle
                iconKey={icons[0]}
                sizeClass="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[20px] sm:rounded-[24px]"
              />
            </div>
            <div className="z-20 -mx-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#0A0A0A] border border-[#00D4FF] text-[#00D4FF] text-xs font-black flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.65)]">
              +
            </div>
            <div className="transform rotate-6 -translate-x-2 z-10">
              <SingleSquircle
                iconKey={icons[1]}
                sizeClass="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[20px] sm:rounded-[24px]"
              />
            </div>
          </div>
        ) : (
          <SingleSquircle iconKey={icons[0]} sizeClass="w-20 h-20 sm:w-24 sm:h-24 rounded-[24px]" />
        )}
      </div>
    );
  }

  const isModal = effectiveMode === 'modal';

  if (icons.length >= 3) {
    const tertiary = BRAND_STYLES[icons[2]] || secondary;
    return (
      <div
        className={`relative ${
          isModal ? 'h-28' : 'h-20 sm:h-24'
        } w-full flex items-center justify-center select-none`}
      >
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
              sizeClass={
                isModal
                  ? 'w-14 h-14 rounded-2xl'
                  : 'w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-xl sm:rounded-2xl'
              }
            />
          </div>
          <div className="relative z-10 transform -translate-y-1 scale-105 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1.5">
            <SingleSquircle
              iconKey={icons[1]}
              sizeClass={
                isModal
                  ? 'w-16 h-16 rounded-[20px]'
                  : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'
              }
            />
          </div>
          <div className="transform rotate-12 -translate-x-2.5 translate-y-1 transition-transform duration-300 group-hover:-translate-x-1">
            <SingleSquircle
              iconKey={icons[2]}
              sizeClass={
                isModal
                  ? 'w-14 h-14 rounded-2xl'
                  : 'w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-xl sm:rounded-2xl'
              }
            />
          </div>
        </div>
      </div>
    );
  }

  if (icons.length === 2) {
    return (
      <div
        className={`relative ${
          isModal ? 'h-28' : 'h-20 sm:h-24'
        } w-full flex items-center justify-center select-none`}
      >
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
              sizeClass={
                isModal
                  ? 'w-16 h-16 rounded-[20px]'
                  : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'
              }
            />
          </div>
          <div className="z-20 -mx-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#0A0A0A] border border-[#00D4FF]/70 text-[#00D4FF] text-[10px] sm:text-xs font-extrabold flex items-center justify-center shadow-[0_0_12px_rgba(0,212,255,0.55)]">
            +
          </div>
          <div className="transform rotate-6 -translate-x-1.5 transition-transform duration-300 group-hover:-translate-x-0.5 z-10">
            <SingleSquircle
              iconKey={icons[1]}
              sizeClass={
                isModal
                  ? 'w-16 h-16 rounded-[20px]'
                  : 'w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-2xl sm:rounded-[18px]'
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${
        isModal ? 'h-28' : 'h-20 sm:h-24'
      } w-full flex items-center justify-center select-none`}
    >
      <div
        className="absolute w-20 sm:w-24 h-20 sm:h-24 rounded-full blur-2xl opacity-80 pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
        style={{ background: primary.glow }}
      />
      <div className="relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
        <SingleSquircle
          iconKey={icons[0]}
          sizeClass={
            isModal
              ? 'w-20 h-20 rounded-[22px]'
              : 'w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-[18px] sm:rounded-[22px]'
          }
        />
      </div>
    </div>
  );
}
