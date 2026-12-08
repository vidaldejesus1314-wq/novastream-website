import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ShoppingCart,
  Search,
  Sparkles,
  Flame,
  Tv,
  Film,
  Music,
  Palette,
  Cpu,
  Plus,
  Minus,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Zap,
  Check,
  Copy,
  ExternalLink,
  AlertCircle,
  Eye,
  LayoutGrid,
  GalleryHorizontalEnd,
  Send,
} from 'lucide-react';
import { NovaStreamLogo, ServiceArtwork, SingleSquircle } from './components/ServiceArtwork';

/* ============================================================================
 * 1. CONFIGURACIÓN DEL SISTEMA (CONFIG - EDITABLE)
 * ============================================================================ */
export const CONFIG = {
  WHATSAPP_NUMBER: '584149647868',
  EXCHANGE_RATE: 1180, // Tasa ref: 1.180 Bs/USDT
  TELEGRAM_RESELLERS: 'https://t.me/TU_CANAL', // Reemplazar con tu canal de Telegram
  GOOGLE_SHEET_CSV_URL: '', // Opcional: enlace CSV publicado de Google Sheets
};

/* ============================================================================
 * 2. BANNERS DEL SLIDER SUPERIOR (PREPARADO PARA IMÁGENES HECHAS CON IA)
 * ============================================================================
 * Para colocar tus propios banners hechos con IA (recomendado 1200x500px o 16:7),
 * sube la imagen a la carpeta `public/banners/` (ej: `public/banners/oferta1.jpg`)
 * y escribe la ruta en `imageUrl: '/banners/oferta1.jpg'`.
 * Mientras `imageUrl` esté vacío (''), se muestra el banner visual 3D interactivo.
 */
const PROMO_BANNERS = [
  {
    id: 'banner-cine-vip',
    imageUrl: '', // Ej: '/banners/cine-vip-ia.jpg'
    tag: 'COMBO ESTRELLA • 4K',
    title: 'Cine VIP Total',
    platforms: 'Netflix + Disney+ ESPN + Prime',
    productId: 'combo-cine-vip',
    icons: ['netflix', 'disney', 'prime'],
    gradient: 'from-[#2A0810] via-[#0D1326] to-[#081A24]',
    accentGlow: 'rgba(0, 212, 255, 0.28)',
    ctaText: 'Añadir Combo',
  },
  {
    id: 'banner-iptv-cine',
    imageUrl: '', // Ej: '/banners/iptv-cine-ia.jpg'
    tag: 'MÁS VENDIDO • EN VIVO + 4K',
    title: 'IPTV + Cine',
    platforms: 'Flujo TV (+1.000 Canales) + Netflix',
    productId: 'combo-iptv-cine',
    icons: ['flujo', 'netflix'],
    gradient: 'from-[#261207] via-[#170D1C] to-[#091722]',
    accentGlow: 'rgba(255, 115, 0, 0.26)',
    ctaText: 'Lo Quiero',
  },
  {
    id: 'banner-creador-master',
    imageUrl: '', // Ej: '/banners/creador-ia.jpg'
    tag: 'PACK CREADORES & IA',
    title: 'Creador Máster',
    platforms: 'CapCut Pro + Canva Pro + Gemini 18M',
    productId: 'combo-creador-master',
    icons: ['capcut', 'canva', 'gemini'],
    gradient: 'from-[#180C2E] via-[#0D182E] to-[#071D24]',
    accentGlow: 'rgba(139, 92, 246, 0.3)',
    ctaText: 'Añadir Pack',
  },
  {
    id: 'banner-canva-lifetime',
    imageUrl: '', // Ej: '/banners/canva-ia.jpg'
    tag: 'DIRECTO A TU CORREO',
    title: 'Canva Pro Oficial',
    platforms: 'Planes 1M, 3M, 6M, 1 Año y Lifetime',
    productId: 'canva-pro',
    icons: ['canva', 'gemini'],
    gradient: 'from-[#101935] via-[#140E29] to-[#071E26]',
    accentGlow: 'rgba(0, 212, 255, 0.3)',
    ctaText: 'Ver Planes',
  },
];

/* ============================================================================
 * GUÍA GOOGLE SHEETS CSV (OPCIONAL):
 * Columnas exactas fila 1: id, nombre, categoria, precio_usdt, disponible
 * 1) Sube `google-sheets-plantilla.csv` a Google Sheets.
 * 2) Ve a Archivo -> Compartir -> Publicar en la web -> Valores separados por comas (.csv).
 * 3) Pega el enlace en `CONFIG.GOOGLE_SHEET_CSV_URL`. Si queda vacío, usa el catálogo local.
 * ============================================================================ */

const INDIVIDUAL_CATEGORIES = [
  { id: 'streaming', label: 'Streaming', icon: Film },
  { id: 'tv', label: 'TV en Vivo', icon: Tv },
  { id: 'musica', label: 'Música', icon: Music },
  { id: 'diseno', label: 'Diseño', icon: Palette },
  { id: 'ia', label: 'IA', icon: Cpu },
];

/* ============================================================================
 * CATÁLOGO OFICIAL NOVASTREAM (PRECIOS BASE EN USDT • TASA 1.180 Bs/USDT)
 * ============================================================================ */
const DEFAULT_CATALOG = [
  // COMBOS AHORRO (10)
  {
    id: 'combo-cine-vip',
    name: 'Cine VIP',
    shortList: 'Netflix + Disney+ + Prime',
    subtitle: 'Netflix Premium + Disney+ Premium + Prime Video',
    includes: [
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Premium (con ESPN)', detail: 'Deportes en vivo • 30 días', icon: 'disney' },
      { label: 'Prime Video 4K', detail: 'Series y cine • 30 días', icon: 'prime' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    badge: 'Popular',
    badgeTone: 'cyan',
    icons: ['netflix', 'disney', 'prime'],
    priceUsdt: 9.36, // 11.050 Bs
    available: true,
    whatsappTitle: 'Combo Cine VIP (Netflix Premium + Disney+ Premium + Prime Video)',
  },
  {
    id: 'combo-iptv-cine',
    name: 'IPTV + Cine',
    shortList: 'Flujo TV + Netflix 4K',
    subtitle: 'Flujo TV + Netflix Premium',
    includes: [
      { label: 'Flujo TV HD', detail: '+1.000 canales y deportes • 30 días', icon: 'flujo' },
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    badge: 'Más Vendido',
    badgeTone: 'emerald',
    icons: ['flujo', 'netflix'],
    priceUsdt: 6.53, // 7.700 Bs
    available: true,
    whatsappTitle: 'Combo IPTV + Cine (Flujo TV + Netflix Premium)',
  },
  {
    id: 'combo-duo-imparable',
    name: 'Dúo Imparable',
    shortList: 'Netflix + Disney+ Premium',
    subtitle: 'Netflix Premium + Disney+ Premium',
    includes: [
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Premium (con ESPN)', detail: 'Canales ESPN • 30 días', icon: 'disney' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['netflix', 'disney'],
    priceUsdt: 7.84, // 9.250 Bs
    available: true,
    whatsappTitle: 'Combo Dúo Imparable (Netflix Premium + Disney+ Premium)',
  },
  {
    id: 'combo-total',
    name: 'Combo Total',
    shortList: 'Flujo TV + Netflix + Disney+',
    subtitle: 'Flujo TV + Netflix Premium + Disney+ Estándar',
    includes: [
      { label: 'Flujo TV HD', detail: '+1.000 canales en vivo • 30 días', icon: 'flujo' },
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Estándar', detail: 'Perfil privado • 30 días', icon: 'disney' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['flujo', 'netflix', 'disney'],
    priceUsdt: 8.69, // 10.250 Bs
    available: true,
    whatsappTitle: 'Combo Total (Flujo TV + Netflix Premium + Disney+ Estándar)',
  },
  {
    id: 'combo-entretenimiento-plus',
    name: 'Entretenimiento Plus',
    shortList: 'Disney+ + Max + Paramount+',
    subtitle: 'Disney+ Estándar + Max + Paramount+',
    includes: [
      { label: 'Disney+ Estándar', detail: 'Perfil privado • 30 días', icon: 'disney' },
      { label: 'Max (HBO)', detail: 'Series y cine • 30 días', icon: 'max' },
      { label: 'Paramount+', detail: 'Perfil privado • 30 días', icon: 'paramount' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['disney', 'max', 'paramount'],
    priceUsdt: 6.91, // 8.150 Bs
    available: true,
    whatsappTitle: 'Combo Entretenimiento Plus (Disney+ Estándar + Max + Paramount+)',
  },
  {
    id: 'combo-creador-master',
    name: 'Creador Máster',
    shortList: 'CapCut + Canva + Gemini 18M',
    subtitle: 'CapCut Pro 1M + Canva Pro 1M + Gemini Pro 18M',
    includes: [
      { label: 'CapCut Pro', detail: 'Sin marca de agua • 1 Mes', icon: 'capcut' },
      { label: 'Canva Pro a tu correo', detail: 'Cuenta personal • 1 Mes', icon: 'canva' },
      { label: 'Gemini Pro IA', detail: 'Plan extendido • 18 Meses', icon: 'gemini' },
    ],
    durationTag: '1M + 18M',
    category: 'combos',
    badge: 'Pro IA',
    badgeTone: 'violet',
    icons: ['capcut', 'canva', 'gemini'],
    priceUsdt: 9.49, // 11.200 Bs
    available: true,
    whatsappTitle: 'Combo Creador Máster (CapCut Pro 1M + Canva Pro 1M + Gemini Pro 18M)',
  },
  {
    id: 'combo-sonido-pro',
    name: 'Sonido Pro',
    shortList: 'Spotify 3M + YouTube 1M',
    subtitle: 'Spotify 3 Meses + YouTube Premium 1 Mes',
    includes: [
      { label: 'Spotify Premium', detail: 'Sin anuncios • 3 Meses', icon: 'spotify' },
      { label: 'YouTube Premium', detail: 'Videos + Music • 1 Mes', icon: 'youtube' },
    ],
    durationTag: '3M + 1M',
    category: 'combos',
    icons: ['spotify', 'youtube'],
    priceUsdt: 6.02, // 7.100 Bs
    available: true,
    whatsappTitle: 'Combo Sonido Pro (Spotify 3 Meses + YouTube Premium 1 Mes)',
  },
  {
    id: 'combo-noveleros',
    name: 'Noveleros',
    shortList: 'DramaBox + ViX Premium',
    subtitle: 'DramaBox + ViX Premium',
    includes: [
      { label: 'DramaBox HD', detail: 'Miniseries completas • 30 días', icon: 'dramabox' },
      { label: 'ViX Premium', detail: 'Novelas y deportes • 30 días', icon: 'vix' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['dramabox', 'vix'],
    priceUsdt: 5.93, // 7.000 Bs
    available: true,
    whatsappTitle: 'Combo Noveleros (DramaBox + ViX Premium)',
  },
  {
    id: 'combo-anime-accion',
    name: 'Anime y Acción',
    shortList: 'Crunchyroll + Prime Video',
    subtitle: 'Crunchyroll Mega Fan + Prime Video',
    includes: [
      { label: 'Crunchyroll Mega Fan', detail: 'Simulcast sin anuncios • 30 días', icon: 'crunchyroll' },
      { label: 'Prime Video 4K', detail: 'Perfil privado • 30 días', icon: 'prime' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['crunchyroll', 'prime'],
    priceUsdt: 3.05, // 3.600 Bs
    available: true,
    whatsappTitle: 'Combo Anime y Acción (Crunchyroll Mega Fan + Prime Video)',
  },
  {
    id: 'combo-duo-estudiantil',
    name: 'Dúo Estudiantil',
    shortList: 'YouTube 1M + Canva Pro 1M',
    subtitle: 'YouTube Premium 1M + Canva Pro 1M',
    includes: [
      { label: 'YouTube Premium', detail: 'Sin anuncios + Music • 1 Mes', icon: 'youtube' },
      { label: 'Canva Pro a tu correo', detail: 'Activación directa • 1 Mes', icon: 'canva' },
    ],
    durationTag: '1 Mes',
    category: 'combos',
    icons: ['youtube', 'canva'],
    priceUsdt: 2.58, // 3.050 Bs
    available: true,
    whatsappTitle: 'Combo Dúo Estudiantil (YouTube Premium 1M + Canva Pro 1M)',
  },

  // STREAMING (30 DÍAS) (13)
  {
    id: 'netflix-premium',
    name: 'Netflix Premium',
    shortMeta: 'Perfil 4K • 30 días',
    subtitle: 'Perfil privado 4K Ultra HD sin caídas • 30 días de garantía',
    durationTag: '30 Días',
    category: 'streaming',
    badge: 'Top',
    badgeTone: 'cyan',
    icons: ['netflix'],
    priceUsdt: 4.11, // 4.850 Bs
    available: true,
    whatsappTitle: 'Netflix Premium 4K (30 días)',
  },
  {
    id: 'disney-premium',
    name: 'Disney+ Premium',
    shortMeta: 'Con ESPN • 30 días',
    subtitle: 'Incluye canales ESPN en vivo + todo Disney • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['disney'],
    priceUsdt: 3.81, // 4.500 Bs
    available: true,
    whatsappTitle: 'Disney+ Premium con ESPN (30 días)',
  },
  {
    id: 'disney-estandar',
    name: 'Disney+ Estándar',
    shortMeta: 'Privado • 30 días',
    subtitle: 'Series, películas y originales Disney+ • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['disney'],
    priceUsdt: 2.84, // 3.350 Bs
    available: true,
    whatsappTitle: 'Disney+ Estándar (30 días)',
  },
  {
    id: 'universal-plus',
    name: 'Universal+',
    shortMeta: 'Privado • 30 días',
    subtitle: 'Series exclusivas y estrenos Universal+ • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['universal'],
    priceUsdt: 4.03, // 4.750 Bs
    available: true,
    whatsappTitle: 'Universal+ (30 días)',
  },
  {
    id: 'dramabox',
    name: 'DramaBox',
    shortMeta: 'Full HD • 30 días',
    subtitle: 'Acceso completo a dramas y miniseries • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['dramabox'],
    priceUsdt: 5.0, // 5.900 Bs
    available: true,
    whatsappTitle: 'DramaBox (30 días)',
  },
  {
    id: 'max-hbo',
    name: 'Max (HBO)',
    shortMeta: '4K Privado • 30 días',
    subtitle: 'Catálogo HBO, Warner y estrenos • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['max'],
    priceUsdt: 2.29, // 2.700 Bs
    available: true,
    whatsappTitle: 'Max (HBO) (30 días)',
  },
  {
    id: 'crunchyroll-megafan',
    name: 'Crunchyroll Mega Fan',
    shortMeta: 'Mega Fan • 30 días',
    subtitle: 'Anime sin anuncios y modo offline • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['crunchyroll'],
    priceUsdt: 2.12, // 2.500 Bs
    available: true,
    whatsappTitle: 'Crunchyroll Mega Fan (30 días)',
  },
  {
    id: 'apple-tv-plus',
    name: 'Apple TV+',
    shortMeta: '4K HDR • 30 días',
    subtitle: 'Series y películas Apple Originals • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['appletv'],
    priceUsdt: 2.2, // 2.600 Bs
    available: true,
    whatsappTitle: 'Apple TV+ (30 días)',
  },
  {
    id: 'viki-rakuten',
    name: 'Viki Rakuten',
    shortMeta: 'K-Dramas • 30 días',
    subtitle: 'Doramas y cine asiático sin anuncios • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['viki'],
    priceUsdt: 2.03, // 2.400 Bs
    available: true,
    whatsappTitle: 'Viki Rakuten (30 días)',
  },
  {
    id: 'prime-video',
    name: 'Prime Video',
    shortMeta: '4K Privado • 30 días',
    subtitle: 'Amazon Originals, películas y series • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['prime'],
    priceUsdt: 2.03, // 2.400 Bs
    available: true,
    whatsappTitle: 'Prime Video (30 días)',
  },
  {
    id: 'paramount-plus',
    name: 'Paramount+',
    shortMeta: 'Privado • 30 días',
    subtitle: 'Cine y series exclusivas Paramount+ • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['paramount'],
    priceUsdt: 2.2, // 2.600 Bs
    available: true,
    whatsappTitle: 'Paramount+ (30 días)',
  },
  {
    id: 'vix-premium',
    name: 'ViX Premium',
    shortMeta: 'Sin anuncios • 30 días',
    subtitle: 'Novelas, películas y fútbol en vivo • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['vix'],
    priceUsdt: 1.53, // 1.800 Bs
    available: true,
    whatsappTitle: 'ViX Premium (30 días)',
  },
  {
    id: 'stella-tv',
    name: 'Stella TV',
    shortMeta: 'Estable • 30 días',
    subtitle: 'Entretenimiento digital variado • 30 días',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['stella'],
    priceUsdt: 1.02, // 1.200 Bs
    available: true,
    whatsappTitle: 'Stella TV (30 días)',
  },

  // TV EN VIVO (3)
  {
    id: 'flujo-tv',
    name: 'Flujo TV',
    shortMeta: '+1.000 canales • 30d',
    subtitle: '30 días • +1.000 canales en vivo, cine y deportes',
    durationTag: '30 Días',
    category: 'tv',
    badge: 'Deportes',
    badgeTone: 'emerald',
    icons: ['flujo'],
    priceUsdt: 2.5, // 2.950 Bs
    available: true,
    whatsappTitle: 'Flujo TV (30 días)',
  },
  {
    id: 'tele-latino',
    name: 'Tele Latino',
    shortMeta: 'TV + Cine • 30 días',
    subtitle: '30 días • Canales latinos en vivo, series y películas',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['telelatino'],
    priceUsdt: 2.5, // 2.950 Bs
    available: true,
    whatsappTitle: 'Tele Latino (30 días)',
  },
  {
    id: 'oleada-tv',
    name: 'Oleada TV',
    shortMeta: 'Señal HD • 30 días',
    subtitle: '30 días • Señal estable HD para Smart TV y celular',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['oleada'],
    priceUsdt: 2.5, // 2.950 Bs
    available: true,
    whatsappTitle: 'Oleada TV (30 días)',
  },

  // MÚSICA (3)
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    shortMeta: 'Video + Music • 1 Mes',
    subtitle: 'YouTube sin anuncios + YouTube Music • 1 Mes',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['youtube'],
    priceUsdt: 2.03, // 2.400 Bs
    available: true,
    whatsappTitle: 'YouTube Premium (1 Mes)',
  },
  {
    id: 'spotify-premium',
    name: 'Spotify Premium',
    shortMeta: 'Sin anuncios • Offline',
    subtitle: 'Música sin anuncios y descargas offline',
    durationTag: 'Multi-Plan',
    category: 'musica',
    icons: ['spotify'],
    available: true,
    variants: [
      {
        id: 'spotify-1m',
        label: '1 Mes',
        shortLabel: '1M',
        priceUsdt: 2.5, // 2.950 Bs
        available: true,
        whatsappTitle: 'Spotify Premium (1 Mes)',
      },
      {
        id: 'spotify-3m',
        label: '3 Meses',
        shortLabel: '3M',
        priceUsdt: 5.5, // 6.500 Bs
        available: true,
        whatsappTitle: 'Spotify Premium (3 Meses)',
      },
    ],
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    shortMeta: 'Lossless • 1 Mes',
    subtitle: 'Audio Lossless y Dolby Atmos • 1 Mes',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['applemusic'],
    priceUsdt: 4.83, // 5.700 Bs
    available: true,
    whatsappTitle: 'Apple Music (1 Mes)',
  },

  // DISEÑO Y EDICIÓN (4)
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    shortMeta: 'A tu correo personal',
    subtitle: 'Activación directa a tu correo • Kit Pro e IA',
    durationTag: 'Multi-Plan',
    category: 'diseno',
    badge: 'Top',
    badgeTone: 'emerald',
    icons: ['canva'],
    available: true,
    variants: [
      {
        id: 'canva-1m',
        label: '1 Mes',
        shortLabel: '1M',
        priceUsdt: 1.1, // 1.300 Bs
        available: true,
        whatsappTitle: 'Canva Pro 1M (a tu correo)',
      },
      {
        id: 'canva-3m',
        label: '3 Meses',
        shortLabel: '3M',
        priceUsdt: 1.91, // 2.250 Bs
        available: true,
        whatsappTitle: 'Canva Pro 3M (a tu correo)',
      },
      {
        id: 'canva-6m',
        label: '6 Meses',
        shortLabel: '6M',
        priceUsdt: 3.01, // 3.550 Bs
        available: true,
        whatsappTitle: 'Canva Pro 6M (a tu correo)',
      },
      {
        id: 'canva-1y',
        label: '1 Año',
        shortLabel: '1 Año',
        priceUsdt: 3.52, // 4.150 Bs
        available: true,
        whatsappTitle: 'Canva Pro 1 Año (a tu correo)',
      },
      {
        id: 'canva-2y',
        label: '2 Años',
        shortLabel: '2 Años',
        priceUsdt: 4.53, // 5.350 Bs
        available: true,
        whatsappTitle: 'Canva Pro 2 Años (a tu correo)',
      },
      {
        id: 'canva-lifetime',
        label: 'Lifetime',
        shortLabel: 'Life',
        priceUsdt: 20.0, // 23.600 Bs
        available: true,
        whatsappTitle: 'Canva Pro Lifetime (a tu correo)',
      },
    ],
  },
  {
    id: 'capcut-pro',
    name: 'CapCut Pro',
    shortMeta: 'Sin marca de agua',
    subtitle: 'Edición 4K profesional y efectos IA sin marca de agua',
    durationTag: 'Multi-Plan',
    category: 'diseno',
    icons: ['capcut'],
    available: true,
    variants: [
      {
        id: 'capcut-1m',
        label: '1 Mes',
        shortLabel: '1M',
        priceUsdt: 4.53, // 5.350 Bs
        available: true,
        whatsappTitle: 'CapCut Pro (1 Mes)',
      },
      {
        id: 'capcut-1y',
        label: '1 Año',
        shortLabel: '1 Año',
        priceUsdt: 70.0, // 82.600 Bs
        available: true,
        whatsappTitle: 'CapCut Pro (1 Año)',
      },
    ],
  },
  {
    id: 'adobe-cc',
    name: 'Adobe Creative Cloud',
    shortMeta: 'Suite Completa • 1M',
    subtitle: 'Photoshop, Illustrator, Premiere, After Effects +20 apps • 1 Mes',
    durationTag: '1 Mes',
    category: 'diseno',
    icons: ['adobecc'],
    priceUsdt: 18.01, // 21.250 Bs
    available: true,
    whatsappTitle: 'Adobe Creative Cloud Completo (1 Mes)',
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    shortMeta: 'Plan 3 Meses',
    subtitle: 'Plantillas premium y Adobe Firefly IA • 3 Meses',
    durationTag: '3 Meses',
    category: 'diseno',
    icons: ['adobeexpress'],
    priceUsdt: 5.0, // 5.900 Bs
    available: true,
    whatsappTitle: 'Adobe Express (3 Meses)',
  },

  // INTELIGENCIA ARTIFICIAL (4)
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    shortMeta: 'OpenAI Pro • 1 Mes',
    subtitle: 'Modelos avanzados OpenAI, imágenes y archivos • 1 Mes',
    durationTag: '1 Mes',
    category: 'ia',
    badge: 'Top IA',
    badgeTone: 'cyan',
    icons: ['chatgpt'],
    priceUsdt: 6.53, // 7.700 Bs
    available: true,
    whatsappTitle: 'ChatGPT Plus (1 Mes)',
  },
  {
    id: 'claude-pro',
    name: 'Claude Pro',
    shortMeta: 'Anthropic • 1 Mes',
    subtitle: 'Máxima potencia en redacción, código y análisis • 1 Mes',
    durationTag: '1 Mes',
    category: 'ia',
    icons: ['claude'],
    priceUsdt: 20.0, // 23.600 Bs
    available: true,
    whatsappTitle: 'Claude Pro (1 Mes)',
  },
  {
    id: 'gemini-pro-18m',
    name: 'Gemini Pro 18M',
    shortMeta: 'Plan 18 Meses',
    subtitle: 'IA avanzada de Google • Suscripción extendida de 18 Meses',
    durationTag: '18 Meses',
    category: 'ia',
    badge: '18 Meses',
    badgeTone: 'cyan',
    icons: ['gemini'],
    priceUsdt: 6.53, // 7.700 Bs
    available: true,
    whatsappTitle: 'Gemini Pro (18 Meses)',
  },
  {
    id: 'gemini-plus',
    name: 'Gemini Plus',
    shortMeta: 'Multimodal Google',
    subtitle: 'Acceso avanzado Gemini Plus • Elige tu duración',
    durationTag: 'Multi-Plan',
    category: 'ia',
    icons: ['gemini'],
    available: true,
    variants: [
      {
        id: 'gemini-plus-1m',
        label: '1 Mes',
        shortLabel: '1M',
        priceUsdt: 2.2, // 2.600 Bs
        available: true,
        whatsappTitle: 'Gemini Plus (1 Mes)',
      },
      {
        id: 'gemini-plus-3m',
        label: '3 Meses',
        shortLabel: '3M',
        priceUsdt: 5.0, // 5.900 Bs
        available: true,
        whatsappTitle: 'Gemini Plus (3 Meses)',
      },
      {
        id: 'gemini-plus-6m',
        label: '6 Meses',
        shortLabel: '6M',
        priceUsdt: 8.01, // 9.450 Bs
        available: true,
        whatsappTitle: 'Gemini Plus (6 Meses)',
      },
      {
        id: 'gemini-plus-12m',
        label: '12 Meses',
        shortLabel: '12M',
        priceUsdt: 12.03, // 14.200 Bs
        available: true,
        whatsappTitle: 'Gemini Plus (12 Meses)',
      },
      {
        id: 'gemini-plus-18m',
        label: '18 Meses',
        shortLabel: '18M',
        priceUsdt: 15.0, // 17.700 Bs
        available: true,
        whatsappTitle: 'Gemini Plus (18 Meses)',
      },
    ],
  },
];

/* ============================================================================
 * UTILIDADES MATEMÁTICAS Y SINCRONIZACIÓN CSV
 * ============================================================================ */
function calculateBsPrice(priceUsdt, exchangeRate) {
  const raw = Number(priceUsdt || 0) * Number(exchangeRate || CONFIG.EXCHANGE_RATE);
  return Math.round(raw / 50) * 50;
}

function formatBs(value) {
  const rounded = Math.round(Number(value || 0));
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatUsdt(value) {
  return Number(value || 0).toFixed(2).replace('.', ',');
}

function generateOrderId() {
  return `#NS-${Math.floor(100000 + Math.random() * 900000)}`;
}

function splitCsvLine(line, delimiter = ',') {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function parseAvailableFlag(raw) {
  if (raw === undefined || raw === null || raw === '') return true;
  const normalized = String(raw)
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return !['NO', 'FALSE', '0', 'AGOTADO', 'INACTIVO', 'OFF'].includes(normalized);
}

function normalizeSheetCategory(rawCat) {
  const clean = String(rawCat || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (clean.includes('combo')) return 'combos';
  if (clean.includes('stream')) return 'streaming';
  if (clean.includes('tv') || clean.includes('vivo')) return 'tv';
  if (clean.includes('music')) return 'musica';
  if (clean.includes('disen') || clean.includes('edicion')) return 'diseno';
  if (clean.includes('ia') || clean.includes('inteligencia')) return 'ia';
  return 'streaming';
}

function applyGoogleSheetCsv(csvText, baseCatalog, baseRate) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return { catalog: baseCatalog, rate: baseRate };

  const delimiter = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
  const headers = splitCsvLine(lines[0], delimiter).map((h) =>
    h.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
  );

  const idxId = headers.indexOf('id');
  const idxNombre = headers.indexOf('nombre');
  const idxCategoria = headers.indexOf('categoria');
  const idxPrecio = headers.indexOf('precio_usdt');
  const idxDisponible = headers.indexOf('disponible');

  if (idxId === -1 || idxPrecio === -1) return { catalog: baseCatalog, rate: baseRate };

  let updatedRate = baseRate;
  const rowMap = new Map();

  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i], delimiter);
    const id = (cols[idxId] || '').trim();
    if (!id) continue;

    const rawPrice = String(cols[idxPrecio] || '').replace(',', '.').replace(/[^0-9.]/g, '');
    const parsedPrice = parseFloat(rawPrice);
    const available = idxDisponible !== -1 ? parseAvailableFlag(cols[idxDisponible]) : true;
    const nombre = idxNombre !== -1 ? (cols[idxNombre] || '').trim() : '';
    const categoria = idxCategoria !== -1 ? (cols[idxCategoria] || '').trim() : '';

    if (['TASA', 'EXCHANGE_RATE', 'CONFIG_TASA'].includes(id.toUpperCase())) {
      if (!Number.isNaN(parsedPrice) && parsedPrice > 0) updatedRate = parsedPrice;
      continue;
    }

    rowMap.set(id, {
      id,
      nombre,
      categoria,
      priceUsdt: !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
      available,
    });
  }

  const knownIds = new Set();
  const mergedCatalog = baseCatalog.map((product) => {
    knownIds.add(product.id);
    if (product.variants && product.variants.length > 0) {
      const parentOverride = rowMap.get(product.id);
      const updatedVariants = product.variants.map((variant) => {
        knownIds.add(variant.id);
        const vRow = rowMap.get(variant.id);
        if (!vRow) return variant;
        return {
          ...variant,
          priceUsdt: vRow.priceUsdt !== null ? vRow.priceUsdt : variant.priceUsdt,
          available: parentOverride && !parentOverride.available ? false : vRow.available,
        };
      });
      const anyAvail = updatedVariants.some((v) => v.available);
      return {
        ...product,
        name: parentOverride && parentOverride.nombre ? parentOverride.nombre : product.name,
        available: parentOverride ? parentOverride.available && anyAvail : anyAvail,
        variants: updatedVariants,
      };
    }

    const row = rowMap.get(product.id);
    if (!row) return product;
    return {
      ...product,
      name: row.nombre || product.name,
      priceUsdt: row.priceUsdt !== null ? row.priceUsdt : product.priceUsdt,
      available: row.available,
    };
  });

  rowMap.forEach((row, rowId) => {
    if (!knownIds.has(rowId) && row.nombre && row.priceUsdt !== null) {
      mergedCatalog.push({
        id: rowId,
        name: row.nombre,
        shortList: 'Suscripción Digital',
        shortMeta: '30 días',
        subtitle: 'Activación inmediata • 30 días de garantía',
        durationTag: '30 Días',
        category: normalizeSheetCategory(row.categoria),
        icons: ['default'],
        priceUsdt: row.priceUsdt,
        available: row.available,
        whatsappTitle: row.nombre,
      });
    }
  });

  return { catalog: mergedCatalog, rate: updatedRate };
}

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.489 1.337 5.01L2 22l5.121-1.343a9.97 9.97 0 0 0 4.91 1.295h.004c5.522 0 10.007-4.485 10.007-10.007 0-2.674-1.041-5.188-2.932-7.079A9.945 9.945 0 0 0 12.031 2Zm5.823 14.324c-.246.693-1.433 1.326-1.985 1.41-.51.077-1.155.11-1.865-.116-.43-.137-.983-.32-1.692-.626-2.979-1.286-4.924-4.285-5.073-4.484-.148-.199-1.211-1.612-1.211-3.074 0-1.462.766-2.181 1.038-2.479.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.427-.07.668.51.247.595.841 2.057.915 2.206.074.149.124.322.025.52-.099.199-.149.323-.297.496-.148.174-.312.388-.445.521-.149.148-.303.309-.13.606.173.298.769 1.268 1.651 2.055 1.135 1.011 2.091 1.325 2.388 1.473.297.149.47.124.644-.074.173-.199.742-.868.94-1.165.198-.298.396-.248.668-.149.272.099 1.732.817 2.029.966.297.149.495.223.569.347.074.124.074.719-.172 1.412Z" />
    </svg>
  );
}

/* ============================================================================
 * PASO 2: SLIDER / CARRUSEL DE OFERTAS SUPERIOR (AUTOMÁTICO + DESLIZABLE TÁCTIL)
 * ============================================================================ */
function PromoCarousel({ catalog, exchangeRate, onActionProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchDeltaX, setTouchDeltaX] = useState(0);
  const touchStartXRef = useRef(null);

  const slides = useMemo(() => {
    return PROMO_BANNERS.map((banner) => {
      const product = catalog.find((p) => p.id === banner.productId);
      let priceBs = null;
      if (product) {
        const baseUsdt = product.variants ? product.variants[0].priceUsdt : product.priceUsdt;
        priceBs = calculateBsPrice(baseUsdt, exchangeRate);
        return { ...banner, product, priceBs, isFromPrice: Boolean(product.variants) };
      }
      return { ...banner, product: null, priceBs: null, isFromPrice: false };
    });
  }, [catalog, exchangeRate]);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;
    const timer = setInterval(nextSlide, 4800);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slides.length, activeIndex]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
    setTouchDeltaX(0);
  };

  const handleTouchMove = (e) => {
    if (touchStartXRef.current === null) return;
    const delta = e.touches[0].clientX - touchStartXRef.current;
    setTouchDeltaX(Math.max(-120, Math.min(120, delta)));
  };

  const handleTouchEnd = () => {
    if (touchDeltaX < -42) {
      nextSlide();
    } else if (touchDeltaX > 42) {
      prevSlide();
    }
    touchStartXRef.current = null;
    setTouchDeltaX(0);
    setTimeout(() => setIsPaused(false), 1200);
  };

  return (
    <section
      aria-label="Ofertas destacadas"
      className="pt-3 pb-2 sm:pt-5 sm:pb-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.1] bg-[#111319] shadow-[0_18px_45px_-15px_rgba(0,0,0,0.95)] select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Pista Deslizable con Aceleración por Hardware */}
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transform: `translate3d(calc(-${activeIndex * 100}% + ${touchDeltaX * 0.35}px), 0, 0)`,
            }}
          >
            {slides.map((slide) => (
              <div key={slide.id} className="w-full shrink-0 relative">
                {slide.imageUrl ? (
                  /* MODO BANNER IA PERSONALIZADO */
                  <div
                    onClick={() => slide.product && onActionProduct(slide.product)}
                    className="relative w-full h-[178px] sm:h-[250px] lg:h-[290px] cursor-pointer group overflow-hidden"
                  >
                    <img
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#00D4FF] text-slate-950 font-extrabold text-[10px] sm:text-xs">
                          {slide.tag}
                        </span>
                        <h2 className="text-lg sm:text-2xl font-extrabold text-white mt-1">
                          {slide.title}
                        </h2>
                      </div>
                      {slide.priceBs && (
                        <span className="btn-cyan-glow px-4 py-2 rounded-xl text-slate-950 font-extrabold text-xs sm:text-sm">
                          {slide.isFromPrice ? 'Desde ' : ''}
                          {formatBs(slide.priceBs)} Bs
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  /* MODO BANNER VISUAL 3D INTERACTIVO */
                  <div
                    className={`relative w-full min-h-[178px] sm:min-h-[240px] lg:min-h-[268px] bg-gradient-to-r ${slide.gradient} px-4 py-4 sm:px-10 sm:py-7 flex items-center justify-between gap-3 overflow-hidden`}
                  >
                    {/* Malla luminosa ambiental */}
                    <div
                      className="absolute -right-10 top-1/2 -translate-y-1/2 w-56 sm:w-96 h-56 sm:h-96 rounded-full blur-3xl pointer-events-none"
                      style={{ background: slide.accentGlow }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:18px_18px] opacity-35 pointer-events-none" />

                    {/* Columna Izquierda: Oferta Directa */}
                    <div className="relative z-10 flex-1 min-w-0">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-[#00D4FF] text-[10px] sm:text-xs font-extrabold tracking-wide">
                        <Zap className="w-3 h-3 fill-[#00D4FF]" />
                        {slide.tag}
                      </span>

                      <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mt-1.5 sm:mt-2 leading-tight truncate">
                        {slide.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-zinc-300 font-medium mt-0.5 sm:mt-1 truncate">
                        {slide.platforms}
                      </p>

                      <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                        {slide.priceBs && (
                          <div className="px-3 py-1.5 rounded-xl bg-black/45 border border-white/10 backdrop-blur-md">
                            <span className="text-[10px] sm:text-xs text-zinc-400 mr-1">
                              {slide.isFromPrice ? 'Desde' : 'Oferta'}
                            </span>
                            <span className="text-sm sm:text-xl font-extrabold text-white">
                              {formatBs(slide.priceBs)}{' '}
                              <span className="text-xs text-[#00D4FF]">Bs</span>
                            </span>
                          </div>
                        )}

                        {slide.product && (
                          <button
                            type="button"
                            onClick={() => onActionProduct(slide.product)}
                            className="btn-cyan-glow px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5"
                          >
                            <span>{slide.ctaText}</span>
                            <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Columna Derecha: Íconos 3D Flotantes */}
                    <div className="relative z-10 shrink-0 pr-1 sm:pr-6">
                      <ServiceArtwork icons={slide.icons} mode="banner" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Controles Laterales Desktop */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Oferta anterior"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 items-center justify-center text-white backdrop-blur-md transition-all hover:scale-105"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Siguiente oferta"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 items-center justify-center text-white backdrop-blur-md transition-all hover:scale-105"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Indicadores de Progreso Animados */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/[0.08]">
            {slides.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ir al banner ${idx + 1}`}
                  className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                    isActive ? 'w-7 bg-white/25' : 'w-1.5 bg-white/30 hover:bg-white/60'
                  }`}
                >
                  {isActive && !isPaused && (
                    <span
                      key={activeIndex}
                      className="block h-full bg-[#00D4FF] rounded-full animate-slide-progress"
                    />
                  )}
                  {isActive && isPaused && (
                    <span className="block h-full w-full bg-[#00D4FF] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * PASO 3: TARJETA ULTRA LIMPIA DE COMBO (2 EN 2 MÓVIL + VER MÁS + AÑADIR)
 * ============================================================================ */
function ComboCard({ combo, exchangeRate, onQuickView, onAddToCart, index = 0 }) {
  const [justAdded, setJustAdded] = useState(false);
  const priceBs = calculateBsPrice(combo.priceUsdt, exchangeRate);

  const badgeColors = {
    cyan: 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/40',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    violet: 'bg-violet-500/15 text-violet-300 border-violet-400/40',
  };

  const handleAdd = () => {
    if (!combo.available) return;
    onAddToCart({
      cartKey: combo.id,
      productId: combo.id,
      variantId: null,
      name: combo.name,
      planLabel: combo.durationTag,
      whatsappTitle: combo.whatsappTitle,
      icons: combo.icons,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 950);
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}
      className="animate-card-in group glass-card glass-card-interactive rounded-2xl p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Badge Flotante Discreto */}
      {combo.badge && (
        <span
          className={`absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold border backdrop-blur-md ${
            badgeColors[combo.badgeTone] || badgeColors.cyan
          }`}
        >
          {combo.badge}
        </span>
      )}

      {/* 1. Íconos / Logos Visuales de las Plataformas Incluidas */}
      <div
        onClick={() => onQuickView(combo)}
        className="pt-2 pb-1 cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onQuickView(combo)}
        aria-label={`Ver detalles de ${combo.name}`}
      >
        <ServiceArtwork icons={combo.icons} />
      </div>

      {/* 2. Nombre Corto del Combo + Lista Ultra Breve */}
      <div className="text-center mt-1">
        <h3 className="text-[13px] sm:text-[15px] font-extrabold text-white tracking-tight leading-snug truncate group-hover:text-[#00D4FF] transition-colors">
          {combo.name}
        </h3>
        <p className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5 line-clamp-1">
          {combo.shortList || combo.subtitle}
        </p>
      </div>

      {/* 3. Precio en Bs + 4. Dos Botones Compactos ("Ver más" y "Añadir al carrito") */}
      <div className="mt-2.5 pt-2.5 border-t border-white/[0.06]">
        <div className="text-center mb-2.5">
          <span className="text-base sm:text-xl font-extrabold text-white tracking-tight">
            {formatBs(priceBs)} <span className="text-xs font-bold text-[#00D4FF]">Bs</span>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-1.5">
          <button
            type="button"
            onClick={() => onQuickView(combo)}
            className="sm:w-auto px-2.5 py-1.5 sm:py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.08] text-[11px] sm:text-xs font-bold text-zinc-200 flex items-center justify-center gap-1 transition-all active:scale-95"
          >
            <Eye className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
            <span>Ver más</span>
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!combo.available}
            className={`flex-1 py-2 px-2.5 rounded-xl font-extrabold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition-all ${
              !combo.available
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.5)]'
                : 'btn-cyan-glow text-slate-950'
            }`}
          >
            {!combo.available ? (
              <span>Agotado</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>¡Añadido!</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.8] shrink-0" />
                <span className="truncate">Añadir al carrito</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * PASO 4: TARJETA INDIVIDUAL ULTRA LIMPIA (CUADRÍCULA 2 EN 2)
 * ============================================================================ */
function ServiceCard({ product, exchangeRate, onQuickView, onAddToCart, index = 0 }) {
  const hasVariants = Boolean(product.variants && product.variants.length > 0);

  const defaultVariantId = useMemo(() => {
    if (!hasVariants) return null;
    const avail = product.variants.find((v) => v.available);
    return avail ? avail.id : product.variants[0].id;
  }, [hasVariants, product.variants]);

  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = useMemo(() => {
    if (!hasVariants) return null;
    return product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  }, [hasVariants, product.variants, selectedVariantId]);

  const currentUsdt = hasVariants ? activeVariant.priceUsdt : product.priceUsdt;
  const currentBs = calculateBsPrice(currentUsdt, exchangeRate);
  const isAvailable = product.available && (!hasVariants || activeVariant?.available);

  const handleAdd = () => {
    if (!isAvailable) return;
    const cartKey = hasVariants ? `${product.id}__${activeVariant.id}` : product.id;
    onAddToCart({
      cartKey,
      productId: product.id,
      variantId: hasVariants ? activeVariant.id : null,
      name: product.name,
      planLabel: hasVariants ? activeVariant.label : product.durationTag,
      whatsappTitle: hasVariants ? activeVariant.whatsappTitle : product.whatsappTitle,
      icons: product.icons,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 950);
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}
      className="animate-card-in group glass-card glass-card-interactive rounded-2xl p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Badge Superior Opcional */}
      {product.badge && (
        <span className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/35">
          {product.badge}
        </span>
      )}

      <div>
        {/* Ícono / Logo Grande */}
        <div
          onClick={() => onQuickView(product)}
          className="pt-1.5 pb-1 cursor-pointer"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onQuickView(product)}
          aria-label={`Detalles de ${product.name}`}
        >
          <ServiceArtwork icons={product.icons} />
        </div>

        {/* Nombre Corto + Etiqueta Mínima */}
        <div className="text-center mt-1">
          <h3 className="text-[13px] sm:text-[15px] font-extrabold text-white tracking-tight leading-snug truncate group-hover:text-[#00D4FF] transition-colors">
            {product.name}
          </h3>
          <p className="text-[10px] sm:text-xs text-zinc-400 font-medium mt-0.5 truncate">
            {hasVariants ? `Plan: ${activeVariant?.label}` : product.shortMeta || product.durationTag}
          </p>
        </div>

        {/* Selector Compacto de Duración (Si Aplica) */}
        {hasVariants && (
          <div
            className={`mt-2.5 grid gap-1 ${
              product.variants.length <= 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {product.variants.map((variant) => {
              const isSelected = variant.id === activeVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={!variant.available}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`py-1 px-1 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-all border truncate ${
                    isSelected
                      ? 'bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_10px_rgba(0,212,255,0.25)]'
                      : variant.available
                      ? 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                      : 'bg-white/[0.01] border-white/[0.03] text-zinc-600 line-through cursor-not-allowed'
                  }`}
                >
                  {variant.shortLabel || variant.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Precio en Bs + Botón "Añadir al carrito" */}
      <div className="mt-2.5 pt-2.5 border-t border-white/[0.06]">
        <div className="text-center mb-2">
          <span
            key={currentBs}
            className="inline-block text-base sm:text-xl font-extrabold text-white tracking-tight animate-fade-in"
          >
            {formatBs(currentBs)} <span className="text-xs font-bold text-[#00D4FF]">Bs</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!isAvailable}
          className={`w-full py-2 px-2.5 rounded-xl font-extrabold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 transition-all ${
            !isAvailable
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              : justAdded
              ? 'bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.5)]'
              : 'btn-cyan-glow text-slate-950'
          }`}
        >
          {!isAvailable ? (
            <span>Agotado</span>
          ) : justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>¡Añadido!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5 stroke-[2.4] shrink-0" />
              <span className="truncate">Añadir al carrito</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/* ============================================================================
 * APLICACIÓN PRINCIPAL NOVASTREAM (MOBILE-FIRST VISUAL E-COMMERCE)
 * ============================================================================ */
export default function App() {
  const [catalog, setCatalog] = useState(DEFAULT_CATALOG);
  const [exchangeRate, setExchangeRate] = useState(CONFIG.EXCHANGE_RATE);

  // Vista de Combos: 'grid' (2 en 2 por defecto) | 'carousel' (deslizable horizontal)
  const [combosLayout, setCombosLayout] = useState('grid');

  // Pestaña activa del Catálogo Individual
  const [activeCategory, setActiveCategory] = useState('streaming');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal Rápido "Ver más"
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewVariantId, setQuickViewVariantId] = useState(null);

  // Carrito persistente
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('novastream_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);

  // Checkout Rápido en el mismo Drawer
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pago Móvil');
  const [formError, setFormError] = useState('');

  // Orden Confirmada
  const [completedOrder, setCompletedOrder] = useState(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('novastream_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignorar bloqueo en modo incógnito estricto
    }
  }, [cart]);

  // Sincronización opcional con Google Sheets CSV
  useEffect(() => {
    const csvUrl = (CONFIG.GOOGLE_SHEET_CSV_URL || '').trim();
    if (!csvUrl) return undefined;

    const controller = new AbortController();
    fetch(csvUrl, { signal: controller.signal, cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('CSV error');
        return res.text();
      })
      .then((csvText) => {
        const { catalog: syncedCatalog, rate: syncedRate } = applyGoogleSheetCsv(
          csvText,
          DEFAULT_CATALOG,
          CONFIG.EXCHANGE_RATE
        );
        setCatalog(syncedCatalog);
        setExchangeRate(syncedRate);
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  // Bloquear scroll de fondo cuando un modal o drawer está activo
  useEffect(() => {
    if (isCartOpen || quickViewProduct || isSuccessModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, quickViewProduct, isSuccessModalOpen]);

  // Detalle calculado en tiempo real del Carrito
  const detailedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = catalog.find((p) => p.id === item.productId);
        if (!product) return null;

        let unitUsdt = product.priceUsdt;
        let planLabel = item.planLabel || product.durationTag;
        let whatsappTitle = product.whatsappTitle || product.name;

        if (item.variantId && product.variants) {
          const variant = product.variants.find((v) => v.id === item.variantId);
          if (!variant) return null;
          unitUsdt = variant.priceUsdt;
          planLabel = variant.label;
          whatsappTitle = variant.whatsappTitle || `${product.name} (${variant.label})`;
        }

        const unitPriceBs = calculateBsPrice(unitUsdt, exchangeRate);
        return {
          ...item,
          name: product.name,
          planLabel,
          whatsappTitle,
          icons: product.icons || ['default'],
          unitUsdt,
          unitPriceBs,
          lineTotalBs: unitPriceBs * item.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, catalog, exchangeRate]);

  const totalItemsCount = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.quantity, 0),
    [detailedCart]
  );

  const totalBs = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.lineTotalBs, 0),
    [detailedCart]
  );

  const totalUsdt = useMemo(
    () => (exchangeRate > 0 ? totalBs / exchangeRate : 0),
    [totalBs, exchangeRate]
  );

  // Separación de Combos vs Catálogo Individual + Buscador Instantáneo
  const combosList = useMemo(
    () => catalog.filter((item) => item.category === 'combos'),
    [catalog]
  );

  const individualByTab = useMemo(
    () => catalog.filter((item) => item.category === activeCategory),
    [catalog, activeCategory]
  );

  const normalizedQuery = searchQuery
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return catalog.filter((product) => {
      const haystack = [
        product.name,
        product.shortList || '',
        product.shortMeta || '',
        product.subtitle || '',
        ...(product.variants ? product.variants.map((v) => v.label) : []),
      ]
        .join(' ')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    });
  }, [catalog, normalizedQuery]);

  // Acciones de Producto / Carrito
  const triggerCartBadgePop = () => {
    setBadgePulse(true);
    setTimeout(() => setBadgePulse(false), 420);
  };

  const handleAddToCart = (newItem, openDrawerImmediately = false) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.cartKey === newItem.cartKey);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    triggerCartBadgePop();
    if (openDrawerImmediately) {
      setIsCartOpen(true);
    }
  };

  const handleOpenQuickView = (product) => {
    if (product.variants && product.variants.length > 0) {
      const avail = product.variants.find((v) => v.available);
      setQuickViewVariantId(avail ? avail.id : product.variants[0].id);
    } else {
      setQuickViewVariantId(null);
    }
    setQuickViewProduct(product);
  };

  const handleBannerAction = (product) => {
    if (product.variants && product.variants.length > 0) {
      handleOpenQuickView(product);
      return;
    }
    handleAddToCart(
      {
        cartKey: product.id,
        productId: product.id,
        variantId: null,
        name: product.name,
        planLabel: product.durationTag,
        whatsappTitle: product.whatsappTitle,
        icons: product.icons,
      },
      true
    );
  };

  const handleUpdateQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  // PASO 5: Confirmar Pedido -> ID #NS-XXXXXX -> Redirección directa a WhatsApp
  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();

    if (!cleanName || cleanName.length < 2) {
      setFormError('Ingresa tu nombre.');
      return;
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un teléfono válido.');
      return;
    }
    if (detailedCart.length === 0) return;

    setFormError('');
    const orderId = generateOrderId();

    const orderLines = detailedCart
      .map((item) => `- ${item.quantity}x ${item.whatsappTitle}: ${formatBs(item.lineTotalBs)} Bs`)
      .join('\n');

    const whatsappMessage = [
      '¡Hola NOVASTREAM! 🚀 He realizado un nuevo pedido.',
      `🆔 Orden: ${orderId}`,
      `👤 Cliente: ${cleanName}`,
      `📞 Contacto: ${cleanPhone}`,
      `💰 Método: ${paymentMethod}`,
      '',
      '📦 Detalle del Pedido:',
      orderLines,
      '',
      `💵 Total a Pagar: ${formatBs(totalBs)} Bs ($${formatUsdt(totalUsdt)} USDT)`,
      '---------------------------------',
      `(Conversión: ${formatBs(exchangeRate)} Bs/USDT)`,
      '¿Me pasas los datos de pago para confirmar?',
    ].join('\n');

    const cleanWaNumber = String(CONFIG.WHATSAPP_NUMBER).replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    setCompletedOrder({
      orderId,
      customerName: cleanName,
      paymentMethod,
      totalBs,
      totalUsdt,
      whatsappUrl,
    });

    setIsCartOpen(false);
    setCart([]);
    setIsSuccessModalOpen(true);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOrderId = async (orderId) => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 1800);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white relative pb-24 sm:pb-12">
      {/* Luz Ambiental Superior Discreta */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[640px] h-[300px] rounded-full bg-[#00D4FF]/[0.07] blur-[120px]" />
      </div>

      {/* ====================================================================
       * NAVBAR MINIMALISTA: LOGO + BUSCADOR RÁPIDO + CARRITO CON CONTADOR
       * ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Logo NOVASTREAM */}
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 focus:outline-none"
          >
            <NovaStreamLogo size="sm" />
          </button>

          {/* Buscador Rápido Integrado */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar Netflix, Canva, IA..."
              className="w-full bg-[#14151a] border border-white/[0.09] focus:border-[#00D4FF] rounded-full pl-8 sm:pl-9 pr-8 py-1.5 sm:py-2 text-base sm:text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Botón Carrito con Contador Animado */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Abrir carrito"
            className="relative shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-[#14151a] hover:bg-[#1b1d24] border border-white/[0.1] hover:border-[#00D4FF]/50 transition-all active:scale-95"
          >
            <ShoppingCart className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#00D4FF]" />
            <span
              className={`min-w-[19px] h-[19px] px-1 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                totalItemsCount > 0
                  ? 'bg-[#00D4FF] text-slate-950 shadow-[0_0_12px_rgba(0,212,255,0.65)]'
                  : 'bg-white/10 text-zinc-400'
              } ${badgePulse ? 'animate-badge-pop' : ''}`}
            >
              {totalItemsCount}
            </span>
          </button>
        </div>
      </header>

      {/* ====================================================================
       * CONTENIDO PRINCIPAL (100% VISUAL Y DIRECTO A LA COMPRA)
       * ==================================================================== */}
      <main className="relative z-10">
        {normalizedQuery ? (
          /* VISTA INSTANTÁNEA DE BÚSQUEDA EN 2 COLUMNAS */
          <section className="pt-4 pb-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                Resultados para &ldquo;{searchQuery}&rdquo; ({searchResults.length})
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#00D4FF]"
              >
                Ver todo
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4">
                {searchResults.map((item, idx) =>
                  item.category === 'combos' ? (
                    <ComboCard
                      key={item.id}
                      combo={item}
                      exchangeRate={exchangeRate}
                      onQuickView={handleOpenQuickView}
                      onAddToCart={handleAddToCart}
                      index={idx}
                    />
                  ) : (
                    <ServiceCard
                      key={item.id}
                      product={item}
                      exchangeRate={exchangeRate}
                      onQuickView={handleOpenQuickView}
                      onAddToCart={handleAddToCart}
                      index={idx}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8 text-center my-4">
                <p className="text-sm font-bold text-white">Sin resultados para tu búsqueda</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 btn-cyan-glow px-4 py-2 rounded-xl text-xs font-extrabold text-slate-950"
                >
                  Mostrar catálogo
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* PASO 2: SLIDER / CARRUSEL DE OFERTAS ARRIBA */}
            <PromoCarousel
              catalog={catalog}
              exchangeRate={exchangeRate}
              onActionProduct={handleBannerAction}
            />

            {/* PASO 3: SECCIÓN "NUESTROS MEJORES COMBOS" (CUADRÍCULA DE 2 EN 2 / CARRUSEL) */}
            <section className="pt-3 pb-6 sm:pt-5 sm:pb-8">
              <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#00D4FF]/15 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                      <Flame className="w-4 h-4 fill-[#00D4FF]/20" />
                    </div>
                    <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight">
                      Nuestros Mejores Combos
                    </h2>
                  </div>

                  {/* Selector Rápido: Cuadrícula 2x2 vs Carrusel Deslizable */}
                  <div className="inline-flex items-center rounded-xl bg-[#13151b] border border-white/[0.08] p-0.5">
                    <button
                      type="button"
                      onClick={() => setCombosLayout('grid')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
                        combosLayout === 'grid'
                          ? 'bg-[#00D4FF] text-slate-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                      title="Ver en cuadrícula de 2 en 2"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span className="hidden xs:inline">2x2</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCombosLayout('carousel')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
                        combosLayout === 'carousel'
                          ? 'bg-[#00D4FF] text-slate-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                      title="Ver en carrusel deslizable"
                    >
                      <GalleryHorizontalEnd className="w-3.5 h-3.5" />
                      <span>Carrusel</span>
                    </button>
                  </div>
                </div>

                {combosLayout === 'grid' ? (
                  /* Cuadrícula limpia de 2 columnas en móvil (de 2 en 2) */
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4">
                    {combosList.map((combo, idx) => (
                      <ComboCard
                        key={combo.id}
                        combo={combo}
                        exchangeRate={exchangeRate}
                        onQuickView={handleOpenQuickView}
                        onAddToCart={handleAddToCart}
                        index={idx}
                      />
                    ))}
                  </div>
                ) : (
                  /* Modo Carrusel Deslizable Horizontal */
                  <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
                    {combosList.map((combo, idx) => (
                      <div
                        key={combo.id}
                        className="w-[46%] min-w-[164px] sm:w-[230px] shrink-0 snap-start"
                      >
                        <ComboCard
                          combo={combo}
                          exchangeRate={exchangeRate}
                          onQuickView={handleOpenQuickView}
                          onAddToCart={handleAddToCart}
                          index={idx}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* PASO 4: CATÁLOGO INDIVIDUAL INTUITIVO POR CATEGORÍAS (2 EN 2) */}
            <section className="pt-2 pb-8">
              <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                {/* Pestañas Rápidas de Categorías */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 -mx-3 px-3 sm:mx-0 sm:px-0">
                  {INDIVIDUAL_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border active:scale-95 ${
                          isActive
                            ? 'bg-[#00D4FF] border-[#00D4FF] text-slate-950 shadow-[0_6px_20px_-4px_rgba(0,212,255,0.55)]'
                            : 'bg-[#121318] border-white/[0.08] text-zinc-300 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Cuadrícula 2 en 2 de Servicios Individuales */}
                <div
                  key={activeCategory}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4 mt-1"
                >
                  {individualByTab.map((product, idx) => (
                    <ServiceCard
                      key={product.id}
                      product={product}
                      exchangeRate={exchangeRate}
                      onQuickView={handleOpenQuickView}
                      onAddToCart={handleAddToCart}
                      index={idx}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER COMPACTO DE 1 LÍNEA (CERO RELLENO) */}
      <footer className="relative z-10 border-t border-white/[0.06] py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <NovaStreamLogo size="sm" />
            <span>• Tasa {formatBs(exchangeRate)} Bs/USDT</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${String(CONFIG.WHATSAPP_NUMBER).replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#00D4FF] font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href={CONFIG.TELEGRAM_RESELLERS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#00D4FF] hover:underline font-semibold"
            >
              <Send className="w-3 h-3" />
              <span>Revendedores</span>
            </a>
          </div>
        </div>
      </footer>

      {/* ====================================================================
       * BARRA FLOTANTE MÓVIL DE COMPRA RÁPIDA
       * ==================================================================== */}
      {totalItemsCount > 0 && !isCartOpen && (
        <div className="fixed bottom-3 inset-x-3 z-30 sm:hidden pb-[env(safe-area-inset-bottom)] animate-modal-pop">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full p-3 rounded-2xl bg-[#12151e]/95 backdrop-blur-xl border border-[#00D4FF]/50 shadow-[0_14px_35px_rgba(0,0,0,0.92),0_0_24px_rgba(0,212,255,0.28)] flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#00D4FF] text-slate-950 font-extrabold text-sm flex items-center justify-center">
                {totalItemsCount}
              </span>
              <div className="text-left">
                <p className="text-[11px] text-zinc-400 leading-none">Total pedido</p>
                <p className="text-sm font-extrabold text-white mt-0.5">
                  {formatBs(totalBs)} <span className="text-xs text-[#00D4FF]">Bs</span>
                </p>
              </div>
            </div>

            <span className="btn-cyan-glow px-3.5 py-2 rounded-xl text-xs font-extrabold text-slate-950 inline-flex items-center gap-1">
              <span>Confirmar</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />
            </span>
          </button>
        </div>
      )}

      {/* ====================================================================
       * MODAL RÁPIDO "VER MÁS" (DETALLES Y DURACIÓN SIN SALIR DEL CATÁLOGO)
       * ==================================================================== */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setQuickViewProduct(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#11131a] border-t sm:border border-white/[0.12] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_25px_70px_rgba(0,0,0,0.95)] animate-modal-pop">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Cerrar detalles"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-zinc-300"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Showcase Visual 3D */}
            <ServiceArtwork icons={quickViewProduct.icons} mode="modal" />

            <div className="text-center mt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/30 text-[#00D4FF] text-[11px] font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {quickViewProduct.variants
                  ? quickViewProduct.variants.find((v) => v.id === quickViewVariantId)?.label
                  : quickViewProduct.durationTag}{' '}
                • Garantía 30 días
              </span>

              <h3 className="text-xl font-extrabold text-white mt-2">{quickViewProduct.name}</h3>
              <p className="text-xs text-zinc-400 mt-1">{quickViewProduct.subtitle}</p>
            </div>

            {/* Desglose Visual de Plataformas (para Combos) */}
            {quickViewProduct.includes && quickViewProduct.includes.length > 0 && (
              <div className="mt-4 space-y-2">
                {quickViewProduct.includes.map((inc) => (
                  <div
                    key={inc.label}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                  >
                    <SingleSquircle iconKey={inc.icon} sizeClass="w-9 h-9 rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{inc.label}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{inc.detail}</p>
                    </div>
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0" />
                  </div>
                ))}
              </div>
            )}

            {/* Selector de Duración en el Modal (si tiene variantes) */}
            {quickViewProduct.variants && (
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {quickViewProduct.variants.map((v) => {
                  const active = v.id === quickViewVariantId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.available}
                      onClick={() => setQuickViewVariantId(v.id)}
                      className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all ${
                        active
                          ? 'bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF]'
                          : 'bg-white/[0.03] border-white/[0.08] text-zinc-300'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Precio + CTA Directo */}
            {(() => {
              const activeVar = quickViewProduct.variants?.find(
                (v) => v.id === quickViewVariantId
              );
              const modalUsdt = activeVar ? activeVar.priceUsdt : quickViewProduct.priceUsdt;
              const modalBs = calculateBsPrice(modalUsdt, exchangeRate);

              return (
                <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-zinc-400 block">Precio total</span>
                    <span className="text-xl font-extrabold text-white">
                      {formatBs(modalBs)} <span className="text-xs text-[#00D4FF]">Bs</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const cartKey = activeVar
                        ? `${quickViewProduct.id}__${activeVar.id}`
                        : quickViewProduct.id;
                      handleAddToCart(
                        {
                          cartKey,
                          productId: quickViewProduct.id,
                          variantId: activeVar ? activeVar.id : null,
                          name: quickViewProduct.name,
                          planLabel: activeVar ? activeVar.label : quickViewProduct.durationTag,
                          whatsappTitle: activeVar
                            ? activeVar.whatsappTitle
                            : quickViewProduct.whatsappTitle,
                          icons: quickViewProduct.icons,
                        },
                        true
                      );
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 btn-cyan-glow py-3 px-4 rounded-xl text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4 stroke-[2.5]" />
                    <span>Añadir al carrito</span>
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ====================================================================
       * PASO 5: CARRITO DESLIZABLE + CHECKOUT RÁPIDO UNIFICADO A WHATSAPP
       * ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          <aside className="relative z-10 w-full max-w-md bg-[#0E1015] border-l border-white/[0.1] h-full flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.95)] animate-drawer-in">
            {/* Cabecera del Carrito */}
            <div className="px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                  <ShoppingCart className="w-4 h-4" />
                </div>
                <h2 className="text-base font-extrabold text-white">
                  Tu Pedido ({totalItemsCount})
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Cerrar carrito"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {detailedCart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <ShoppingCart className="w-10 h-10 text-zinc-600 mb-3" />
                <p className="text-sm font-bold text-white">Tu carrito está vacío</p>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 btn-cyan-glow px-5 py-2.5 rounded-xl text-xs font-extrabold text-slate-950"
                >
                  Ver Ofertas y Combos
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                  {/* 1. Lista Compacta de Productos Seleccionados */}
                  <div className="space-y-2">
                    {detailedCart.map((item) => (
                      <div
                        key={item.cartKey}
                        className="rounded-2xl bg-[#151821] border border-white/[0.07] p-3 flex items-center gap-3"
                      >
                        <ServiceArtwork icons={item.icons} compact />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-xs sm:text-sm font-extrabold text-white truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(item.cartKey)}
                              aria-label={`Quitar ${item.name}`}
                              className="text-zinc-500 hover:text-rose-400 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="inline-block text-[10px] font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded-md mt-0.5">
                            {item.planLabel}
                          </span>

                          <div className="flex items-center justify-between mt-2">
                            <div className="inline-flex items-center rounded-lg bg-[#0A0A0A] border border-white/[0.1] p-0.5">
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(item.cartKey, -1)}
                                className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:bg-white/10"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-extrabold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(item.cartKey, 1)}
                                className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:bg-white/10"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs sm:text-sm font-extrabold text-white">
                              {formatBs(item.lineTotalBs)} Bs
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 2. Datos Rápidos de Envío (Directo en el mismo panel) */}
                  <div className="rounded-2xl bg-[#13161f] border border-white/[0.08] p-3.5 space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#00D4FF]">
                      Datos para activar tu pedido
                    </p>

                    {formError && (
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Tu Nombre"
                      className="w-full bg-[#0B0C10] border border-white/[0.1] focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />

                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Tu Teléfono / WhatsApp"
                      className="w-full bg-[#0B0C10] border border-white/[0.1] focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />

                    {/* Selector Visual 1-Toque: Pago Móvil o Binance */}
                    <div>
                      <span className="block text-[11px] font-bold text-zinc-400 mb-1.5">
                        Método de pago
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {['Pago Móvil', 'Binance Pay'].map((method) => {
                          const active = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all flex items-center justify-center gap-1.5 ${
                                active
                                  ? 'bg-[#00D4FF]/15 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_14px_rgba(0,212,255,0.22)]'
                                  : 'bg-[#0B0C10] border-white/[0.08] text-zinc-400 hover:text-white'
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                              <span>{method}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pie Fijo: Total + Botón Confirmar Pedido */}
                <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#11131a] border-t border-white/[0.08] space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs font-bold text-zinc-300 block">Total a Pagar</span>
                      <span className="text-[10px] text-zinc-500">
                        Tasa: {formatBs(exchangeRate)} Bs/USDT
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-extrabold text-white block leading-none">
                        {formatBs(totalBs)} <span className="text-xs text-[#00D4FF]">Bs</span>
                      </span>
                      <span className="text-xs font-bold text-zinc-400">
                        ${formatUsdt(totalUsdt)} USDT
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-cyan-glow py-3.5 px-5 rounded-xl text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Confirmar Pedido</span>
                  </button>
                </div>
              </form>
            )}
          </aside>
        </div>
      )}

      {/* ====================================================================
       * MODAL COMPACTO DE ORDEN GENERADA (#NS-XXXXXX)
       * ==================================================================== */}
      {isSuccessModalOpen && completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setIsSuccessModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-sm rounded-3xl bg-[#11131a] border border-[#00D4FF]/35 p-6 text-center shadow-[0_25px_80px_rgba(0,0,0,0.95)] animate-modal-pop">
            <button
              type="button"
              onClick={() => setIsSuccessModalOpen(false)}
              aria-label="Cerrar"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0088FF] text-slate-950 flex items-center justify-center shadow-[0_0_28px_rgba(0,212,255,0.65)] animate-check-pop mb-3.5">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <h2 className="text-lg font-extrabold text-white">¡Pedido Enviado a WhatsApp!</h2>

            <div className="mt-2.5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-[#00D4FF]/40">
              <span className="text-xs font-extrabold text-[#00D4FF]">
                {completedOrder.orderId}
              </span>
              <button
                type="button"
                onClick={() => handleCopyOrderId(completedOrder.orderId)}
                className="text-zinc-400 hover:text-white"
                title="Copiar ID"
              >
                {copiedOrder ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <p className="text-xs text-zinc-400 mt-2.5">
              Total: <strong className="text-white">{formatBs(completedOrder.totalBs)} Bs</strong>{' '}
              (${formatUsdt(completedOrder.totalUsdt)} USDT) • {completedOrder.paymentMethod}
            </p>

            <div className="mt-5 space-y-2">
              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-cyan-glow py-3 px-4 rounded-xl text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Abrir WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsSuccessModalOpen(false)}
                className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-bold text-zinc-300"
              >
                Seguir Comprando
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
