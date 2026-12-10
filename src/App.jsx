import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ShoppingCart,
  Search,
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
  Headphones,
  Smartphone,
  Wallet,
} from 'lucide-react';
import {
  NovaStreamLogo,
  ServiceArtwork,
  SingleSquircle,
  inferBrandIconsFromIdOrName,
} from './components/ServiceArtwork';

/* ============================================================================
 * 1. CONFIGURACIÓN DEL SISTEMA (CONFIG - EDITABLE)
 * ============================================================================
 * NOTA: EXCHANGE_RATE (1180) se mantiene únicamente para cálculos/referencia
 * interna en código. Está estrictamente oculto al público en toda la tienda.
 */
export const CONFIG = {
  WHATSAPP_NUMBER: '584149647868',
  EXCHANGE_RATE: 1180,
  TELEGRAM_RESELLERS: 'https://t.me/TU_CANAL',
  GOOGLE_SHEET_CSV_URL:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vSs8IvX1h_yXA58GZsT1-d2n9FWQR3KEb7CEfmPg3aq0Qc1QLt30De2lxLhA2zJ8DoanC_v0l6BJZ2F/pub?gid=0&single=true&output=csv',
};

/* ============================================================================
 * 2. BANNERS DEL SLIDER SUPERIOR (100% VISUAL • PREPARADO PARA IMÁGENES IA)
 * ============================================================================ */
const PROMO_BANNERS = [
  {
    id: 'banner-cine-vip',
    imageUrl: '', // Ej: '/banners/cine-vip.jpg'
    tag: 'COMBO TOP • 4K',
    title: 'Cine VIP',
    chip: 'Netflix + Disney+ + Prime',
    productId: 'combo-cine-vip',
    icons: ['netflix', 'disney', 'prime'],
    gradient: 'from-[#2D0711] via-[#0E1428] to-[#061C27]',
    accentGlow: 'rgba(0, 212, 255, 0.34)',
    ctaText: '+ Comprar',
  },
  {
    id: 'banner-iptv-cine',
    imageUrl: '', // Ej: '/banners/iptv-cine.jpg'
    tag: 'MÁS VENDIDO',
    title: 'IPTV + Cine',
    chip: 'Flujo TV + Netflix 4K',
    productId: 'combo-iptv-cine',
    icons: ['flujo', 'netflix'],
    gradient: 'from-[#2A1106] via-[#160D1E] to-[#081925]',
    accentGlow: 'rgba(255, 115, 0, 0.32)',
    ctaText: '+ Comprar',
  },
  {
    id: 'banner-f1-dazn',
    imageUrl: '', // Ej: '/banners/deportes.jpg'
    tag: 'EN VIVO • HD',
    title: 'Formula 1 TV',
    chip: 'Carreras + Onboard',
    productId: 'formula-1',
    icons: ['f1tv', 'dazn', 'disney'],
    gradient: 'from-[#2E0609] via-[#121320] to-[#071923]',
    accentGlow: 'rgba(225, 6, 0, 0.34)',
    ctaText: '+ Comprar',
  },
  {
    id: 'banner-canva-pro',
    imageUrl: '', // Ej: '/banners/canva-ia.jpg'
    tag: 'A TU CORREO',
    title: 'Canva Pro',
    chip: '1M • 1 Año • Lifetime',
    productId: 'canva-pro',
    icons: ['canva', 'gemini'],
    gradient: 'from-[#111B3A] via-[#150E2C] to-[#062029]',
    accentGlow: 'rgba(0, 212, 255, 0.34)',
    ctaText: 'Ver Planes',
  },
];

/* Textos ultra cortos y limpios para las tarjetas (la info completa vive en el modal) */
const CARD_SHORT_META = {
  'combo-cine-vip': { shortDesc: 'Netflix + Disney+ + Prime' },
  'combo-duo-imparable': { shortDesc: 'Netflix + Disney+ ESPN' },
  'combo-iptv-cine': { shortDesc: 'Flujo TV + Netflix 4K' },
  'combo-total': { shortDesc: 'Flujo TV + Netflix + Disney+' },
  'combo-entretenimiento-plus': { shortDesc: 'Disney+ + Max + Paramount+' },
  'combo-creador-master': { shortDesc: 'CapCut + Canva + Gemini 18M' },
  'combo-sonido-pro': { shortDesc: 'Spotify 3M + YouTube 1M' },
  'combo-noveleros': { shortDesc: 'DramaBox + ViX Premium' },
  'combo-anime-accion': { shortDesc: 'Crunchyroll + Prime Video' },
  'combo-duo-estudiantil': { shortDesc: 'YouTube 1M + Canva Pro 1M' },
  'netflix-4k': { shortDesc: 'Perfil privado 4K' },
  'disney-premium': { shortDesc: 'Disney+ con ESPN en vivo' },
  'disney-estandar': { shortDesc: 'Disney, Pixar, Marvel y SW' },
  'universal-plus': { shortDesc: 'Series y cine Universal' },
  dramabox: { shortDesc: 'Dramas cortos en HD' },
  'max-hbo': { shortDesc: 'HBO, cine y Champions' },
  crunchyroll: { shortDesc: 'Anime HD sin anuncios' },
  'apple-tv': { shortDesc: 'Originales en 4K HDR' },
  'viki-rakuten': { shortDesc: 'K-Dramas subtitulados' },
  'prime-video': { shortDesc: 'Series y cine Amazon HD' },
  'paramount-plus': { shortDesc: 'Cine, series y fútbol' },
  'vix-premium': { shortDesc: 'Novelas, cine y fútbol' },
  atresplayer: { shortDesc: 'Series y TV española' },
  dazn: { shortDesc: 'Boxeo, MMA y fútbol' },
  flixole: { shortDesc: 'Cine español y clásicos' },
  gagaoolala: { shortDesc: 'Series y cine asiático' },
  'formula-1': { shortDesc: 'Carreras F1 + onboard' },
  passionflix: { shortDesc: 'Cine y series románticas' },
  peacock: { shortDesc: 'NBC, cine y deportes' },
  plex: { shortDesc: 'Cine, series y TV vivo' },
  youku: { shortDesc: 'Dramas y anime chino' },
  mangotv: { shortDesc: 'Shows y dramas asiáticos' },
  iqiyi: { shortDesc: 'C-Dramas, K-Dramas y anime' },
  kocowa: { shortDesc: 'K-Pop y dramas coreanos' },
  'flujo-tv': { shortDesc: '+1.000 canales y deportes' },
  'tele-latino': { shortDesc: 'TV en vivo, cine y series' },
  'oleada-tv': { shortDesc: 'Canales HD y deportes' },
  'youtube-premium': { shortTitle: 'YouTube Premium', shortDesc: 'Sin anuncios • Tu correo' },
  'spotify-premium': { shortDesc: 'Sin anuncios y offline' },
  'apple-music': { shortTitle: 'Apple Music', shortDesc: 'Dolby Atmos • 1 Mes' },
  deezer: { shortTitle: 'Deezer HiFi', shortDesc: 'Alta fidelidad • 1 Mes' },
  tidal: { shortTitle: 'Tidal HiFi', shortDesc: 'Sonido Máster • 1 Mes' },
  'canva-pro': { shortTitle: 'Canva Pro', shortDesc: 'Kit Pro + IA a tu correo' },
  'capcut-1m': { shortTitle: 'CapCut Pro', shortDesc: 'Sin marca de agua • 1 Mes' },
  'adobe-cc-1m': { shortTitle: 'Adobe CC', shortDesc: 'Suite completa • 1 Mes' },
  'adobe-express-3m': { shortTitle: 'Adobe Express', shortDesc: 'Recursos Pro • 3 Meses' },
  'chatgpt-plus': { shortTitle: 'ChatGPT Plus', shortDesc: 'OpenAI Pro • 1 Mes' },
  'claude-pro': { shortTitle: 'Claude Pro', shortDesc: 'IA avanzada • 1 Mes' },
  'gemini-pro-18m': { shortTitle: 'Gemini Pro', shortDesc: 'Google IA • 18 Meses' },
  'gemini-plus': { shortDesc: 'IA de Google para estudio' },
};

function getCardDisplayCopy(product) {
  const meta = CARD_SHORT_META[product.id];
  const shortTitle = meta?.shortTitle || product.name;
  if (meta?.shortDesc) {
    return { shortTitle, shortDesc: meta.shortDesc };
  }
  const raw = String(product.description || '').replace(/\.$/, '');
  const shortDesc = raw.length > 34 ? `${raw.slice(0, 32).trim()}…` : raw;
  return { shortTitle, shortDesc };
}

const INDIVIDUAL_CATEGORIES = [
  { id: 'streaming', label: 'Streaming', icon: Film },
  { id: 'tv', label: 'TV en Vivo', icon: Tv },
  { id: 'musica', label: 'Música', icon: Music },
  { id: 'diseno', label: 'Diseño y Edición', icon: Palette },
  { id: 'ia', label: 'IA', icon: Cpu },
];

/* ============================================================================
 * 3. CATÁLOGO LOCAL DE RESPALDO (62 PRODUCTOS / VARIANTES EXACTOS EN BS)
 * Los IDs coinciden 1 a 1 con las filas del CSV de Google Sheets.
 * ============================================================================ */
const DEFAULT_CATALOG = [
  // ==================== COMBOS AHORRO (10) ====================
  {
    id: 'combo-cine-vip',
    name: 'Cine VIP',
    description: 'Netflix Premium + Disney+ Premium + Prime Video en 4K.',
    includes: [
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Premium (ESPN)', detail: 'Deportes en vivo • 30 días', icon: 'disney' },
      { label: 'Prime Video 4K', detail: 'Series y películas • 30 días', icon: 'prime' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    badge: 'Popular',
    badgeTone: 'cyan',
    icons: ['netflix', 'disney', 'prime'],
    priceBs: 10000,
    available: true,
    whatsappTitle: 'Combo Cine VIP (Netflix Premium + Disney+ Premium + Prime Video)',
  },
  {
    id: 'combo-duo-imparable',
    name: 'Dúo Imparable',
    description: 'Netflix Premium + Disney+ Premium con deportes en vivo.',
    includes: [
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Premium (ESPN)', detail: 'Deportes en vivo • 30 días', icon: 'disney' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['netflix', 'disney'],
    priceBs: 8000,
    available: true,
    whatsappTitle: 'Combo Dúo Imparable (Netflix Premium + Disney+ Premium)',
  },
  {
    id: 'combo-iptv-cine',
    name: 'IPTV + Cine',
    description: 'Flujo TV (+1.000 canales) + Netflix Premium 4K.',
    includes: [
      { label: 'Flujo TV HD', detail: '+1.000 canales en vivo • 30 días', icon: 'flujo' },
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    badge: 'Más Vendido',
    badgeTone: 'emerald',
    icons: ['flujo', 'netflix'],
    priceBs: 7000,
    available: true,
    whatsappTitle: 'Combo IPTV + Cine (Flujo TV + Netflix Premium 4K)',
  },
  {
    id: 'combo-total',
    name: 'Combo Total',
    description: 'Flujo TV + Netflix Premium + Disney+ Estándar.',
    includes: [
      { label: 'Flujo TV HD', detail: '+1.000 canales en vivo • 30 días', icon: 'flujo' },
      { label: 'Netflix Premium 4K', detail: 'Perfil privado • 30 días', icon: 'netflix' },
      { label: 'Disney+ Estándar', detail: 'Perfil privado • 30 días', icon: 'disney' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['flujo', 'netflix', 'disney'],
    priceBs: 9000,
    available: true,
    whatsappTitle: 'Combo Total (Flujo TV + Netflix Premium + Disney+ Estándar)',
  },
  {
    id: 'combo-entretenimiento-plus',
    name: 'Entretenimiento Plus',
    description: 'Disney+ Estándar + Max (HBO) + Paramount+.',
    includes: [
      { label: 'Disney+ Estándar', detail: 'Perfil privado • 30 días', icon: 'disney' },
      { label: 'Max (HBO)', detail: 'Cine, HBO y Champions • 30 días', icon: 'max' },
      { label: 'Paramount+', detail: 'Series y cine • 30 días', icon: 'paramount' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['disney', 'max', 'paramount'],
    priceBs: 7000,
    available: true,
    whatsappTitle: 'Combo Entretenimiento Plus (Disney+ Estándar + Max + Paramount+)',
  },
  {
    id: 'combo-creador-master',
    name: 'Creador Máster',
    description: 'CapCut Pro (1M) + Canva Pro (1M) + Gemini Pro (18M).',
    includes: [
      { label: 'CapCut Pro', detail: 'Sin marca de agua • 1 Mes', icon: 'capcut' },
      { label: 'Canva Pro a tu correo', detail: 'Activación directa • 1 Mes', icon: 'canva' },
      { label: 'Gemini Pro IA', detail: 'Plan extendido • 18 Meses', icon: 'gemini' },
    ],
    durationTag: '1M + 18M',
    category: 'combos',
    icons: ['capcut', 'canva', 'gemini'],
    priceBs: 12900,
    available: true,
    whatsappTitle: 'Combo Creador Máster (CapCut Pro 1M + Canva Pro 1M + Gemini Pro 18M)',
  },
  {
    id: 'combo-sonido-pro',
    name: 'Sonido Pro',
    description: 'Spotify Premium (3 Meses) + YouTube Premium (1 Mes).',
    includes: [
      { label: 'Spotify Premium', detail: 'Sin anuncios • 3 Meses', icon: 'spotify' },
      { label: 'YouTube Premium', detail: 'Videos + YT Music • 1 Mes', icon: 'youtube' },
    ],
    durationTag: '3M + 1M',
    category: 'combos',
    icons: ['spotify', 'youtube'],
    priceBs: 8500,
    available: true,
    whatsappTitle: 'Combo Sonido Pro (Spotify Premium 3 Meses + YouTube Premium 1 Mes)',
  },
  {
    id: 'combo-noveleros',
    name: 'Noveleros',
    description: 'DramaBox + ViX Premium sin interrupciones.',
    includes: [
      { label: 'DramaBox HD', detail: 'Dramas cortos completos • 30 días', icon: 'dramabox' },
      { label: 'ViX Premium', detail: 'Novelas, cine y fútbol • 30 días', icon: 'vix' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['dramabox', 'vix'],
    priceBs: 5500,
    available: true,
    whatsappTitle: 'Combo Noveleros (DramaBox + ViX Premium)',
  },
  {
    id: 'combo-anime-accion',
    name: 'Anime y Acción',
    description: 'Crunchyroll Mega Fan + Prime Video.',
    includes: [
      { label: 'Crunchyroll Mega Fan', detail: 'Simulcast sin anuncios • 30 días', icon: 'crunchyroll' },
      { label: 'Prime Video', detail: 'Series y cine HD • 30 días', icon: 'prime' },
    ],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['crunchyroll', 'prime'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'Combo Anime y Acción (Crunchyroll Mega Fan + Prime Video)',
  },
  {
    id: 'combo-duo-estudiantil',
    name: 'Dúo Estudiantil',
    description: 'YouTube Premium (1M) + Canva Pro a tu correo (1M).',
    includes: [
      { label: 'YouTube Premium', detail: 'Videos + YT Music • 1 Mes', icon: 'youtube' },
      { label: 'Canva Pro a tu correo', detail: 'Activado en tu cuenta • 1 Mes', icon: 'canva' },
    ],
    durationTag: '1 Mes',
    category: 'combos',
    icons: ['youtube', 'canva'],
    priceBs: 4100,
    available: true,
    whatsappTitle: 'Combo Dúo Estudiantil (YouTube Premium 1M + Canva Pro 1M)',
  },

  // ==================== STREAMING (30 DÍAS) (24) ====================
  {
    id: 'netflix-4k',
    name: 'Netflix Premium',
    description: 'Perfil privado 4K Ultra HD sin caídas.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['netflix'],
    priceBs: 4800,
    available: true,
    whatsappTitle: 'Netflix Premium 4K (30 días)',
  },
  {
    id: 'disney-premium',
    name: 'Disney+ Premium',
    description: 'Películas, series y todo el deporte de ESPN en vivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['disney'],
    priceBs: 4200,
    available: true,
    whatsappTitle: 'Disney+ Premium con ESPN (30 días)',
  },
  {
    id: 'disney-estandar',
    name: 'Disney+ Estándar',
    description: 'Catálogo completo de Disney, Pixar, Marvel y Star Wars.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['disney'],
    priceBs: 3000,
    available: true,
    whatsappTitle: 'Disney+ Estándar (30 días)',
  },
  {
    id: 'universal-plus',
    name: 'Universal+',
    description: 'Series exclusivas, cine y canales en vivo de Universal.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['universal'],
    priceBs: 3700,
    available: true,
    whatsappTitle: 'Universal+ (30 días)',
  },
  {
    id: 'dramabox',
    name: 'DramaBox',
    description: 'Series verticales y dramas cortos completos en HD.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['dramabox'],
    priceBs: 4900,
    available: true,
    whatsappTitle: 'DramaBox (30 días)',
  },
  {
    id: 'max-hbo',
    name: 'Max (HBO)',
    description: 'Estrenos de cine, series originales de HBO y Champions.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['max'],
    priceBs: 2400,
    available: true,
    whatsappTitle: 'Max (HBO) (30 días)',
  },
  {
    id: 'crunchyroll',
    name: 'Crunchyroll Mega Fan',
    description: 'Anime en simulcast sin anuncios y en alta definición.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['crunchyroll'],
    priceBs: 2500,
    available: true,
    whatsappTitle: 'Crunchyroll Mega Fan (30 días)',
  },
  {
    id: 'apple-tv',
    name: 'Apple TV+',
    description: 'Producciones originales Apple Originals en calidad 4K HDR.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['appletv'],
    priceBs: 2500,
    available: true,
    whatsappTitle: 'Apple TV+ (30 días)',
  },
  {
    id: 'viki-rakuten',
    name: 'Viki Rakuten',
    description: 'Doramas coreanos y asiáticos con subtítulos en español.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['viki'],
    priceBs: 2400,
    available: true,
    whatsappTitle: 'Viki Rakuten (30 días)',
  },
  {
    id: 'prime-video',
    name: 'Prime Video',
    description: 'Películas, series Amazon Originals y envío de contenido HD.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['prime'],
    priceBs: 2200,
    available: true,
    whatsappTitle: 'Prime Video (30 días)',
  },
  {
    id: 'paramount-plus',
    name: 'Paramount+',
    description: 'Cine de taquilla, series exclusivas y fútbol en vivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['paramount'],
    priceBs: 2400,
    available: true,
    whatsappTitle: 'Paramount+ (30 días)',
  },
  {
    id: 'vix-premium',
    name: 'ViX Premium',
    description: 'Novelas, series en español, cine y fútbol en vivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['vix'],
    priceBs: 1800,
    available: true,
    whatsappTitle: 'ViX Premium (30 días)',
  },
  {
    id: 'atresplayer',
    name: 'Atresplayer',
    description: 'Series españolas, programas y canales de Atresmedia.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['atresplayer'],
    priceBs: 3600,
    available: true,
    whatsappTitle: 'Atresplayer (30 días)',
  },
  {
    id: 'dazn',
    name: 'DAZN',
    description: 'Boxeo, MMA, fútbol europeo y deportes en vivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['dazn'],
    priceBs: 4400,
    available: true,
    whatsappTitle: 'DAZN (30 días)',
  },
  {
    id: 'flixole',
    name: 'FlixOlé',
    description: 'El mayor catálogo de cine español y clásicos restaurados.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['flixole'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'FlixOlé (30 días)',
  },
  {
    id: 'gagaoolala',
    name: 'GagaOOLala',
    description: 'Cine y series asiáticas e internacionales LGBTQ+.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['gagaoolala'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'GagaOOLala (30 días)',
  },
  {
    id: 'formula-1',
    name: 'Formula 1 TV',
    description: 'Todas las carreras en vivo, cámaras onboard y telemetría.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['f1tv'],
    priceBs: 7000,
    available: true,
    whatsappTitle: 'Formula 1 TV (30 días)',
  },
  {
    id: 'passionflix',
    name: 'Passionflix',
    description: 'Películas y series románticas basadas en best-sellers.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['passionflix'],
    priceBs: 3600,
    available: true,
    whatsappTitle: 'Passionflix (30 días)',
  },
  {
    id: 'peacock',
    name: 'Peacock',
    description: 'Cine de Universal, series de NBC y deportes en vivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['peacock'],
    priceBs: 4000,
    available: true,
    whatsappTitle: 'Peacock (30 días)',
  },
  {
    id: 'plex',
    name: 'Plex',
    description: 'Películas, series bajo demanda y canales en vivo gratis de anuncios.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['plex'],
    priceBs: 2500,
    available: true,
    whatsappTitle: 'Plex (30 días)',
  },
  {
    id: 'youku',
    name: 'Youku',
    description: 'Dramas chinos, variedades y anime asiático en HD.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['youku'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'Youku (30 días)',
  },
  {
    id: 'mangotv',
    name: 'MangoTV',
    description: 'Reality shows, dramas y entretenimiento asiático exclusivo.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['mangotv'],
    priceBs: 4400,
    available: true,
    whatsappTitle: 'MangoTV (30 días)',
  },
  {
    id: 'iqiyi',
    name: 'iQIYI',
    description: 'K-Dramas, C-Dramas y anime asiático en alta definición.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['iqiyi'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'iQIYI (30 días)',
  },
  {
    id: 'kocowa',
    name: 'Kocowa',
    description: 'Programas de variedades, K-Pop y dramas coreanos al día.',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['kocowa'],
    priceBs: 3500,
    available: true,
    whatsappTitle: 'Kocowa (30 días)',
  },

  // ==================== TV EN VIVO (30 DÍAS) (3) ====================
  {
    id: 'flujo-tv',
    name: 'Flujo TV',
    description: '+1.000 canales en vivo, deportes PPV, películas y series.',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['flujo'],
    priceBs: 3200,
    available: true,
    whatsappTitle: 'Flujo TV (30 días)',
  },
  {
    id: 'tele-latino',
    name: 'Tele Latino',
    description: 'Televisión en vivo internacional, deportes y cine.',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['telelatino'],
    priceBs: 3200,
    available: true,
    whatsappTitle: 'Tele Latino (30 días)',
  },
  {
    id: 'oleada-tv',
    name: 'Oleada TV',
    description: 'Señal estable HD con canales latinos, deportivos y cine.',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['oleada'],
    priceBs: 3200,
    available: true,
    whatsappTitle: 'Oleada TV (30 días)',
  },

  // ==================== MÚSICA (5 TARJETAS / 9 FILAS CSV) ====================
  {
    id: 'youtube-premium',
    name: 'YouTube Premium (Correo personal)',
    description: 'Videos sin anuncios, reproducción en segundo plano y YT Music.',
    durationTag: 'Multi-Plan',
    category: 'musica',
    icons: ['youtube'],
    available: true,
    variants: [
      {
        id: 'youtube-1m',
        label: '1 Mes',
        shortLabel: '1 Mes',
        priceBs: 3000,
        available: true,
        whatsappTitle: 'YouTube Premium Correo personal (1 Mes)',
      },
      {
        id: 'youtube-3m',
        label: '3 Meses',
        shortLabel: '3 Meses',
        priceBs: 7500,
        available: true,
        whatsappTitle: 'YouTube Premium Correo personal (3 Meses)',
      },
    ],
  },
  {
    id: 'spotify-premium',
    name: 'Spotify Premium',
    description: 'Música sin anuncios, descargas offline y audio de alta calidad.',
    durationTag: 'Multi-Plan',
    category: 'musica',
    icons: ['spotify'],
    available: true,
    variants: [
      {
        id: 'spotify-nueva-1m',
        label: 'Cuenta nueva 1 Mes',
        shortLabel: 'Nueva 1M',
        priceBs: 3500,
        available: true,
        whatsappTitle: 'Spotify Premium Cuenta nueva (1 Mes)',
      },
      {
        id: 'spotify-propia-1m',
        label: 'A tu cuenta 1 Mes',
        shortLabel: 'Tu cuenta 1M',
        priceBs: 4400,
        available: true,
        whatsappTitle: 'Spotify Premium a tu cuenta (1 Mes)',
      },
      {
        id: 'spotify-nueva-3m',
        label: 'Cuenta nueva 3 Meses',
        shortLabel: 'Nueva 3M',
        priceBs: 7000,
        available: true,
        whatsappTitle: 'Spotify Premium Cuenta nueva (3 Meses)',
      },
      {
        id: 'spotify-propia-3m',
        label: 'A correo personal 3 Meses',
        shortLabel: 'Tu correo 3M',
        priceBs: 11000,
        available: true,
        whatsappTitle: 'Spotify Premium a correo personal (3 Meses)',
      },
    ],
  },
  {
    id: 'apple-music',
    name: 'Apple Music (1 Mes)',
    description: 'Audio espacial Dolby Atmos y catálogo sin pérdida (Lossless).',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['applemusic'],
    priceBs: 4000,
    available: true,
    whatsappTitle: 'Apple Music (1 Mes)',
  },
  {
    id: 'deezer',
    name: 'Deezer (1 Mes)',
    description: 'Música en alta fidelidad HiFi y playlists personalizadas.',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['deezer'],
    priceBs: 4000,
    available: true,
    whatsappTitle: 'Deezer (1 Mes)',
  },
  {
    id: 'tidal',
    name: 'Tidal (1 Mes)',
    description: 'Sonido de estudio Máster/HiFi sin anuncios ni interrupciones.',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['tidal'],
    priceBs: 4000,
    available: true,
    whatsappTitle: 'Tidal (1 Mes)',
  },

  // ==================== DISEÑO Y EDICIÓN (4 TARJETAS / 9 FILAS CSV) ====================
  {
    id: 'canva-pro',
    name: 'Canva Pro (A tu correo)',
    description: 'Plantillas premium, quitafondos IA y kit de marca activado en tu cuenta.',
    durationTag: 'Multi-Plan',
    category: 'diseno',
    icons: ['canva'],
    available: true,
    variants: [
      {
        id: 'canva-1m',
        label: '1 Mes',
        shortLabel: '1M',
        priceBs: 2000,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (1 Mes)',
      },
      {
        id: 'canva-3m',
        label: '3 Meses',
        shortLabel: '3M',
        priceBs: 3000,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (3 Meses)',
      },
      {
        id: 'canva-6m',
        label: '6 Meses',
        shortLabel: '6M',
        priceBs: 4500,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (6 Meses)',
      },
      {
        id: 'canva-1a',
        label: '1 Año',
        shortLabel: '1 Año',
        priceBs: 5500,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (1 Año)',
      },
      {
        id: 'canva-2a',
        label: '2 Años',
        shortLabel: '2 Años',
        priceBs: 7500,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (2 Años)',
      },
      {
        id: 'canva-lifetime',
        label: 'Lifetime',
        shortLabel: 'Lifetime',
        priceBs: 20000,
        available: true,
        whatsappTitle: 'Canva Pro a tu correo (Lifetime)',
      },
    ],
  },
  {
    id: 'capcut-1m',
    name: 'CapCut Pro (1 Mes)',
    description: 'Efectos Pro, subtítulos automáticos y exportación sin marca de agua.',
    durationTag: '1 Mes',
    category: 'diseno',
    icons: ['capcut'],
    priceBs: 4700,
    available: true,
    whatsappTitle: 'CapCut Pro (1 Mes)',
  },
  {
    id: 'adobe-cc-1m',
    name: 'Adobe Creative Cloud Completo (1 Mes)',
    description: 'Acceso a Photoshop, Premiere, Illustrator, After Effects y más.',
    durationTag: '1 Mes',
    category: 'diseno',
    icons: ['adobecc'],
    priceBs: 21250,
    available: true,
    whatsappTitle: 'Adobe Creative Cloud Completo (1 Mes)',
  },
  {
    id: 'adobe-express-3m',
    name: 'Adobe Express (3 Meses)',
    description: 'Diseño rápido para redes sociales con recursos premium incluidos.',
    durationTag: '3 Meses',
    category: 'diseno',
    icons: ['adobeexpress'],
    priceBs: 5900,
    available: true,
    whatsappTitle: 'Adobe Express (3 Meses)',
  },

  // ==================== INTELIGENCIA ARTIFICIAL (4 TARJETAS / 7 FILAS CSV) ====================
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus (1 Mes)',
    description: 'Acceso prioritario a modelos avanzados, análisis de archivos e imágenes.',
    durationTag: '1 Mes',
    category: 'ia',
    icons: ['chatgpt'],
    priceBs: 6700,
    available: true,
    whatsappTitle: 'ChatGPT Plus (1 Mes)',
  },
  {
    id: 'claude-pro',
    name: 'Claude Pro (1 Mes)',
    description: 'Redacción avanzada, programación y análisis profundo de documentos.',
    durationTag: '1 Mes',
    category: 'ia',
    icons: ['claude'],
    priceBs: 23600,
    available: true,
    whatsappTitle: 'Claude Pro (1 Mes)',
  },
  {
    id: 'gemini-pro-18m',
    name: 'Gemini Pro (18 Meses)',
    description: 'IA avanzada de Google con integración en Workspace y almacenamiento.',
    durationTag: '18 Meses',
    category: 'ia',
    icons: ['gemini'],
    priceBs: 9000,
    available: true,
    whatsappTitle: 'Gemini Pro (18 Meses)',
  },
  {
    id: 'gemini-plus',
    name: 'Gemini Plus',
    description: 'Potencia extra de IA de Google para tareas, estudio y creación.',
    durationTag: 'Multi-Plan',
    category: 'ia',
    icons: ['gemini'],
    available: true,
    variants: [
      {
        id: 'gemini-plus-1m',
        label: '1 Mes',
        shortLabel: '1 Mes',
        priceBs: 1500,
        available: true,
        whatsappTitle: 'Gemini Plus (1 Mes)',
      },
      {
        id: 'gemini-plus-3m',
        label: '3 Meses',
        shortLabel: '3 Meses',
        priceBs: 3900,
        available: true,
        whatsappTitle: 'Gemini Plus (3 Meses)',
      },
      {
        id: 'gemini-plus-6m',
        label: '6 Meses',
        shortLabel: '6 Meses',
        priceBs: 6000,
        available: true,
        whatsappTitle: 'Gemini Plus (6 Meses)',
      },
      {
        id: 'gemini-plus-12m',
        label: '12 Meses',
        shortLabel: '12 Meses',
        priceBs: 7000,
        available: true,
        whatsappTitle: 'Gemini Plus (12 Meses)',
      },
    ],
  },
];

/* ============================================================================
 * 4. UTILIDADES DE FORMATO Y MOTOR CSV EN TIEMPO REAL (GOOGLE SHEETS)
 * ============================================================================ */

function formatBs(value) {
  const rounded = Math.round(Number(value || 0));
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function generateOrderId() {
  return `#NS-${Math.floor(100000 + Math.random() * 900000)}`;
}

/**
 * Limpia cualquier formato de moneda en `precio_bs` (ej: "Bs. 4.800,00", "4.800", "4800")
 * convirtiéndolo de forma exacta a número entero (4800).
 */
export function parsePrecioBs(raw) {
  if (typeof raw === 'number' && !Number.isNaN(raw)) {
    return Math.round(raw);
  }
  const str = String(raw || '').trim();
  if (!str) return null;

  // Extraer únicamente dígitos, puntos y comas, limpiando "Bs." o espacios iniciales
  const numeric = str.replace(/[^0-9.,]/g, '').replace(/^[.,]+|[.,]+$/g, '');
  if (!numeric) return null;

  let normalized = numeric;

  if (numeric.includes(',') && numeric.includes('.')) {
    if (numeric.lastIndexOf(',') > numeric.lastIndexOf('.')) {
      // Formato venezolano/español: "4.800,00" o "21.250,50"
      normalized = numeric.replace(/\./g, '').replace(',', '.');
    } else {
      // Formato anglosajón: "4,800.00"
      normalized = numeric.replace(/,/g, '');
    }
  } else if (numeric.includes(',')) {
    // Si termina en ,0 o ,00 es separador decimal ("4800,00"); si tiene 3 dígitos ("4,800") es miles
    if (/,\d{1,2}$/.test(numeric)) {
      normalized = numeric.replace(',', '.');
    } else {
      normalized = numeric.replace(/,/g, '');
    }
  } else if (numeric.includes('.')) {
    // Si tiene patrón de miles ("4.800" o "1.250.000") quitar puntos; si es ".00" dejar decimal
    if (/^\d{1,3}(\.\d{3})+$/.test(numeric)) {
      normalized = numeric.replace(/\./g, '');
    }
  }

  const parsed = parseFloat(normalized);
  return !Number.isNaN(parsed) && parsed > 0 ? Math.round(parsed) : null;
}

/**
 * Evita mostrar errores de fórmula de Google Sheets (ej. "#ERROR!" cuando una celda inicia con "+")
 */
function sanitizeDescription(rawDesc, fallbackDesc = '') {
  const trimmed = String(rawDesc || '').trim();
  if (!trimmed || /^#[A-Z0-9/¿?¡!]+$/i.test(trimmed) || trimmed.startsWith('#ERROR')) {
    return fallbackDesc;
  }
  return trimmed;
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

/**
 * Sincroniza el CSV de Google Sheets (`id, nombre, categoria, descripcion, precio_bs, disponible`)
 * sobre el catálogo agrupado local, soportando actualización de precios, textos, stock y filas nuevas.
 */
export function applyGoogleSheetCsv(csvText, baseCatalog) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return baseCatalog;

  const delimiter = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
  const headers = splitCsvLine(lines[0], delimiter).map((h) =>
    h
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
  );

  const idxId = headers.indexOf('id');
  const idxNombre = headers.indexOf('nombre');
  const idxCategoria = headers.indexOf('categoria');
  const idxDescripcion = headers.indexOf('descripcion');
  const idxPrecioBs = headers.indexOf('precio_bs');
  const idxPrecioUsdt = headers.indexOf('precio_usdt');
  const idxDisponible = headers.indexOf('disponible');

  if (idxId === -1 || (idxPrecioBs === -1 && idxPrecioUsdt === -1)) {
    return baseCatalog;
  }

  const rowMap = new Map();

  // Ignorar fila 1 (encabezados) y procesar todas las filas de productos
  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i], delimiter);
    const id = (cols[idxId] || '').trim();
    if (!id || ['TASA', 'EXCHANGE_RATE', 'CONFIG_TASA'].includes(id.toUpperCase())) continue;

    let priceBs = idxPrecioBs !== -1 ? parsePrecioBs(cols[idxPrecioBs]) : null;
    if (priceBs === null && idxPrecioUsdt !== -1) {
      const usdtVal = parseFloat(String(cols[idxPrecioUsdt] || '').replace(',', '.'));
      if (!Number.isNaN(usdtVal) && usdtVal > 0) {
        priceBs = Math.round((usdtVal * CONFIG.EXCHANGE_RATE) / 50) * 50;
      }
    }

    const available = idxDisponible !== -1 ? parseAvailableFlag(cols[idxDisponible]) : true;
    const nombre = idxNombre !== -1 ? (cols[idxNombre] || '').trim() : '';
    const categoria = idxCategoria !== -1 ? (cols[idxCategoria] || '').trim() : '';
    const descripcion = idxDescripcion !== -1 ? (cols[idxDescripcion] || '').trim() : '';

    rowMap.set(id, {
      id,
      nombre,
      categoria,
      descripcion,
      priceBs,
      available,
    });
  }

  if (rowMap.size === 0) return baseCatalog;

  const knownIds = new Set();

  const mergedCatalog = baseCatalog.map((product) => {
    knownIds.add(product.id);

    if (product.variants && product.variants.length > 0) {
      const parentRow = rowMap.get(product.id);
      const updatedVariants = product.variants.map((variant) => {
        knownIds.add(variant.id);
        const vRow = rowMap.get(variant.id);
        if (!vRow) return variant;

        return {
          ...variant,
          priceBs: vRow.priceBs !== null ? vRow.priceBs : variant.priceBs,
          description: sanitizeDescription(vRow.descripcion, ''),
          whatsappTitle: vRow.nombre || variant.whatsappTitle,
          available: parentRow && !parentRow.available ? false : vRow.available,
        };
      });

      const anyVariantAvailable = updatedVariants.some((v) => v.available);

      return {
        ...product,
        name: parentRow && parentRow.nombre ? parentRow.nombre : product.name,
        description:
          parentRow && parentRow.descripcion
            ? sanitizeDescription(parentRow.descripcion, product.description)
            : product.description,
        available: parentRow ? parentRow.available && anyVariantAvailable : anyVariantAvailable,
        variants: updatedVariants,
      };
    }

    const row = rowMap.get(product.id);
    if (!row) return product;

    const wasRenamed = Boolean(row.nombre && row.nombre !== product.name);
    return {
      ...product,
      name: row.nombre || product.name,
      description: sanitizeDescription(row.descripcion, product.description),
      priceBs: row.priceBs !== null ? row.priceBs : product.priceBs,
      available: row.available,
      whatsappTitle: wasRenamed ? row.nombre : product.whatsappTitle,
    };
  });

  // Soportar filas adicionales nuevas creadas directamente en Google Sheets
  rowMap.forEach((row, rowId) => {
    if (!knownIds.has(rowId) && row.nombre && row.priceBs !== null) {
      mergedCatalog.push({
        id: rowId,
        name: row.nombre,
        description: sanitizeDescription(
          row.descripcion,
          'Suscripción digital con activación inmediata.'
        ),
        durationTag: '30 Días',
        category: normalizeSheetCategory(row.categoria),
        icons: inferBrandIconsFromIdOrName(rowId, row.nombre),
        priceBs: row.priceBs,
        available: row.available,
        whatsappTitle: row.nombre,
      });
    }
  });

  return mergedCatalog;
}

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.489 1.337 5.01L2 22l5.121-1.343a9.97 9.97 0 0 0 4.91 1.295h.004c5.522 0 10.007-4.485 10.007-10.007 0-2.674-1.041-5.188-2.932-7.079A9.945 9.945 0 0 0 12.031 2Zm5.823 14.324c-.246.693-1.433 1.326-1.985 1.41-.51.077-1.155.11-1.865-.116-.43-.137-.983-.32-1.692-.626-2.979-1.286-4.924-4.285-5.073-4.484-.148-.199-1.211-1.612-1.211-3.074 0-1.462.766-2.181 1.038-2.479.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.427-.07.668.51.247.595.841 2.057.915 2.206.074.149.124.322.025.52-.099.199-.149.323-.297.496-.148.174-.312.388-.445.521-.149.148-.303.309-.13.606.173.298.769 1.268 1.651 2.055 1.135 1.011 2.091 1.325 2.388 1.473.297.149.47.124.644-.074.173-.199.742-.868.94-1.165.198-.298.396-.248.668-.149.272.099 1.732.817 2.029.966.297.149.495.223.569.347.074.124.074.719-.172 1.412Z" />
    </svg>
  );
}

/* ============================================================================
 * SLIDER / CARRUSEL DE OFERTAS SUPERIOR (AUTOMÁTICO + SWIPE TÁCTIL)
 * ============================================================================ */
function PromoCarousel({ catalog, onActionProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchDeltaX, setTouchDeltaX] = useState(0);
  const touchStartXRef = useRef(null);

  const slides = useMemo(() => {
    return PROMO_BANNERS.map((banner) => {
      const product = catalog.find((p) => p.id === banner.productId);
      if (product) {
        const priceBs = product.variants ? product.variants[0].priceBs : product.priceBs;
        return {
          ...banner,
          product,
          priceBs,
          isFromPrice: Boolean(product.variants),
          available: product.available,
        };
      }
      return { ...banner, product: null, priceBs: null, isFromPrice: false, available: true };
    });
  }, [catalog]);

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
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.1] bg-[#121212] shadow-[0_18px_45px_-15px_rgba(0,0,0,0.95)] select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transform: `translate3d(calc(-${activeIndex * 100}% + ${touchDeltaX * 0.35}px), 0, 0)`,
            }}
          >
            {slides.map((slide) => (
              <div key={slide.id} className="w-full shrink-0 relative">
                {slide.imageUrl ? (
                  <div
                    onClick={() => slide.product && slide.available && onActionProduct(slide.product)}
                    className="relative w-full h-[178px] sm:h-[250px] lg:h-[290px] cursor-pointer group overflow-hidden"
                  >
                    <img
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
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
                  <div
                    onClick={() => slide.product && slide.available && onActionProduct(slide.product)}
                    className={`relative w-full min-h-[168px] sm:min-h-[228px] lg:min-h-[252px] bg-gradient-to-r ${slide.gradient} px-4 py-4 sm:px-10 sm:py-6 flex items-center justify-between gap-2 overflow-hidden cursor-pointer group`}
                  >
                    {/* Arte gráfico luminoso y anillos decorativos */}
                    <div
                      className="absolute -right-8 top-1/2 -translate-y-1/2 w-60 sm:w-96 h-60 sm:h-96 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-110"
                      style={{ background: slide.accentGlow }}
                    />
                    <div className="absolute right-4 sm:right-14 top-1/2 -translate-y-1/2 w-36 h-36 sm:w-56 sm:h-56 rounded-full border border-white/[0.07] pointer-events-none" />
                    <div className="absolute right-9 sm:right-20 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-40 sm:h-40 rounded-full border border-[#00D4FF]/15 pointer-events-none" />

                    {/* Columna Izquierda: Visual y Directa (Cero texto largo) */}
                    <div className="relative z-10 flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-[#00D4FF] text-[10px] sm:text-[11px] font-extrabold tracking-wide">
                          <Zap className="w-2.5 h-2.5 fill-[#00D4FF]" />
                          {slide.tag}
                        </span>
                        <span className="hidden xs:inline-block text-[10px] sm:text-xs font-semibold text-zinc-300/90 truncate">
                          {slide.chip}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mt-1 leading-none truncate">
                        {slide.title}
                      </h2>

                      {slide.priceBs && (
                        <div className="mt-1.5 sm:mt-2.5 flex items-baseline gap-1.5">
                          {slide.isFromPrice && (
                            <span className="text-[10px] sm:text-xs font-bold uppercase text-zinc-400">
                              Desde
                            </span>
                          )}
                          <span className="text-xl sm:text-3xl font-black text-[#00D4FF] drop-shadow-[0_0_16px_rgba(0,212,255,0.35)]">
                            {formatBs(slide.priceBs)}{' '}
                            <span className="text-xs sm:text-base font-extrabold text-white">
                              Bs
                            </span>
                          </span>
                        </div>
                      )}

                      {slide.product && (
                        <div className="mt-2.5 sm:mt-3.5">
                          <button
                            type="button"
                            disabled={!slide.available}
                            onClick={(e) => {
                              e.stopPropagation();
                              onActionProduct(slide.product);
                            }}
                            className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap ${
                              slide.available
                                ? 'btn-cyan-glow text-slate-950'
                                : 'bg-zinc-800 text-zinc-400 cursor-not-allowed'
                            }`}
                          >
                            <span>{slide.available ? slide.ctaText : 'Agotado'}</span>
                            {slide.available && <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Columna Derecha: Íconos 3D Protagonistas */}
                    <div className="relative z-10 shrink-0 pr-0.5 sm:pr-6 transform scale-105 sm:scale-110">
                      <ServiceArtwork icons={slide.icons} mode="banner" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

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
 * TARJETA DE COMBO AHORRO (CLIC EN TODA LA TARJETA + TEXTO SINTETIZADO)
 * ============================================================================ */
function ComboCard({ combo, onQuickView, onAddToCart, index = 0 }) {
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef(null);
  const { shortTitle, shortDesc } = getCardDisplayCopy(combo);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const badgeColors = {
    cyan: 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/40',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    violet: 'bg-violet-500/15 text-violet-300 border-violet-400/40',
  };

  const handleAdd = (e) => {
    e.stopPropagation();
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
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      onClick={() => onQuickView(combo)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onQuickView(combo);
        }
      }}
      style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}
      className="animate-card-in group bg-[#121212] border border-white/[0.08] glass-card-interactive rounded-2xl p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden cursor-pointer"
    >
      {/* Etiqueta Agotado o Badge Promocional */}
      {!combo.available ? (
        <span className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold bg-zinc-900/95 text-rose-300 border border-rose-500/35 backdrop-blur-md">
          Agotado
        </span>
      ) : (
        combo.badge && (
          <span
            className={`absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold border backdrop-blur-md ${
              badgeColors[combo.badgeTone] || badgeColors.cyan
            }`}
          >
            {combo.badge}
          </span>
        )
      )}

      <div>
        <div className={`pt-1.5 pb-0.5 transition-opacity ${!combo.available ? 'opacity-55' : ''}`}>
          <ServiceArtwork icons={combo.icons} />
        </div>

        <div className="text-center mt-1">
          <h3 className="text-[13px] sm:text-[15px] font-extrabold text-white tracking-tight leading-snug truncate group-hover:text-[#00D4FF] transition-colors">
            {shortTitle}
          </h3>
          <p className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5 truncate">
            {shortDesc}
          </p>
        </div>
      </div>

      <div className="mt-2.5 pt-2.5 border-t border-white/[0.07]">
        <div className="text-center mb-2">
          <span className="text-base sm:text-xl font-extrabold text-white tracking-tight">
            {formatBs(combo.priceBs)} <span className="text-xs font-bold text-[#00D4FF]">Bs</span>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(combo);
            }}
            className="sm:w-auto px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.08] hover:border-white/20 text-[11px] sm:text-xs font-bold text-zinc-200 flex items-center justify-center gap-1 whitespace-nowrap transition-all active:scale-95"
          >
            <Eye className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
            <span>Ver más</span>
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!combo.available}
            className={`flex-1 py-2 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center whitespace-nowrap transition-all active:scale-95 ${
              !combo.available
                ? 'bg-zinc-800/80 text-zinc-500 border border-white/[0.05] cursor-not-allowed'
                : justAdded
                ? 'btn-added-state text-slate-950'
                : 'btn-cyan-glow text-slate-950'
            }`}
          >
            {!combo.available ? (
              <span>Agotado</span>
            ) : justAdded ? (
              <span className="inline-flex items-center gap-1 animate-fade-in">
                <span>✓ Añadido</span>
              </span>
            ) : (
              <span>+ Añadir</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TARJETA INDIVIDUAL (CLIC EN TODA LA TARJETA + TEXTO SINTETIZADO + SELECTOR)
 * ============================================================================ */
function ServiceCard({ product, onQuickView, onAddToCart, index = 0 }) {
  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const { shortTitle, shortDesc } = getCardDisplayCopy(product);

  const firstAvailableId = useMemo(() => {
    if (!hasVariants) return null;
    const avail = product.variants.find((v) => v.available);
    return avail ? avail.id : product.variants[0].id;
  }, [hasVariants, product.variants]);

  const [selectedVariantId, setSelectedVariantId] = useState(firstAvailableId);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (hasVariants) {
      const exists = product.variants.find((v) => v.id === selectedVariantId);
      if (!exists) {
        setSelectedVariantId(firstAvailableId);
      }
    }
  }, [hasVariants, product.variants, selectedVariantId, firstAvailableId]);

  const activeVariant = useMemo(() => {
    if (!hasVariants) return null;
    return product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  }, [hasVariants, product.variants, selectedVariantId]);

  const currentBs = hasVariants ? activeVariant.priceBs : product.priceBs;
  const isAvailable = product.available && (!hasVariants || Boolean(activeVariant?.available));

  const handleAdd = (e) => {
    e.stopPropagation();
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
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      onClick={() => onQuickView(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onQuickView(product);
        }
      }}
      style={{ animationDelay: `${Math.min(index * 35, 300)}ms` }}
      className="animate-card-in group bg-[#121212] border border-white/[0.08] glass-card-interactive rounded-2xl p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden cursor-pointer"
    >
      {/* Etiqueta discreta de Agotado cuando disponible === "NO" */}
      {!isAvailable ? (
        <span className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold bg-zinc-900/95 text-rose-300 border border-rose-500/35 backdrop-blur-md">
          Agotado
        </span>
      ) : (
        product.badge && (
          <span className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/35">
            {product.badge}
          </span>
        )
      )}

      <div>
        {/* Logo Oficial */}
        <div className={`pt-1 pb-0.5 transition-opacity ${!isAvailable ? 'opacity-55' : ''}`}>
          <ServiceArtwork icons={product.icons} />
        </div>

        {/* Nombre + Micro-Descripción Sintetizada (1 línea limpia) */}
        <div className="text-center mt-1">
          <h3 className="text-[13px] sm:text-[15px] font-extrabold text-white tracking-tight leading-snug truncate group-hover:text-[#00D4FF] transition-colors">
            {shortTitle}
          </h3>
          <p className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5 truncate">
            {hasVariants ? activeVariant?.label : shortDesc}
          </p>
        </div>

        {/* Selector Compacto de Duración / Modalidad (excluye clic del modal) */}
        {hasVariants && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`mt-2 grid gap-1 ${
              product.variants.length <= 2
                ? 'grid-cols-2'
                : product.variants.length === 4
                ? 'grid-cols-2'
                : 'grid-cols-3'
            }`}
          >
            {product.variants.map((variant) => {
              const isSelected = variant.id === activeVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVariantId(variant.id);
                  }}
                  className={`py-1 px-1 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-all active:scale-95 border truncate ${
                    isSelected
                      ? variant.available
                        ? 'bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_10px_rgba(0,212,255,0.25)]'
                        : 'bg-rose-500/15 border-rose-500/50 text-rose-300'
                      : variant.available
                      ? 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                      : 'bg-white/[0.01] border-white/[0.04] text-zinc-600 line-through'
                  }`}
                >
                  {variant.shortLabel || variant.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Precio Exacto en Bs + Botón "+ Añadir" limpio sin cortes */}
      <div className="mt-2.5 pt-2.5 border-t border-white/[0.07]">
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
          className={`w-full py-2 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center whitespace-nowrap transition-all active:scale-95 ${
            !isAvailable
              ? 'bg-zinc-800/80 text-zinc-500 border border-white/[0.05] cursor-not-allowed'
              : justAdded
              ? 'btn-added-state text-slate-950'
              : 'btn-cyan-glow text-slate-950'
          }`}
        >
          {!isAvailable ? (
            <span>Agotado</span>
          ) : justAdded ? (
            <span className="inline-flex items-center gap-1 animate-fade-in">
              <span>✓ Añadido</span>
            </span>
          ) : (
            <span>+ Añadir</span>
          )}
        </button>
      </div>
    </article>
  );
}

/* ============================================================================
 * APLICACIÓN PRINCIPAL NOVASTREAM
 * ============================================================================ */
export default function App() {
  const [catalog, setCatalog] = useState(DEFAULT_CATALOG);
  const [combosLayout, setCombosLayout] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('streaming');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal Rápido "Ver más" con transición suave de cierre y estado "+ Añadir"
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewVariantId, setQuickViewVariantId] = useState(null);
  const [isClosingQuickView, setIsClosingQuickView] = useState(false);
  const [modalJustAdded, setModalJustAdded] = useState(false);
  const modalAddedTimerRef = useRef(null);

  // Carrito persistente + Rebote de ícono + Toast flotante "✓ Añadido al carrito"
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('novastream_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isClosingCart, setIsClosingCart] = useState(false);
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [toastState, setToastState] = useState({ visible: false, closing: false });
  const toastTimerRef = useRef(null);
  const toastCloseTimerRef = useRef(null);

  // Barra Flotante Inteligente del Carrito (oculta al bajar, reaparece al subir o añadir)
  const [isFloatingBarVisible, setIsFloatingBarVisible] = useState(true);
  const [ctaAttentionKey, setCtaAttentionKey] = useState(0);
  const lastScrollYRef = useRef(0);

  // Checkout Inteligente con Validación en Tiempo Real (Solo Nombre + Método de Pago)
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pago Móvil');
  const [formError, setFormError] = useState('');

  // Confirmación de Orden
  const [completedOrder, setCompletedOrder] = useState(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('novastream_cart_v2', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Conexión en tiempo real con Google Sheets CSV + respaldo silencioso local
  useEffect(() => {
    const csvUrl = (CONFIG.GOOGLE_SHEET_CSV_URL || '').trim();
    if (!csvUrl) return undefined;

    const controller = new AbortController();
    fetch(csvUrl, { signal: controller.signal, cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.text();
      })
      .then((csvText) => {
        const syncedCatalog = applyGoogleSheetCsv(csvText, DEFAULT_CATALOG);
        setCatalog(syncedCatalog);
      })
      .catch(() => {
        // Respaldo automático silencioso: mantiene los 62 productos locales sin mostrar errores
      });

    return () => controller.abort();
  }, []);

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

  // Cálculo dinámico del carrito en Bs según el catálogo sincronizado
  const detailedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = catalog.find((p) => p.id === item.productId);
        if (!product) return null;

        let unitPriceBs = product.priceBs;
        let planLabel = item.planLabel || product.durationTag;
        let whatsappTitle = product.whatsappTitle || product.name;

        if (item.variantId && product.variants) {
          const variant = product.variants.find((v) => v.id === item.variantId);
          if (!variant) return null;
          unitPriceBs = variant.priceBs;
          planLabel = variant.label;
          whatsappTitle = variant.whatsappTitle || `${product.name} (${variant.label})`;
        }

        return {
          ...item,
          name: product.name,
          planLabel,
          whatsappTitle,
          icons: product.icons || ['default'],
          unitPriceBs,
          lineTotalBs: unitPriceBs * item.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, catalog]);

  const totalItemsCount = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.quantity, 0),
    [detailedCart]
  );

  const totalBs = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.lineTotalBs, 0),
    [detailedCart]
  );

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
        product.description || '',
        ...(product.variants ? product.variants.map((v) => `${v.label} ${v.whatsappTitle}`) : []),
      ]
        .join(' ')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    });
  }, [catalog, normalizedQuery]);

  const showCartToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (toastCloseTimerRef.current) clearTimeout(toastCloseTimerRef.current);
    setToastState({ visible: true, closing: false });

    toastTimerRef.current = setTimeout(() => {
      setToastState({ visible: true, closing: true });
      toastCloseTimerRef.current = setTimeout(() => {
        setToastState({ visible: false, closing: false });
      }, 220);
    }, 3600);
  }, []);

  const dismissCartToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (toastCloseTimerRef.current) clearTimeout(toastCloseTimerRef.current);
    setToastState({ visible: false, closing: false });
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (toastCloseTimerRef.current) clearTimeout(toastCloseTimerRef.current);
      if (modalAddedTimerRef.current) clearTimeout(modalAddedTimerRef.current);
    };
  }, []);

  const openCartDrawer = useCallback(() => {
    setIsClosingCart(false);
    setIsCartOpen(true);
    dismissCartToast();
  }, [dismissCartToast]);

  const closeCartDrawer = useCallback(() => {
    setIsClosingCart(true);
    setTimeout(() => {
      setIsCartOpen(false);
      setIsClosingCart(false);
    }, 230);
  }, []);

  const closeQuickView = useCallback(() => {
    setIsClosingQuickView(true);
    setTimeout(() => {
      setQuickViewProduct(null);
      setIsClosingQuickView(false);
      setModalJustAdded(false);
    }, 190);
  }, []);

  // Cerrar modales con tecla Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (quickViewProduct) closeQuickView();
        else if (isCartOpen) closeCartDrawer();
        else if (isSuccessModalOpen) setIsSuccessModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, isCartOpen, isSuccessModalOpen, closeQuickView, closeCartDrawer]);

  // Detectar dirección de scroll: ocultar barra flotante al bajar y mostrar al subir
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      const delta = currentY - lastScrollYRef.current;

      if (currentY < 50) {
        setIsFloatingBarVisible((prev) => {
          if (!prev) setCtaAttentionKey((k) => k + 1);
          return true;
        });
        lastScrollYRef.current = currentY;
        return;
      }

      if (Math.abs(delta) < 10) return;

      if (delta > 0) {
        setIsFloatingBarVisible(false);
      } else {
        setIsFloatingBarVisible((prev) => {
          if (!prev) setCtaAttentionKey((k) => k + 1);
          return true;
        });
      }
      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    // Rebote animado del carrito + reaparición inmediata de barra flotante y pulso CTA
    setCartBounceKey((k) => k + 1);
    setIsFloatingBarVisible(true);
    setCtaAttentionKey((k) => k + 1);

    if (openDrawerImmediately) {
      openCartDrawer();
    } else {
      showCartToast();
    }
  };

  const handleOpenQuickView = (product) => {
    if (modalAddedTimerRef.current) clearTimeout(modalAddedTimerRef.current);
    setModalJustAdded(false);
    setIsClosingQuickView(false);
    if (product.variants && product.variants.length > 0) {
      const avail = product.variants.find((v) => v.available);
      setQuickViewVariantId(avail ? avail.id : product.variants[0].id);
    } else {
      setQuickViewVariantId(null);
    }
    setQuickViewProduct(product);
  };

  const handleBannerAction = (product) => {
    if (!product.available) return;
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

  // Validación en Tiempo Real del Checkout
  const isNameValid = customerName.trim().length >= 2;
  const isPaymentValid = Boolean(paymentMethod);
  const isCheckoutReady = isNameValid && isPaymentValid && detailedCart.length > 0;

  // Envío directo a WhatsApp (+58 414-9647868) con mensaje limpio solo en Bs
  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const cleanName = customerName.trim();

    if (!cleanName || cleanName.length < 2) {
      setFormError('Completa tu nombre para enviar el pedido');
      return;
    }
    if (!paymentMethod) {
      setFormError('Selecciona un método de pago');
      return;
    }
    if (detailedCart.length === 0) return;

    setFormError('');
    const orderId = generateOrderId();

    const orderLines = detailedCart
      .map((item) => `• ${item.quantity}x ${item.whatsappTitle} — ${formatBs(item.lineTotalBs)} Bs`)
      .join('\n');

    const whatsappMessage = [
      'Nuevo pedido NOVASTREAM',
      `Orden: ${orderId}`,
      `Cliente: ${cleanName}`,
      `Método: ${paymentMethod}`,
      '',
      'Detalle del pedido:',
      orderLines,
      '',
      `*Total a pagar: ${formatBs(totalBs)} Bs*`,
    ].join('\n');

    const cleanWaNumber = String(CONFIG.WHATSAPP_NUMBER).replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    setCompletedOrder({
      orderId,
      customerName: cleanName,
      paymentMethod,
      totalBs,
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
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[640px] h-[300px] rounded-full bg-[#00D4FF]/[0.07] blur-[120px]" />
      </div>

      {/* HEADER ULTRACOMPACTO Y ESTILIZADO */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-12 sm:h-14 flex items-center justify-between gap-2">
          {/* Logo con scroll suave hasta arriba */}
          <button
            type="button"
            onClick={() => {
              if (searchQuery) setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Ir al inicio"
            className="shrink-0 focus:outline-none active:scale-95 transition-transform"
          >
            <NovaStreamLogo size="xs" compactMobile />
          </button>

          {/* Buscador compacto y delgado */}
          <div className="relative w-44 sm:w-64 md:w-72 max-w-[55vw]">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar servicio..."
              className="w-full h-8 sm:h-9 bg-white/[0.04] hover:bg-white/[0.06] border border-white/[0.08] focus:border-[#00D4FF]/80 rounded-full pl-8 pr-7 py-0 text-[16px] sm:text-xs leading-none text-white placeholder-zinc-500 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Botón Carrito Compacto con Rebote */}
          <button
            type="button"
            onClick={openCartDrawer}
            aria-label="Abrir carrito"
            className="relative shrink-0 h-8 sm:h-9 inline-flex items-center gap-1.5 px-2.5 sm:px-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] hover:border-[#00D4FF]/50 transition-all active:scale-95"
          >
            <span
              key={`icon-${cartBounceKey}`}
              className={cartBounceKey > 0 ? 'inline-flex animate-cart-bounce' : 'inline-flex'}
            >
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D4FF]" />
            </span>
            <span
              key={`badge-${cartBounceKey}`}
              className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                totalItemsCount > 0
                  ? 'bg-[#00D4FF] text-slate-950 shadow-[0_0_10px_rgba(0,212,255,0.65)]'
                  : 'bg-white/10 text-zinc-400'
              } ${cartBounceKey > 0 ? 'animate-badge-pop' : ''}`}
            >
              {totalItemsCount}
            </span>
          </button>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative z-10">
        {normalizedQuery ? (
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
                      onQuickView={handleOpenQuickView}
                      onAddToCart={handleAddToCart}
                      index={idx}
                    />
                  ) : (
                    <ServiceCard
                      key={item.id}
                      product={item}
                      onQuickView={handleOpenQuickView}
                      onAddToCart={handleAddToCart}
                      index={idx}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="bg-[#121212] border border-white/[0.08] rounded-2xl p-8 text-center my-4">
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
            {/* SLIDER DE OFERTAS */}
            <PromoCarousel catalog={catalog} onActionProduct={handleBannerAction} />

            {/* NUESTROS MEJORES COMBOS */}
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

                  <div className="inline-flex items-center rounded-xl bg-[#121212] border border-white/[0.08] p-0.5">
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
                      <span>2x2</span>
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
                  <div
                    key="combos-grid"
                    className="animate-tab-glide grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4"
                  >
                    {combosList.map((combo, idx) => (
                      <ComboCard
                        key={combo.id}
                        combo={combo}
                        onQuickView={handleOpenQuickView}
                        onAddToCart={handleAddToCart}
                        index={idx}
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    key="combos-carousel"
                    className="animate-tab-glide flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-3 px-3 sm:mx-0 sm:px-0"
                  >
                    {combosList.map((combo, idx) => (
                      <div
                        key={combo.id}
                        className="w-[46%] min-w-[168px] sm:w-[235px] shrink-0 snap-start"
                      >
                        <ComboCard
                          combo={combo}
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

            {/* CATÁLOGO INDIVIDUAL POR CATEGORÍAS */}
            <section className="pt-2 pb-8">
              <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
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
                            : 'bg-[#121212] border-white/[0.08] text-zinc-300 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  key={activeCategory}
                  className="animate-tab-glide min-h-[360px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4 mt-1 content-start"
                >
                  {individualByTab.map((product, idx) => (
                    <ServiceCard
                      key={product.id}
                      product={product}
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

      {/* FOOTER COMPACTO (CERO MENCIONES DE TASA O DÓLARES) */}
      <footer className="relative z-10 border-t border-white/[0.06] py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <NovaStreamLogo size="sm" />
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

      {/* NOTIFICACIÓN FLOTANTE (TOAST) DE CARRITO */}
      {toastState.visible && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 left-1/2 z-[60] w-[calc(100%-1.5rem)] max-w-sm pb-[env(safe-area-inset-bottom)] pointer-events-none ${
            toastState.closing ? 'animate-toast-out' : 'animate-toast-in'
          }`}
        >
          <div className="pointer-events-auto floating-cart-glass rounded-full pl-4 pr-2 py-2 flex items-center justify-between gap-3">
            <span className="text-xs sm:text-[13px] font-bold text-white whitespace-nowrap flex items-center gap-1.5">
              <span className="text-[#00D4FF] font-black">✓</span>
              <span>Añadido al carrito</span>
            </span>

            <button
              type="button"
              onClick={() => {
                if (quickViewProduct) {
                  setQuickViewProduct(null);
                  setIsClosingQuickView(false);
                }
                openCartDrawer();
              }}
              className="cta-ver-carrito cta-pulse-once shrink-0 px-4 py-1.5 rounded-full text-slate-950 font-extrabold text-xs whitespace-nowrap active:scale-95 transition-transform"
            >
              Ver carrito
            </button>
          </div>
        </div>
      )}

      {/* BARRA FLOTANTE INTELIGENTE DEL CARRITO (Oculta al bajar, reaparece al subir o añadir) */}
      {totalItemsCount > 0 && !isCartOpen && !toastState.visible && !quickViewProduct && (
        <div
          className={`fixed bottom-3.5 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[400px] z-30 pb-[env(safe-area-inset-bottom)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFloatingBarVisible
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : 'translate-y-[140%] opacity-0 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={openCartDrawer}
            className="w-full p-2.5 pl-3 rounded-2xl floating-cart-glass flex items-center justify-between gap-2.5 active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/45 text-[#00D4FF] font-extrabold text-xs flex items-center justify-center shrink-0">
                {totalItemsCount}
              </span>
              <div className="text-left min-w-0">
                <p className="text-[10px] text-zinc-400 font-medium leading-none">
                  Total de tu carrito
                </p>
                <p className="text-sm font-extrabold text-white mt-0.5 truncate">
                  {formatBs(totalBs)} <span className="text-xs text-[#00D4FF]">Bs</span>
                </p>
              </div>
            </div>

            <span
              key={`cta-pulse-${ctaAttentionKey}`}
              className="cta-ver-carrito cta-pulse-once px-3.5 py-2 rounded-xl text-xs font-extrabold text-slate-950 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Ver carrito</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />
            </span>
          </button>
        </div>
      )}

      {/* MODAL DE DETALLE RÁPIDO ENRIQUECIDO (BOTÓN "X" CORREGIDO CON Z-30 Y ÁREA TÁCTIL AMPLIA) */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div
            className={`fixed inset-0 bg-black/80 backdrop-blur-md ${
              isClosingQuickView ? 'animate-fade-out' : 'animate-fade-in'
            }`}
            onClick={closeQuickView}
            aria-hidden="true"
          />

          <div
            className={`relative z-10 w-full sm:max-w-md max-h-[90vh] overflow-y-auto custom-scrollbar rounded-t-3xl sm:rounded-3xl bg-[#121212] border-t sm:border border-white/[0.12] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_25px_70px_rgba(0,0,0,0.95)] ${
              isClosingQuickView ? 'animate-modal-out' : 'animate-modal-pop'
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeQuickView();
              }}
              aria-label="Cerrar detalles"
              className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/[0.1] flex items-center justify-center text-white cursor-pointer transition-all active:scale-90"
            >
              <X className="w-4 h-4 pointer-events-none" />
            </button>

            {/* Logo en Grande */}
            <ServiceArtwork icons={quickViewProduct.icons} mode="modal" />

            {/* Nombre y Descripción Completa */}
            <div className="text-center mt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/30 text-[#00D4FF] text-[11px] font-extrabold">
                <Zap className="w-3 h-3 fill-[#00D4FF]" />
                {quickViewProduct.variants
                  ? quickViewProduct.variants.find((v) => v.id === quickViewVariantId)?.label
                  : quickViewProduct.durationTag}
              </span>

              <h3 className="text-xl font-extrabold text-white mt-2">{quickViewProduct.name}</h3>
              <p className="text-xs sm:text-[13px] text-zinc-300 mt-1.5 leading-relaxed">
                {(quickViewProduct.variants &&
                  quickViewProduct.variants.find((v) => v.id === quickViewVariantId)
                    ?.description) ||
                  quickViewProduct.description}
              </p>
            </div>

            {/* Plataformas Incluidas (si es Combo) */}
            {quickViewProduct.includes && quickViewProduct.includes.length > 0 && (
              <div className="mt-4 space-y-1.5">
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

            {/* Selector de Duración / Plan (si aplica) */}
            {quickViewProduct.variants && (
              <div className="mt-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Selecciona tu plan
                </span>
                <div
                  className={`grid gap-1.5 ${
                    quickViewProduct.variants.length <= 2
                      ? 'grid-cols-2'
                      : quickViewProduct.variants.length === 4
                      ? 'grid-cols-2'
                      : 'grid-cols-3'
                  }`}
                >
                  {quickViewProduct.variants.map((v) => {
                    const active = v.id === quickViewVariantId;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setQuickViewVariantId(v.id);
                          setModalJustAdded(false);
                        }}
                        className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all active:scale-95 truncate ${
                          active
                            ? v.available
                              ? 'bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.22)]'
                              : 'bg-rose-500/15 border-rose-500/50 text-rose-300'
                            : v.available
                            ? 'bg-white/[0.03] border-white/[0.08] text-zinc-300 hover:border-white/20'
                            : 'bg-white/[0.01] border-white/[0.04] text-zinc-600 line-through'
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Lista de Beneficios Oficiales NOVASTREAM */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-[#0A0A0A] border border-white/[0.07] p-2.5 text-center">
                <Zap className="w-4 h-4 text-[#00D4FF] mx-auto mb-1" />
                <p className="text-[11px] font-extrabold text-white leading-tight">
                  Activación rápida
                </p>
              </div>
              <div className="rounded-xl bg-[#0A0A0A] border border-white/[0.07] p-2.5 text-center">
                <ShieldCheck className="w-4 h-4 text-[#00D4FF] mx-auto mb-1" />
                <p className="text-[11px] font-extrabold text-white leading-tight">
                  Garantía 30 días
                </p>
              </div>
              <div className="rounded-xl bg-[#0A0A0A] border border-white/[0.07] p-2.5 text-center">
                <Headphones className="w-4 h-4 text-[#00D4FF] mx-auto mb-1" />
                <p className="text-[11px] font-extrabold text-white leading-tight">
                  Soporte directo
                </p>
              </div>
            </div>

            {/* Precio + Botón Animado de Añadir al Carrito */}
            {(() => {
              const activeVar = quickViewProduct.variants?.find(
                (v) => v.id === quickViewVariantId
              );
              const modalBs = activeVar ? activeVar.priceBs : quickViewProduct.priceBs;
              const modalAvail =
                quickViewProduct.available && (!activeVar || Boolean(activeVar.available));

              return (
                <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-zinc-400 block">Precio final</span>
                    <span
                      key={modalBs}
                      className="inline-block text-xl font-extrabold text-white animate-fade-in"
                    >
                      {formatBs(modalBs)} <span className="text-xs text-[#00D4FF]">Bs</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={!modalAvail}
                    onClick={() => {
                      if (!modalAvail) return;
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
                        false
                      );
                      setModalJustAdded(true);
                      if (modalAddedTimerRef.current) clearTimeout(modalAddedTimerRef.current);
                      modalAddedTimerRef.current = setTimeout(() => {
                        setModalJustAdded(false);
                      }, 1800);
                    }}
                    className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap transition-all active:scale-95 ${
                      !modalAvail
                        ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                        : modalJustAdded
                        ? 'btn-added-state text-slate-950'
                        : 'btn-cyan-glow text-slate-950'
                    }`}
                  >
                    {!modalAvail ? (
                      <span>Agotado</span>
                    ) : modalJustAdded ? (
                      <span className="animate-fade-in">✓ Añadido</span>
                    ) : (
                      <span>+ Añadir</span>
                    )}
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* CARRITO DESLIZABLE + CHECKOUT INTELIGENTE CON VALIDACIÓN VISUAL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className={`fixed inset-0 bg-black/75 backdrop-blur-sm ${
              isClosingCart ? 'animate-fade-out' : 'animate-fade-in'
            }`}
            onClick={closeCartDrawer}
            aria-hidden="true"
          />

          <aside
            className={`relative z-10 w-full max-w-md bg-[#0E1015] border-l border-white/[0.1] h-full flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.95)] ${
              isClosingCart ? 'animate-drawer-out' : 'animate-drawer-in'
            }`}
          >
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
                onClick={closeCartDrawer}
                aria-label="Cerrar carrito"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-zinc-300 transition-transform active:scale-90"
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
                  onClick={closeCartDrawer}
                  className="mt-4 btn-cyan-glow px-5 py-2.5 rounded-xl text-xs font-extrabold text-slate-950"
                >
                  Ver Ofertas y Combos
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                  <div className="space-y-2">
                    {detailedCart.map((item) => (
                      <div
                        key={item.cartKey}
                        className="rounded-2xl bg-[#121212] border border-white/[0.08] p-3 flex items-center gap-3"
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
                              className="text-zinc-500 hover:text-rose-400 transition-colors active:scale-90"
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
                                className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:bg-white/10 active:scale-90 transition-transform"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-extrabold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(item.cartKey, 1)}
                                className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:bg-white/10 active:scale-90 transition-transform"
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

                  {/* Checkout Inteligente: Nombre del Cliente + Tarjetas Visuales de Pago */}
                  <div className="rounded-2xl bg-[#121212] border border-white/[0.08] p-3.5 space-y-3.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#00D4FF]">
                      Completa tu pedido
                    </p>

                    {formError && (
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="checkout-client-name"
                        className="block text-[11px] font-bold text-zinc-300 mb-1.5"
                      >
                        Nombre del cliente
                      </label>
                      <div className="relative">
                        <input
                          id="checkout-client-name"
                          type="text"
                          autoComplete="name"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="Escribe tu nombre aquí..."
                          className={`w-full bg-[#0A0A0A] border rounded-xl pl-3.5 pr-9 py-2.5 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            isNameValid
                              ? 'border-emerald-400/50 focus:border-[#00D4FF]'
                              : 'border-white/[0.1] focus:border-[#00D4FF]'
                          }`}
                        />
                        {isNameValid && (
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center animate-check-pop">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-zinc-300 mb-1.5">
                        Método de pago
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'Pago Móvil', subtitle: 'Transferencia rápida', icon: Smartphone },
                          { id: 'Binance Pay', subtitle: ' Envío directo', icon: Wallet },
                        ].map((option) => {
                          const Icon = option.icon;
                          const active = paymentMethod === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setPaymentMethod(option.id)}
                              className={`p-2.5 rounded-xl text-left border transition-all active:scale-95 relative ${
                                active
                                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.2)]'
                                  : 'bg-[#0A0A0A] border-white/[0.08] hover:border-white/20'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <Icon
                                  className={`w-4 h-4 ${
                                    active ? 'text-[#00D4FF]' : 'text-zinc-400'
                                  }`}
                                />
                                {active && (
                                  <span className="w-4 h-4 rounded-full bg-[#00D4FF] text-slate-950 flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 stroke-[3.2]" />
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-xs font-extrabold ${
                                  active ? 'text-white' : 'text-zinc-300'
                                }`}
                              >
                                {option.id}
                              </p>
                              <p className="text-[10px] text-zinc-500 leading-tight mt-0.5">
                                {option.subtitle.trim()}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pie Fijo con Validación en Tiempo Real */}
                <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#121212] border-t border-white/[0.08] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-zinc-300">Total a pagar</span>
                    <span className="text-xl font-extrabold text-white">
                      {formatBs(totalBs)} <span className="text-sm text-[#00D4FF]">Bs</span>
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isCheckoutReady}
                    className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap transition-all ${
                      isCheckoutReady
                        ? 'btn-whatsapp-ready text-slate-950'
                        : 'bg-zinc-800/85 text-zinc-500 border border-white/[0.06] cursor-not-allowed'
                    }`}
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>Enviar pedido por WhatsApp</span>
                  </button>

                  {!isCheckoutReady && (
                    <p className="text-[11px] text-zinc-400 text-center font-medium animate-fade-in">
                      {!isNameValid
                        ? 'Completa tu nombre para enviar el pedido'
                        : 'Selecciona un método de pago para continuar'}
                    </p>
                  )}
                </div>
              </form>
            )}
          </aside>
        </div>
      )}

      {/* MODAL DE ORDEN GENERADA (#NS-XXXXXX) */}
      {isSuccessModalOpen && completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setIsSuccessModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-sm rounded-3xl bg-[#121212] border border-[#00D4FF]/35 p-6 text-center shadow-[0_25px_80px_rgba(0,0,0,0.95)] animate-modal-pop">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSuccessModalOpen(false);
              }}
              aria-label="Cerrar"
              className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/[0.1] flex items-center justify-center text-white cursor-pointer transition-all active:scale-90"
            >
              <X className="w-4 h-4 pointer-events-none" />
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
              Total: <strong className="text-white">{formatBs(completedOrder.totalBs)} Bs</strong> •{' '}
              {completedOrder.paymentMethod}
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
