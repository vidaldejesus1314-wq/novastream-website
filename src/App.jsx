import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  LayoutGrid,
  Plus,
  Minus,
  Trash2,
  X,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Zap,
  Wallet,
  Headphones,
  Send,
  TrendingUp,
  Award,
  Users,
  Check,
  Copy,
  ExternalLink,
  PackageCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { NovaStreamLogo, ServiceArtwork } from './components/ServiceArtwork';

/* ============================================================================
 * 1. CONFIGURACIÓN DEL SISTEMA (CONFIG - EDITABLE)
 * ============================================================================
 * Edita estas variables para actualizar tu número de WhatsApp, la tasa de
 * referencia Bs/USDT, el enlace de tu canal de revendedores en Telegram o
 * conectar una hoja de cálculo de Google Sheets para gestionar precios/stock.
 */
export const CONFIG = {
  WHATSAPP_NUMBER: '584149647868',
  EXCHANGE_RATE: 1180, // Tasa ref: 1.180 Bs/USDT
  TELEGRAM_RESELLERS: 'https://t.me/TU_CANAL', // Reemplaza con el enlace real de tu canal de Telegram
  GOOGLE_SHEET_CSV_URL: '', // Opcional: pega aquí el enlace CSV publicado de Google Sheets
};

/* ============================================================================
 * GUÍA RÁPIDA: GESTIÓN DE PRECIOS Y STOCK CON GOOGLE SHEETS (SIN PROGRAMAR)
 * ============================================================================
 * Tu hoja de Google Sheets debe tener exactamente estas 5 columnas en la fila 1:
 *
 *   id | nombre | categoria | precio_usdt | disponible
 *
 * Ejemplo de filas (puedes importar directamente el archivo "google-sheets-plantilla.csv"):
 *   TASA            | Tasa Referencial Bs/USDT             | CONFIG    | 1180 | SI
 *   combo-cine-vip  | Cine VIP (Netflix + Disney + Prime)  | combos    | 9.36 | SI
 *   netflix-premium | Netflix Premium (Perfil privado 4K)  | streaming | 4.11 | SI
 *   canva-1m        | Canva Pro a tu correo - 1 Mes        | diseno    | 1.10 | SI
 *   canva-1y        | Canva Pro a tu correo - 1 Año        | diseno    | 3.52 | NO
 *
 * - Si agregas la fila especial con id "TASA", el valor en `precio_usdt` actualizará
 *   automáticamente `EXCHANGE_RATE` en toda la tienda.
 * - En `disponible` escribe "SI" para mostrar el servicio/plan activo o "NO" para
 *   desactivar su stock ("Agotado") desde tu celular.
 *
 * CÓMO PUBLICAR EL CSV EN 3 PASOS PARA EDITAR DESDE TU CELULAR:
 *   Paso 1: Crea o sube la hoja en Google Sheets con las columnas:
 *           id, nombre, categoria, precio_usdt, disponible
 *   Paso 2: En Google Sheets (PC o navegador móvil en modo escritorio), ve a:
 *           Archivo -> Compartir -> Publicar en la web.
 *   Paso 3: Selecciona tu pestaña, cambia "Página web" por "Valores separados por comas (.csv)",
 *           pulsa "Publicar", copia el enlace generado y pégalo arriba en `GOOGLE_SHEET_CSV_URL`.
 *           ¡Listo! Desde la app Google Sheets en tu celular podrás cambiar precios o stock en vivo.
 * ============================================================================
 */

/* ============================================================================
 * CATEGORÍAS Y PESTAÑAS DE FILTRADO RÁPIDO
 * ============================================================================ */
const CATEGORIES = [
  { id: 'combos', label: 'Combos Ahorro', badge: 'Populares', icon: Flame },
  { id: 'streaming', label: 'Streaming', icon: Film },
  { id: 'tv', label: 'TV en Vivo', icon: Tv },
  { id: 'musica', label: 'Música', icon: Music },
  { id: 'diseno', label: 'Diseño', icon: Palette },
  { id: 'ia', label: 'Inteligencia Artificial', icon: Cpu },
  { id: 'todos', label: 'Todo el Catálogo', icon: LayoutGrid },
];

/* ============================================================================
 * BASE DE DATOS LOCAL DE PRODUCTOS Y COMBOS (RESPALDO OFICIAL EN USDT)
 * Fórmula automática: Math.round((precio_usdt * EXCHANGE_RATE) / 50) * 50
 * Con EXCHANGE_RATE = 1180 reproduce exactamente todos los precios oficiales en Bs.
 * ============================================================================ */
const DEFAULT_CATALOG = [
  // 1. COMBOS AHORRO
  {
    id: 'combo-cine-vip',
    name: 'Cine VIP',
    subtitle: 'Netflix Premium + Disney+ Premium + Prime Video',
    includes: ['Netflix Premium 4K', 'Disney+ Premium (ESPN)', 'Prime Video'],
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
    id: 'combo-duo-imparable',
    name: 'Dúo Imparable',
    subtitle: 'Netflix Premium + Disney+ Premium',
    includes: ['Netflix Premium 4K', 'Disney+ Premium (ESPN)'],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['netflix', 'disney'],
    priceUsdt: 7.84, // 9.250 Bs
    available: true,
    whatsappTitle: 'Combo Dúo Imparable (Netflix Premium + Disney+ Premium)',
  },
  {
    id: 'combo-iptv-cine',
    name: 'IPTV + Cine',
    subtitle: 'Flujo TV + Netflix Premium',
    includes: ['Flujo TV (+1.000 canales)', 'Netflix Premium 4K'],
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
    id: 'combo-total',
    name: 'Combo Total',
    subtitle: 'Flujo TV + Netflix Premium + Disney+ Estándar',
    includes: ['Flujo TV', 'Netflix Premium 4K', 'Disney+ Estándar'],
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
    subtitle: 'Disney+ Estándar + Max + Paramount+',
    includes: ['Disney+ Estándar', 'Max (HBO)', 'Paramount+'],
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
    subtitle: 'CapCut Pro 1M + Canva Pro 1M + Gemini Pro 18M',
    includes: ['CapCut Pro 1M', 'Canva Pro 1M', 'Gemini Pro 18M'],
    durationTag: 'Pack Pro',
    category: 'combos',
    badge: 'Creadores',
    badgeTone: 'violet',
    icons: ['capcut', 'canva', 'gemini'],
    priceUsdt: 9.49, // 11.200 Bs
    available: true,
    whatsappTitle: 'Combo Creador Máster (CapCut Pro 1M + Canva Pro 1M + Gemini Pro 18M)',
  },
  {
    id: 'combo-sonido-pro',
    name: 'Sonido Pro',
    subtitle: 'Spotify 3 Meses + YouTube Premium 1 Mes',
    includes: ['Spotify Premium 3M', 'YouTube Premium 1M'],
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
    subtitle: 'DramaBox + ViX Premium',
    includes: ['DramaBox', 'ViX Premium'],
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
    subtitle: 'Crunchyroll Mega Fan + Prime Video',
    includes: ['Crunchyroll Mega Fan', 'Prime Video'],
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
    subtitle: 'YouTube Premium 1M + Canva Pro 1M',
    includes: ['YouTube Premium 1M', 'Canva Pro 1M'],
    durationTag: '30 Días',
    category: 'combos',
    icons: ['youtube', 'canva'],
    priceUsdt: 2.58, // 3.050 Bs
    available: true,
    whatsappTitle: 'Combo Dúo Estudiantil (YouTube Premium 1M + Canva Pro 1M)',
  },

  // 2. STREAMING (30 DÍAS)
  {
    id: 'netflix-premium',
    name: 'Netflix Premium',
    subtitle: 'Perfil privado 4K • Sin caídas',
    durationTag: '30 Días',
    category: 'streaming',
    badge: 'Top #1',
    badgeTone: 'cyan',
    icons: ['netflix'],
    priceUsdt: 4.11, // 4.850 Bs
    available: true,
    whatsappTitle: 'Netflix Premium 4K (30 días)',
  },
  {
    id: 'disney-premium',
    name: 'Disney+ Premium',
    subtitle: 'Con ESPN en vivo • Perfil privado',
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
    subtitle: 'Series, películas y originales • Perfil privado',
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
    subtitle: 'Series exclusivas y estrenos • Perfil privado',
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
    subtitle: 'Acceso ilimitado a dramas y miniseries HD',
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
    subtitle: 'Cine taquillero, HBO y Warner • Perfil privado',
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
    subtitle: 'Anime sin anuncios • Simulcast HD y modo offline',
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
    subtitle: 'Apple Originals en 4K HDR • Perfil privado',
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
    subtitle: 'K-Dramas y cine asiático con subtítulos en español',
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
    subtitle: 'Series y películas Amazon Originals en 4K',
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
    subtitle: 'Cine, series exclusivas y entretenimiento HD',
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
    subtitle: 'Novelas, cine en español y deportes en vivo',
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
    subtitle: 'Entretenimiento digital variado y estable',
    durationTag: '30 Días',
    category: 'streaming',
    icons: ['stella'],
    priceUsdt: 1.02, // 1.200 Bs
    available: true,
    whatsappTitle: 'Stella TV (30 días)',
  },

  // 3. TV EN VIVO
  {
    id: 'flujo-tv',
    name: 'Flujo TV',
    subtitle: '30 días • +1.000 canales y deportes en vivo',
    durationTag: '30 Días',
    category: 'tv',
    badge: 'Deportes HD',
    badgeTone: 'emerald',
    icons: ['flujo'],
    priceUsdt: 2.5, // 2.950 Bs
    available: true,
    whatsappTitle: 'Flujo TV (30 días)',
  },
  {
    id: 'tele-latino',
    name: 'Tele Latino',
    subtitle: '30 días • TV en vivo, series y películas',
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
    subtitle: '30 días • Señal estable HD para Smart TV y móvil',
    durationTag: '30 Días',
    category: 'tv',
    icons: ['oleada'],
    priceUsdt: 2.5, // 2.950 Bs
    available: true,
    whatsappTitle: 'Oleada TV (30 días)',
  },

  // 4. MÚSICA
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    subtitle: 'Videos sin anuncios + YouTube Music en segundo plano',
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
    subtitle: 'Música sin anuncios, descargas offline y máxima calidad',
    durationTag: 'Multi-Plan',
    category: 'musica',
    badge: 'Ahorra en 3M',
    badgeTone: 'emerald',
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
    subtitle: 'Audio Lossless y Audio Espacial con Dolby Atmos',
    durationTag: '1 Mes',
    category: 'musica',
    icons: ['applemusic'],
    priceUsdt: 4.83, // 5.700 Bs
    available: true,
    whatsappTitle: 'Apple Music (1 Mes)',
  },

  // 5. DISEÑO Y EDICIÓN
  {
    id: 'canva-pro',
    name: 'Canva Pro a tu correo',
    subtitle: 'Activación directa en tu cuenta personal • Kit Pro e IA',
    durationTag: 'Multi-Plan',
    category: 'diseno',
    badge: 'Más Vendido',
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
        shortLabel: 'Lifetime',
        priceUsdt: 20.0, // 23.600 Bs
        available: true,
        whatsappTitle: 'Canva Pro Lifetime (a tu correo)',
      },
    ],
  },
  {
    id: 'capcut-pro',
    name: 'CapCut Pro',
    subtitle: 'Edición profesional 4K sin marca de agua + efectos IA',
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
    name: 'Adobe Creative Cloud Completo',
    subtitle: 'Photoshop, Illustrator, Premiere, After Effects +20 apps',
    durationTag: '1 Mes',
    category: 'diseno',
    badge: 'Suite Completa',
    badgeTone: 'violet',
    icons: ['adobecc'],
    priceUsdt: 18.01, // 21.250 Bs
    available: true,
    whatsappTitle: 'Adobe Creative Cloud Completo (1 Mes)',
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    subtitle: 'Diseño rápido para redes sociales con Adobe Firefly IA',
    durationTag: '3 Meses',
    category: 'diseno',
    icons: ['adobeexpress'],
    priceUsdt: 5.0, // 5.900 Bs
    available: true,
    whatsappTitle: 'Adobe Express (3 Meses)',
  },

  // 6. INTELIGENCIA ARTIFICIAL
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    subtitle: 'Modelos avanzados OpenAI, análisis de archivos e imágenes',
    durationTag: '1 Mes',
    category: 'ia',
    badge: 'Popular IA',
    badgeTone: 'cyan',
    icons: ['chatgpt'],
    priceUsdt: 6.53, // 7.700 Bs
    available: true,
    whatsappTitle: 'ChatGPT Plus (1 Mes)',
  },
  {
    id: 'claude-pro',
    name: 'Claude Pro',
    subtitle: 'Máxima capacidad en redacción, programación y documentos',
    durationTag: '1 Mes',
    category: 'ia',
    icons: ['claude'],
    priceUsdt: 20.0, // 23.600 Bs
    available: true,
    whatsappTitle: 'Claude Pro (1 Mes)',
  },
  {
    id: 'gemini-pro-18m',
    name: 'Gemini Pro',
    subtitle: 'IA avanzada de Google • Plan extendido de 18 meses',
    durationTag: '18 Meses',
    category: 'ia',
    badge: 'Oferta 18M',
    badgeTone: 'cyan',
    icons: ['gemini'],
    priceUsdt: 6.53, // 7.700 Bs
    available: true,
    whatsappTitle: 'Gemini Pro (18 Meses)',
  },
  {
    id: 'gemini-plus',
    name: 'Gemini Plus',
    subtitle: 'Acceso avanzado multimodal • Elige tu duración ideal',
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

const FAQ_ITEMS = [
  {
    q: '¿Cuánto tarda la entrega y activación de mi pedido?',
    a: 'La activación es inmediata. Una vez que confirmas tu pedido por WhatsApp y envías el comprobante de Pago Móvil o Binance Pay, nuestro equipo entrega tus accesos o activa la suscripción en tu correo en cuestión de minutos.',
  },
  {
    q: '¿Qué métodos de pago aceptan y a qué tasa calculan los precios?',
    a: 'Aceptamos Pago Móvil en Bolívares (calculado automáticamente a la tasa referencial del día mostrada en pantalla) y Binance Pay (USDT) sin comisiones extra. Todos los precios en Bolívares ya están redondeados y listos para transferir.',
  },
  {
    q: '¿Cómo funciona la Garantía de 30 Días de NOVASTREAM?',
    a: 'Todas nuestras suscripciones cuentan con garantía total y soporte técnico directo por WhatsApp. Los planes mensuales tienen 30 días completos de cobertura garantizada (y los planes extendidos mantienen respaldo según su vigencia), asegurando reposición o solución inmediata sin costo adicional.',
  },
  {
    q: '¿Puedo usar los servicios de Streaming y TV en Vivo en mi Smart TV?',
    a: '¡Sí! Nuestros perfiles privados 4K y servicios de TV en Vivo (Flujo TV, Tele Latino, Oleada TV) son compatibles con Smart TV, Fire TV Stick, Chromecast, celulares Android/iOS, tablets, computadoras y consolas, respetando el uso simultáneo indicado en cada perfil.',
  },
  {
    q: '¿Cómo funcionan las suscripciones "a tu correo" como Canva Pro?',
    a: 'Se activan directamente sobre tu propia cuenta personal con tu correo electrónico, sin necesidad de entregarnos tu contraseña. Conservas el 100% de privacidad en tus diseños, proyectos y archivos.',
  },
];

/* ============================================================================
 * UTILIDADES DE CÁLCULO, FORMATEO Y PARSEO DE CSV (GOOGLE SHEETS)
 * ============================================================================ */

/**
 * Convierte el precio base en USDT a Bolívares multiplicando por `exchangeRate`
 * y redondeando al múltiplo de 50 Bs más cercano.
 */
function calculateBsPrice(priceUsdt, exchangeRate) {
  const raw = Number(priceUsdt || 0) * Number(exchangeRate || CONFIG.EXCHANGE_RATE);
  return Math.round(raw / 50) * 50;
}

/**
 * Formatea montos en Bolívares con separador de miles "." (ej: 11.050)
 * de forma determinista sin depender del idioma del navegador móvil.
 */
function formatBs(value) {
  const rounded = Math.round(Number(value || 0));
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Formatea montos en USDT con 2 decimales y coma decimal (ej: 5,21)
 */
function formatUsdt(value) {
  const num = Number(value || 0);
  return num.toFixed(2).replace('.', ',');
}

/**
 * Genera un ID de orden único aleatorio con formato #NS-XXXXXX
 */
function generateOrderId() {
  const randomSix = Math.floor(100000 + Math.random() * 900000);
  return `#NS-${randomSix}`;
}

/**
 * Parsea una línea CSV respetando comillas dobles y separadores (, o ;)
 */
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

/**
 * Normaliza valores booleanos de la columna `disponible`
 */
function parseAvailableFlag(raw) {
  if (raw === undefined || raw === null || raw === '') return true;
  const normalized = String(raw)
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return !['NO', 'FALSE', '0', 'AGOTADO', 'INACTIVO', 'OFF'].includes(normalized);
}

/**
 * Normaliza categorías escritas en Google Sheets a los IDs internos
 */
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
 * Aplica los datos de un CSV publicado de Google Sheets sobre el catálogo base
 */
function applyGoogleSheetCsv(csvText, baseCatalog, baseRate) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return { catalog: baseCatalog, rate: baseRate };
  }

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
  const idxPrecio = headers.indexOf('precio_usdt');
  const idxDisponible = headers.indexOf('disponible');

  if (idxId === -1 || idxPrecio === -1) {
    return { catalog: baseCatalog, rate: baseRate };
  }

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
      if (!Number.isNaN(parsedPrice) && parsedPrice > 0) {
        updatedRate = parsedPrice;
      }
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

      const anyVariantAvailable = updatedVariants.some((v) => v.available);
      return {
        ...product,
        name: parentOverride && parentOverride.nombre ? parentOverride.nombre : product.name,
        available: parentOverride ? parentOverride.available && anyVariantAvailable : anyVariantAvailable,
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

  // Soporte para nuevos productos añadidos directamente desde Google Sheets
  rowMap.forEach((row, rowId) => {
    if (!knownIds.has(rowId) && row.nombre && row.priceUsdt !== null) {
      mergedCatalog.push({
        id: rowId,
        name: row.nombre,
        subtitle: 'Suscripción digital garantizada • Activación inmediata',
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

/* ============================================================================
 * ICONO SVG OFICIAL DE WHATSAPP
 * ============================================================================ */
function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.489 1.337 5.01L2 22l5.121-1.343a9.97 9.97 0 0 0 4.91 1.295h.004c5.522 0 10.007-4.485 10.007-10.007 0-2.674-1.041-5.188-2.932-7.079A9.945 9.945 0 0 0 12.031 2Zm5.823 14.324c-.246.693-1.433 1.326-1.985 1.41-.51.077-1.155.11-1.865-.116-.43-.137-.983-.32-1.692-.626-2.979-1.286-4.924-4.285-5.073-4.484-.148-.199-1.211-1.612-1.211-3.074 0-1.462.766-2.181 1.038-2.479.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.427-.07.668.51.247.595.841 2.057.915 2.206.074.149.124.322.025.52-.099.199-.149.323-.297.496-.148.174-.312.388-.445.521-.149.148-.303.309-.13.606.173.298.769 1.268 1.651 2.055 1.135 1.011 2.091 1.325 2.388 1.473.297.149.47.124.644-.074.173-.199.742-.868.94-1.165.198-.298.396-.248.668-.149.272.099 1.732.817 2.029.966.297.149.495.223.569.347.074.124.074.719-.172 1.412Z" />
    </svg>
  );
}

/* ============================================================================
 * TARJETA DE PRODUCTO INDIVIDUAL / COMBO CON SELECTOR MULTI-DURACIÓN
 * ============================================================================ */
function ProductCard({ product, exchangeRate, onAddToCart }) {
  const hasVariants = Boolean(product.variants && product.variants.length > 0);

  const firstAvailableVariantId = useMemo(() => {
    if (!hasVariants) return null;
    const found = product.variants.find((v) => v.available);
    return found ? found.id : product.variants[0].id;
  }, [hasVariants, product.variants]);

  const [selectedVariantId, setSelectedVariantId] = useState(firstAvailableVariantId);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (hasVariants) {
      const current = product.variants.find((v) => v.id === selectedVariantId);
      if (!current || (!current.available && product.variants.some((v) => v.available))) {
        setSelectedVariantId(firstAvailableVariantId);
      }
    }
  }, [hasVariants, product.variants, selectedVariantId, firstAvailableVariantId]);

  const activeVariant = useMemo(() => {
    if (!hasVariants) return null;
    return product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  }, [hasVariants, product.variants, selectedVariantId]);

  const currentUsdt = hasVariants ? activeVariant.priceUsdt : product.priceUsdt;
  const currentBs = calculateBsPrice(currentUsdt, exchangeRate);
  const isAvailable = product.available && (!hasVariants || activeVariant?.available);

  const badgeColors = {
    cyan: 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/40 shadow-[0_0_14px_rgba(0,212,255,0.2)]',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40 shadow-[0_0_14px_rgba(16,185,129,0.2)]',
    violet: 'bg-violet-500/15 text-violet-300 border-violet-400/40 shadow-[0_0_14px_rgba(139,92,246,0.2)]',
  };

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
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
      {/* Top subtle ambient sheen */}
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      <div>
        {/* Top Row: Badge + Duration Tag */}
        <div className="flex items-center justify-between gap-2 min-h-[26px] mb-2">
          {product.badge ? (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide border ${
                badgeColors[product.badgeTone] || badgeColors.cyan
              }`}
            >
              <Sparkles className="w-3 h-3" />
              {product.badge}
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium text-zinc-400 bg-white/[0.04] border border-white/[0.06]">
              Garantía 30d
            </span>
          )}

          <span className="text-[11px] font-semibold text-zinc-400 bg-white/[0.04] border border-white/[0.07] px-2.5 py-0.5 rounded-full">
            {hasVariants ? activeVariant?.label : product.durationTag}
          </span>
        </div>

        {/* 3D Glass Squircle App Icon / Combo Cluster */}
        <div className="my-2">
          <ServiceArtwork icons={product.icons} />
        </div>

        {/* Product Title & Description */}
        <div className="mt-2">
          <h3 className="text-base sm:text-[17px] font-bold text-white tracking-tight leading-snug group-hover:text-[#00D4FF] transition-colors">
            {product.name}
          </h3>
          <p className="text-xs sm:text-[13px] text-zinc-400 mt-1 leading-relaxed">
            {product.subtitle}
          </p>

          {/* Combo service chips */}
          {product.includes && product.includes.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {product.includes.map((service) => (
                <span
                  key={service}
                  className="text-[11px] font-medium text-zinc-300 bg-white/[0.04] border border-white/[0.07] px-2 py-0.5 rounded-md"
                >
                  {service}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Multi-duration interactive plan selector */}
        {hasVariants && (
          <div className="mt-3.5 pt-3 border-t border-white/[0.07]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-400">
                Duración del plan
              </span>
              {product.variants.length > 3 && (
                <span className="text-[11px] text-[#00D4FF] font-medium">
                  {product.variants.length} opciones
                </span>
              )}
            </div>

            {product.variants.length <= 3 ? (
              <div className="grid grid-cols-2 gap-1.5">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={!variant.available}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                        isSelected
                          ? 'bg-[#00D4FF]/15 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.2)]'
                          : variant.available
                          ? 'bg-white/[0.03] border-white/[0.08] text-zinc-300 hover:border-white/20 hover:text-white'
                          : 'bg-white/[0.01] border-white/[0.04] text-zinc-600 line-through cursor-not-allowed'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {/* Compact touch-friendly pill grid + accessible native select sync */}
                <div className="grid grid-cols-3 gap-1.5">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={!variant.available}
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-all border truncate ${
                          isSelected
                            ? 'bg-[#00D4FF]/15 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.22)]'
                            : variant.available
                            ? 'bg-white/[0.03] border-white/[0.08] text-zinc-300 hover:border-white/20 hover:text-white'
                            : 'bg-white/[0.01] border-white/[0.04] text-zinc-600 line-through cursor-not-allowed'
                        }`}
                        title={`${variant.label} — ${formatBs(calculateBsPrice(variant.priceUsdt, exchangeRate))} Bs`}
                      >
                        {variant.shortLabel || variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Price & Add to Cart CTA */}
      <div className="mt-4 pt-3.5 border-t border-white/[0.07]">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-xl sm:text-[22px] font-extrabold text-white tracking-tight">
              {formatBs(currentBs)} <span className="text-sm font-bold text-[#00D4FF]">Bs</span>
            </span>
            <span className="text-xs font-medium text-zinc-400">
              / ${formatUsdt(currentBs / exchangeRate)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!isAvailable}
          className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
            !isAvailable
              ? 'bg-zinc-800/80 text-zinc-500 border border-white/[0.05] cursor-not-allowed'
              : justAdded
              ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.45)]'
              : 'bg-gradient-to-r from-[#00D4FF] to-[#0099FF] hover:from-[#26DCFF] hover:to-[#1AA3FF] text-slate-950 shadow-[0_8px_22px_-6px_rgba(0,212,255,0.5)]'
          }`}
        >
          {!isAvailable ? (
            <span>Temporalmente Agotado</span>
          ) : justAdded ? (
            <>
              <Check className="w-4 h-4 stroke-[2.8]" />
              <span>¡Añadido al Carrito!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 stroke-[2.3]" />
              <span>Añadir al Carrito</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/* ============================================================================
 * APLICACIÓN PRINCIPAL NOVASTREAM E-COMMERCE SPA
 * ============================================================================ */
export default function App() {
  const [catalog, setCatalog] = useState(DEFAULT_CATALOG);
  const [exchangeRate, setExchangeRate] = useState(CONFIG.EXCHANGE_RATE);
  const [activeCategory, setActiveCategory] = useState('combos'); // Combos Ahorro destacada por defecto
  const [searchQuery, setSearchQuery] = useState('');

  // Carrito persistido en localStorage (guardando claves y cantidades, calculando precios en vivo)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('novastream_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estado del Drawer del Carrito y Vista de Checkout
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartStep, setCartStep] = useState('cart'); // 'cart' | 'checkout'

  // Formulario de Checkout
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pago Móvil');
  const [formError, setFormError] = useState('');

  // Orden Confirmada / Modal de Éxito y Tracking
  const [completedOrder, setCompletedOrder] = useState(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  // Acordeón FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const catalogSectionRef = useRef(null);
  const searchInputRef = useRef(null);

  // Sincronizar carrito con localStorage
  useEffect(() => {
    try {
      localStorage.setItem('novastream_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignorar si el almacenamiento privado bloquea localStorage
    }
  }, [cart]);

  // Carga opcional desde Google Sheets CSV con respaldo silencioso automático
  useEffect(() => {
    const csvUrl = (CONFIG.GOOGLE_SHEET_CSV_URL || '').trim();
    if (!csvUrl) return undefined;

    const controller = new AbortController();
    fetch(csvUrl, { signal: controller.signal, cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Error al leer CSV');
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
      .catch(() => {
        // Respaldo silencioso: mantiene DEFAULT_CATALOG y CONFIG.EXCHANGE_RATE sin mostrar errores
      });

    return () => controller.abort();
  }, []);

  // Bloquear scroll del body cuando el Drawer o Modal están abiertos en móvil
  useEffect(() => {
    if (isCartOpen || isSuccessModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isSuccessModalOpen]);

  // Resolver precios actualizados de cada ítem en el carrito según `catalog` y `exchangeRate`
  const detailedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = catalog.find((p) => p.id === item.productId);
        if (!product) return null;

        let unitUsdt = product.priceUsdt;
        let planLabel = item.planLabel;
        let whatsappTitle = product.whatsappTitle || product.name;

        if (item.variantId && product.variants) {
          const variant = product.variants.find((v) => v.id === item.variantId);
          if (!variant) return null;
          unitUsdt = variant.priceUsdt;
          planLabel = variant.label;
          whatsappTitle = variant.whatsappTitle || `${product.name} (${variant.label})`;
        }

        const unitPriceBs = calculateBsPrice(unitUsdt, exchangeRate);
        const lineTotalBs = unitPriceBs * item.quantity;

        return {
          ...item,
          name: product.name,
          planLabel,
          whatsappTitle,
          icons: product.icons || ['default'],
          unitUsdt,
          unitPriceBs,
          lineTotalBs,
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

  // Filtrado instantáneo global por búsqueda o por pestaña activa
  const normalizedQuery = searchQuery
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const filteredProducts = useMemo(() => {
    return catalog.filter((product) => {
      // Si el usuario escribe en el buscador global, busca en TODO el catálogo
      if (normalizedQuery) {
        const haystack = [
          product.name,
          product.subtitle,
          product.badge || '',
          ...(product.includes || []),
          ...(product.variants ? product.variants.map((v) => v.label) : []),
        ]
          .join(' ')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');

        return haystack.includes(normalizedQuery);
      }

      if (activeCategory === 'todos') return true;
      return product.category === activeCategory;
    });
  }, [catalog, activeCategory, normalizedQuery]);

  // Acciones del Carrito
  const handleAddToCart = (newItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartKey === newItem.cartKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setCartStep('cart');
    setIsCartOpen(true);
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

  const scrollToCatalog = (categoryToSelect) => {
    if (categoryToSelect) {
      setActiveCategory(categoryToSelect);
      setSearchQuery('');
    }
    if (catalogSectionRef.current) {
      catalogSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Procesar Checkout, generar ID único #NS-XXXXXX y redirigir a WhatsApp API
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();

    if (!cleanName || cleanName.length < 2) {
      setFormError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Por favor ingresa un número de teléfono válido.');
      return;
    }
    if (detailedCart.length === 0) {
      setFormError('Tu carrito está vacío.');
      return;
    }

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

    const orderSnapshot = {
      orderId,
      customerName: cleanName,
      customerPhone: cleanPhone,
      paymentMethod,
      items: detailedCart,
      totalBs,
      totalUsdt,
      exchangeRate,
      whatsappMessage,
      whatsappUrl,
      createdAt: new Date().toLocaleTimeString('es-VE', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setCompletedOrder(orderSnapshot);
    setIsCartOpen(false);
    setCartStep('cart');
    setCart([]);
    setIsSuccessModalOpen(true);

    // Abrir WhatsApp directamente en el evento del usuario (compatible con iOS Safari y Android)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOrder = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white relative selection:bg-[#00D4FF]/30 selection:text-[#00D4FF]">
      {/* Iluminación Ambiental Superior de Lujo */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#00D4FF]/[0.08] blur-[130px]" />
        <div className="absolute top-64 -right-40 w-[440px] h-[440px] rounded-full bg-blue-600/[0.06] blur-[130px]" />
      </div>

      {/* ====================================================================
       * NAVBAR PEGAJOSA (STICKY GLASSMORPHIC HEADER)
       * ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Logo Oficial NOVASTREAM */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 focus:outline-none"
          >
            <NovaStreamLogo size="md" />
          </a>

          {/* Enlaces de Navegación Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-300">
            <button
              type="button"
              onClick={() => scrollToCatalog('combos')}
              className="hover:text-[#00D4FF] transition-colors flex items-center gap-1.5"
            >
              <span>Combos Ahorro</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/30">
                HOT
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('todos')}
              className="hover:text-[#00D4FF] transition-colors"
            >
              Catálogo
            </button>
            <a href="#revendedores" className="hover:text-[#00D4FF] transition-colors">
              Revendedores
            </a>
            <a href="#faq" className="hover:text-[#00D4FF] transition-colors">
              Preguntas Frecuentes
            </a>
          </nav>

          {/* Buscador Rápido + Tasa + Botón del Carrito */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Campo de búsqueda rápida en Navbar (Desktop / Tablet) */}
            <div className="hidden md:flex items-center relative w-56 xl:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim() && catalogSectionRef.current) {
                    const rect = catalogSectionRef.current.getBoundingClientRect();
                    if (rect.top > window.innerHeight * 0.75) {
                      catalogSectionRef.current.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                placeholder="Buscar servicio o combo..."
                className="w-full bg-[#121212] border border-white/[0.09] focus:border-[#00D4FF] rounded-full pl-9 pr-8 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-zinc-400 hover:text-white"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Botón lupa móvil que enfoca el buscador global */}
            <button
              type="button"
              onClick={() => {
                scrollToCatalog();
                setTimeout(() => searchInputRef.current?.focus(), 350);
              }}
              className="md:hidden w-10 h-10 rounded-full bg-[#121212] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-[#00D4FF] transition-colors"
              aria-label="Buscar en el catálogo"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Indicador de Orden Reciente (si ya hizo un pedido en la sesión) */}
            {completedOrder && (
              <button
                type="button"
                onClick={() => setIsSuccessModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-bold hover:bg-emerald-500/20 transition-colors"
                title="Ver estado de tu último pedido"
              >
                <PackageCheck className="w-3.5 h-3.5" />
                <span>{completedOrder.orderId}</span>
              </button>
            )}

            {/* Botón Carrito con Badge Cian */}
            <button
              type="button"
              onClick={() => {
                setCartStep('cart');
                setIsCartOpen(true);
              }}
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#121212] hover:bg-[#191b22] border border-white/[0.1] hover:border-[#00D4FF]/50 transition-all group"
              aria-label="Abrir carrito de compras"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-[#00D4FF] group-hover:scale-105 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold text-white">Carrito</span>
              <span
                className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-extrabold flex items-center justify-center transition-transform ${
                  totalItemsCount > 0
                    ? 'bg-[#00D4FF] text-slate-950 shadow-[0_0_12px_rgba(0,212,255,0.65)] scale-100'
                    : 'bg-white/10 text-zinc-300'
                }`}
              >
                {totalItemsCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
       * HERO / WELCOME SECTION ("Mejora tu Entretenimiento")
       * ==================================================================== */}
      <main id="inicio" className="relative z-10">
        <section className="pt-8 pb-10 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Columna Izquierda: Propuesta de Valor */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212] border border-[#00D4FF]/30 text-xs font-semibold text-[#00D4FF] mb-5 shadow-[0_0_24px_rgba(0,212,255,0.12)]">
                  <Zap className="w-3.5 h-3.5 fill-[#00D4FF]" />
                  <span>Activación Inmediata • 30 Días de Garantía Total</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                  Mejora tu{' '}
                  <span className="bg-gradient-to-r from-white via-[#9BEFFF] to-[#00D4FF] bg-clip-text text-transparent">
                    Entretenimiento
                  </span>
                </h1>

                <p className="mt-4 sm:mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Suscripciones digitales premium, TV en vivo, música, diseño profesional e
                  Inteligencia Artificial en un solo lugar. Entrega en minutos vía WhatsApp con
                  soporte y garantía real de 30 días.
                </p>

                {/* Botones Principales */}
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('todos')}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#0095FF] hover:from-[#2CE0FF] hover:to-[#1CA2FF] text-slate-950 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_10px_30px_-6px_rgba(0,212,255,0.55)] transition-all active:scale-[0.98]"
                  >
                    <span>Ver Catálogo</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToCatalog('combos')}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#121212] hover:bg-[#181a20] border border-white/[0.1] hover:border-[#00D4FF]/40 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Flame className="w-4 h-4 text-[#00D4FF]" />
                    <span>Explorar Combos Ahorro</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </button>
                </div>

                {/* Tasa y Métodos Rápidos */}
                <div className="mt-6 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Soporte en línea hoy
                  </span>
                  <span className="text-zinc-700">•</span>
                  <span>Pago Móvil &amp; Binance Pay</span>
                  <span className="text-zinc-700">•</span>
                  <span className="text-zinc-300 font-semibold">
                    Tasa ref: {formatBs(exchangeRate)} Bs/USDT
                  </span>
                </div>
              </div>

              {/* Columna Derecha: Tablet 3D Glass Hub (Fiel a las referencias visuales) */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                {/* Halo Cian Trasero */}
                <div className="absolute w-72 h-72 sm:w-96 sm:h-80 rounded-full bg-[#00D4FF]/20 blur-[80px] animate-pulse-glow pointer-events-none" />

                {/* Dispositivo Tablet Glass */}
                <div className="relative w-full max-w-md rounded-[28px] p-3 sm:p-4 bg-gradient-to-b from-[#232732] via-[#12141a] to-[#0c0d12] border border-white/20 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_40px_-10px_rgba(0,212,255,0.28)] animate-float-slow">
                  {/* Cámara / Bisel superior */}
                  <div className="w-12 h-1 rounded-full bg-white/15 mx-auto mb-3" />

                  <div className="rounded-[20px] bg-[#090b10] border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/[0.08] via-transparent to-violet-500/[0.08] pointer-events-none" />

                    <div className="relative flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        Ecosistema Digital
                      </span>
                      <span className="text-[11px] font-bold text-[#00D4FF] bg-[#00D4FF]/10 border border-[#00D4FF]/25 px-2.5 py-0.5 rounded-full">
                        4K • Pro • IA
                      </span>
                    </div>

                    {/* Grid 3x2 de Apps Interactivas */}
                    <div className="relative grid grid-cols-3 gap-3 sm:gap-4 place-items-center py-1">
                      {[
                        { key: 'netflix', label: 'Netflix 4K', cat: 'streaming' },
                        { key: 'disney', label: 'Disney+', cat: 'streaming' },
                        { key: 'spotify', label: 'Spotify', cat: 'musica' },
                        { key: 'flujo', label: 'Flujo TV', cat: 'tv' },
                        { key: 'canva', label: 'Canva Pro', cat: 'diseno' },
                        { key: 'gemini', label: 'IA Pro', cat: 'ia' },
                      ].map((tile) => (
                        <button
                          key={tile.key}
                          type="button"
                          onClick={() => scrollToCatalog(tile.cat)}
                          className="group/tile flex flex-col items-center gap-1.5 focus:outline-none"
                        >
                          <div className="transform transition-transform duration-300 group-hover/tile:scale-110">
                            <ServiceArtwork icons={[tile.key]} compact />
                          </div>
                          <span className="text-[11px] font-semibold text-zinc-300 group-hover/tile:text-[#00D4FF] transition-colors">
                            {tile.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Barra Inferior dentro de la Tablet */}
                    <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs">
                      <span className="text-zinc-400">+37 planes disponibles</span>
                      <button
                        type="button"
                        onClick={() => scrollToCatalog('combos')}
                        className="text-[#00D4FF] font-bold hover:underline flex items-center gap-1"
                      >
                        <span>Ahorra en Combos</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Barra de Garantías / Beneficios (4 Pilares Estilo Novatek Dark Glass) */}
            <div className="mt-10 sm:mt-14 glass-card rounded-2xl p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  icon: Zap,
                  title: 'Activación Inmediata',
                  desc: 'Entrega rápida directo en tu WhatsApp',
                },
                {
                  icon: ShieldCheck,
                  title: '30 Días de Garantía',
                  desc: 'Soporte técnico y respaldo asegurado',
                },
                {
                  icon: Wallet,
                  title: 'Pagos Rápidos',
                  desc: 'Pago Móvil en Bs y Binance Pay',
                },
                {
                  icon: Headphones,
                  title: 'Atención Personalizada',
                  desc: 'Asesoría antes y después de comprar',
                },
              ].map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.title} className="flex items-start sm:items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/25 flex items-center justify-center shrink-0 text-[#00D4FF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xs sm:text-sm font-bold text-white">{perk.title}</h2>
                      <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5 leading-snug">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================================================
         * SECCIÓN CATÁLOGO: BUSCADOR GLOBAL + PESTAÑAS DE FILTROS + TARJETAS
         * ================================================================== */}
        <section
          ref={catalogSectionRef}
          id="catalogo"
          className="py-8 sm:py-12 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Cabecera y Buscador Global */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#00D4FF]">
                  Catálogo Oficial NOVASTREAM
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  Elige tu Plan o Combo Ideal
                </h2>
              </div>

              {/* Buscador Global Instantáneo (Visible y optimizado en Móvil y Desktop - 16px en móvil evita auto-zoom en iOS) */}
              <div className="relative w-full md:w-80 lg:w-96">
                <Search className="w-4 h-4 text-[#00D4FF] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar Netflix, Canva, Flujo TV, IA..."
                  className="w-full bg-[#121212] border border-white/[0.1] focus:border-[#00D4FF] rounded-2xl pl-11 pr-10 py-3 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none shadow-inner transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300"
                    aria-label="Borrar búsqueda"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Pestañas de Categorías (Scroll Horizontal táctil en móvil) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = !normalizedQuery && activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchQuery('');
                    }}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                      isActive
                        ? 'bg-[#00D4FF]/15 border-[#00D4FF] text-white shadow-[0_0_20px_rgba(0,212,255,0.22)]'
                        : 'bg-[#121212] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#00D4FF]' : 'text-zinc-400'
                      }`}
                    />
                    <span>{cat.label}</span>
                    {cat.badge && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${
                          isActive
                            ? 'bg-[#00D4FF] text-slate-950'
                            : 'bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/30'
                        }`}
                      >
                        {cat.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Indicador de Contexto (Búsqueda Global vs Categoría Activa) */}
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-5">
              {normalizedQuery ? (
                <div className="flex items-center gap-2">
                  <span>
                    Resultados en todo el catálogo para{' '}
                    <strong className="text-white">&ldquo;{searchQuery}&rdquo;</strong> (
                    {filteredProducts.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[#00D4FF] font-semibold hover:underline"
                  >
                    Limpiar filtro
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-zinc-300 font-semibold">
                    {activeCategoryMeta.label}
                  </span>
                  <span>• {filteredProducts.length} opciones disponibles</span>
                </div>
              )}

              <span className="hidden sm:inline text-zinc-500">
                Precios calculados a {formatBs(exchangeRate)} Bs/USDT
              </span>
            </div>

            {/* Grilla Responsiva de Productos */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    exchangeRate={exchangeRate}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-10 text-center max-w-lg mx-auto my-6">
                <Search className="w-10 h-10 text-[#00D4FF] mx-auto mb-3 opacity-80" />
                <h3 className="text-lg font-bold text-white">
                  No encontramos coincidencias para &ldquo;{searchQuery}&rdquo;
                </h3>
                <p className="text-sm text-zinc-400 mt-1.5">
                  Prueba buscando otro servicio o explora nuestros Combos Ahorro.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('todos');
                  }}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-[#00D4FF] text-slate-950 font-bold text-sm"
                >
                  Ver Todo el Catálogo
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ==================================================================
         * SECCIÓN DE DISTRIBUIDORES / REVENDEDORES (CERO INVERSIÓN)
         * ================================================================== */}
        <section id="revendedores" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden border border-[#00D4FF]/25 bg-gradient-to-br from-[#121824] via-[#101217] to-[#0A0A0A] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9),0_0_50px_-15px_rgba(0,212,255,0.18)]">
              {/* Efecto de Luz Cian Decorativo */}
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#00D4FF]/15 blur-[90px] pointer-events-none" />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/35 text-[#00D4FF] text-xs font-extrabold uppercase tracking-wider mb-4">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Programa de Distribuidores • Cero Inversión</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    Genera Ingresos Extra Revendiendo{' '}
                    <span className="text-[#00D4FF]">NOVASTREAM</span>
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                    Emprende tu propio negocio digital desde el celular sin comprar lotes por
                    adelantado. Nosotros ponemos la plataforma, las activaciones inmediatas y la
                    garantía de 30 días; tú defines tu margen y cobras al instante.
                  </p>

                  {/* Los 3 Beneficios Clave */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6">
                    <div className="rounded-2xl bg-black/40 border border-white/[0.08] p-4">
                      <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 text-[#00D4FF] flex items-center justify-center mb-2.5">
                        <Wallet className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white">1. Cero Inversión</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Sin capital inicial. Pagas únicamente cada cuenta cuando tu cliente te
                        compra.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-black/40 border border-white/[0.08] p-4">
                      <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 text-[#00D4FF] flex items-center justify-center mb-2.5">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white">2. Precios Mayoristas</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Tarifas preferenciales exclusivas + flyers listos para publicar en tus
                        redes.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-black/40 border border-white/[0.08] p-4">
                      <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 text-[#00D4FF] flex items-center justify-center mb-2.5">
                        <Users className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white">3. Soporte Respaldado</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Despacho rápido y garantía total de 30 días cubierta por nuestro equipo.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tarjeta Lateral: Meta Semanal + CTA Canal de Telegram */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-[#0A0A0A]/85 border border-white/[0.1] p-6 sm:p-7 shadow-xl">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#00D4FF]">
                          Requisito de permanencia
                        </span>
                        <h3 className="text-lg font-extrabold text-white mt-0.5">
                          Meta Semanal Accesible
                        </h3>
                      </div>
                      <div className="w-11 h-11 rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF] shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 mt-4 leading-relaxed">
                      Mantén activo tu rango de distribuidor cumpliendo una{' '}
                      <strong className="text-white">meta semanal mínima y súper alcanzable</strong>{' '}
                      de ventas para conservar tus precios mayoristas VIP, prioridad en despacho y
                      bonos especiales por volumen.
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-zinc-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0" />
                        <span>Lista de precios de revendedor actualizada al día</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0" />
                        <span>Material publicitario HD sin marcas externas</span>
                      </li>
                    </ul>

                    <a
                      href={CONFIG.TELEGRAM_RESELLERS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#0095FF] hover:from-[#2AE0FF] hover:to-[#1AA2FF] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_10px_28px_-6px_rgba(0,212,255,0.55)] transition-all active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4 stroke-[2.4]" />
                      <span>Unirse al Canal de Telegram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
         * SECCIÓN PREGUNTAS FRECUENTES (ACORDEÓN INTERACTIVO)
         * ================================================================== */}
        <section id="faq" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00D4FF]">
                Centro de Ayuda y Garantía
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Preguntas Frecuentes
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Todo lo que necesitas saber sobre entregas, métodos de pago y nuestra garantía de
                30 días.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`glass-card rounded-2xl transition-colors ${
                      isOpen ? 'border-[#00D4FF]/40' : 'hover:border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm sm:text-base font-bold text-white leading-snug">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                          isOpen
                            ? 'bg-[#00D4FF]/15 border-[#00D4FF]/40 text-[#00D4FF] rotate-180'
                            : 'bg-white/[0.04] border-white/[0.08] text-zinc-400'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/[0.06]">
                        <p className="pt-3.5">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
       * FOOTER MINIMALISTA DE LUJO
       * ==================================================================== */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#070709] pt-10 pb-24 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
            <div className="text-center md:text-left">
              <NovaStreamLogo size="sm" />
              <p className="text-xs text-zinc-400 mt-2 max-w-sm">
                Plataforma líder en suscripciones digitales, streaming 4K, TV en vivo, herramientas
                de diseño e Inteligencia Artificial.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${String(CONFIG.WHATSAPP_NUMBER).replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#121212] hover:bg-[#1a1d24] border border-white/[0.1] text-xs font-bold text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>Soporte WhatsApp (+58 414-9647868)</span>
              </a>

              <a
                href={CONFIG.TELEGRAM_RESELLERS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#121212] hover:bg-[#1a1d24] border border-[#00D4FF]/30 text-xs font-bold text-[#00D4FF] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Canal de Revendedores</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} NOVASTREAM. Todos los derechos reservados.</p>
            <p>Tasa referencial activa: {formatBs(exchangeRate)} Bs/USDT • Garantía 30 días</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
       * BARRA FLOTANTE MÓVIL DE ACCESO RÁPIDO AL CARRITO
       * ==================================================================== */}
      {totalItemsCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden pb-[env(safe-area-inset-bottom)]">
          <button
            type="button"
            onClick={() => {
              setCartStep('cart');
              setIsCartOpen(true);
            }}
            className="w-full p-3.5 rounded-2xl bg-[#12141c]/95 backdrop-blur-xl border border-[#00D4FF]/50 shadow-[0_14px_35px_rgba(0,0,0,0.9),0_0_24px_rgba(0,212,255,0.28)] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00D4FF] text-slate-950 font-extrabold text-sm flex items-center justify-center">
                {totalItemsCount}
              </div>
              <div className="text-left">
                <p className="text-xs text-zinc-300 font-medium">Tu Carrito NOVASTREAM</p>
                <p className="text-sm font-extrabold text-white">
                  {formatBs(totalBs)} Bs{' '}
                  <span className="text-xs font-normal text-[#00D4FF]">
                    (${formatUsdt(totalUsdt)})
                  </span>
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#00D4FF] bg-[#00D4FF]/15 px-3 py-2 rounded-xl">
              <span>Ver Pedido</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      )}

      {/* ====================================================================
       * PANEL LATERAL DERECHO: CARRITO DE COMPRAS & FORMULARIO DE CHECKOUT
       * ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop oscuro con desenfoque */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <aside className="relative z-10 w-full max-w-md bg-[#0E0F13] border-l border-white/[0.1] h-full flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.95)]">
            {/* Cabecera del Drawer */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {cartStep === 'checkout' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCartStep('cart');
                      setFormError('');
                    }}
                    className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-zinc-300"
                    aria-label="Volver al carrito"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="w-8 h-8 rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                    <ShoppingCart className="w-4 h-4" />
                  </div>
                )}
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white leading-none">
                    {cartStep === 'checkout' ? 'Detalles de Pedido' : 'Tu Carrito'}
                  </h2>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    {totalItemsCount}{' '}
                    {totalItemsCount === 1 ? 'servicio seleccionado' : 'servicios seleccionados'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                aria-label="Cerrar panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cuerpo del Drawer */}
            {detailedCart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#121212] border border-white/[0.08] flex items-center justify-center text-zinc-500 mb-4">
                  <ShoppingCart className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-white">Tu carrito está vacío</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 max-w-xs leading-relaxed">
                  Explora nuestros Combos Ahorro o planes individuales y añádelos para activar al
                  instante por WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    scrollToCatalog('combos');
                  }}
                  className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#0095FF] text-slate-950 font-extrabold text-sm"
                >
                  Explorar Combos Populares
                </button>
              </div>
            ) : cartStep === 'cart' ? (
              /* VISTA 1: LISTA DE PRODUCTOS EN EL CARRITO */
              <>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-5 space-y-3">
                  {detailedCart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="rounded-2xl bg-[#14161d] border border-white/[0.08] p-3.5 flex items-center gap-3.5"
                    >
                      <ServiceArtwork icons={item.icons} compact />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-white truncate">{item.name}</h3>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.cartKey)}
                            className="text-zinc-500 hover:text-rose-400 transition-colors p-0.5 shrink-0"
                            aria-label={`Eliminar ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] font-semibold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded-md">
                            {item.planLabel}
                          </span>
                          <span className="text-[11px] text-zinc-400">
                            {formatBs(item.unitPriceBs)} Bs c/u
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {/* Controles de cantidad */}
                          <div className="inline-flex items-center rounded-lg bg-[#0A0A0A] border border-white/[0.1] p-0.5">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.cartKey, -1)}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                              aria-label="Disminuir cantidad"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-extrabold text-white">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.cartKey, 1)}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-extrabold text-white">
                              {formatBs(item.lineTotalBs)} Bs
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Botón para seguir agregando más servicios */}
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-2.5 rounded-xl border border-dashed border-white/15 hover:border-[#00D4FF]/50 text-xs font-semibold text-zinc-400 hover:text-[#00D4FF] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir otro servicio o combo</span>
                  </button>
                </div>

                {/* Pie del Carrito: Totales + Botón Proceder al Pago */}
                <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-[#121318] border-t border-white/[0.08] space-y-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center justify-between text-zinc-400 text-xs">
                      <span>Tasa referencial aplicada</span>
                      <span>{formatBs(exchangeRate)} Bs/USDT</span>
                    </div>
                    <div className="flex items-baseline justify-between pt-1">
                      <span className="text-sm font-bold text-zinc-200">Total a Pagar</span>
                      <div className="text-right">
                        <p className="text-xl font-extrabold text-white">
                          {formatBs(totalBs)} <span className="text-sm text-[#00D4FF]">Bs</span>
                        </p>
                        <p className="text-xs font-semibold text-zinc-400">
                          Equivalente: ${formatUsdt(totalUsdt)} USDT
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCartStep('checkout')}
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#0095FF] hover:from-[#26DCFF] hover:to-[#1AA2FF] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_10px_26px_-6px_rgba(0,212,255,0.55)] transition-all active:scale-[0.98]"
                  >
                    <span>Proceder al Pago / Realizar Pedido</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </>
            ) : (
              /* VISTA 2: FORMULARIO DE CHECKOUT INTEGRADO */
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex-1 flex flex-col overflow-hidden"
              >
                <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-4">
                  {formError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Nombre Completo */}
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-bold text-zinc-300 mb-1.5"
                    >
                      Nombre Completo
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Carlos Rodríguez"
                      className="w-full bg-[#15171f] border border-white/[0.1] focus:border-[#00D4FF] rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Teléfono de Contacto */}
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-bold text-zinc-300 mb-1.5"
                    >
                      Teléfono de contacto (WhatsApp)
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Ej. 0414-1234567"
                      className="w-full bg-[#15171f] border border-white/[0.1] focus:border-[#00D4FF] rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Tipo de Pago (Dropdown: Pago Móvil / Binance Pay) */}
                  <div>
                    <label
                      htmlFor="checkout-payment"
                      className="block text-xs font-bold text-zinc-300 mb-1.5"
                    >
                      Tipo de Pago
                    </label>
                    <div className="relative">
                      <select
                        id="checkout-payment"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full appearance-none bg-[#15171f] border border-white/[0.1] focus:border-[#00D4FF] rounded-xl px-4 py-3 pr-10 text-base sm:text-sm font-semibold text-white focus:outline-none transition-colors"
                      >
                        <option value="Pago Móvil" className="bg-[#121212] text-white">
                          Pago Móvil (Bolívares - Bs)
                        </option>
                        <option value="Binance Pay" className="bg-[#121212] text-white">
                          Binance Pay (USDT)
                        </option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#00D4FF] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Resumen Compacto "Tu Pedido" (Fiel a Mockup Móvil) */}
                  <div className="rounded-2xl bg-[#14161d] border border-white/[0.08] p-4 mt-2">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.07]">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-300">
                        Tu Pedido ({totalItemsCount})
                      </span>
                      <button
                        type="button"
                        onClick={() => setCartStep('cart')}
                        className="text-xs font-semibold text-[#00D4FF] hover:underline"
                      >
                        Editar
                      </button>
                    </div>

                    <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                      {detailedCart.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex items-start justify-between gap-3 text-xs"
                        >
                          <span className="text-zinc-300 leading-snug">
                            <strong className="text-white">{item.quantity}x</strong>{' '}
                            {item.whatsappTitle}
                          </span>
                          <span className="font-bold text-white shrink-0">
                            {formatBs(item.lineTotalBs)} Bs
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/[0.07] flex items-baseline justify-between">
                      <div>
                        <span className="text-xs font-bold text-zinc-300 block">Total</span>
                        <span className="text-[11px] text-zinc-500">
                          Tasa ref: {formatBs(exchangeRate)} Bs/USDT
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-extrabold text-white block">
                          {formatBs(totalBs)} Bs
                        </span>
                        <span className="text-xs font-bold text-[#00D4FF]">
                          ${formatUsdt(totalUsdt)} USDT
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Confirmar y Enviar por WhatsApp */}
                <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-[#121318] border-t border-white/[0.08]">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#0095FF] hover:from-[#28DFFF] hover:to-[#1CA2FF] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-[0_10px_28px_-6px_rgba(0,212,255,0.6)] transition-all active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Confirmar y Enviar por WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-center text-zinc-500 mt-2.5">
                    Se generará tu ID de orden único y se abrirá el chat oficial +58 414-9647868
                  </p>
                </div>
              </form>
            )}
          </aside>
        </div>
      )}

      {/* ====================================================================
       * MODAL DE ÉXITO Y TRACKING DE ORDEN CON CHECK ANIMADO CIAN
       * ==================================================================== */}
      {isSuccessModalOpen && completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setIsSuccessModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#111319] border border-[#00D4FF]/35 p-6 sm:p-7 shadow-[0_25px_80px_rgba(0,0,0,0.95),0_0_50px_-10px_rgba(0,212,255,0.3)] my-auto">
            <button
              type="button"
              onClick={() => setIsSuccessModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-zinc-400 hover:text-white"
              aria-label="Cerrar confirmación"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Check Animado Cian */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-16 h-16 flex items-center justify-center mb-4">
                <div className="absolute inset-0 rounded-full bg-[#00D4FF]/25 blur-xl animate-pulse" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0088FF] text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.65)] animate-check-pop">
                  <Check className="w-9 h-9 stroke-[3]" />
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                ¡Pedido Realizado con Éxito!
              </h2>

              {/* Píldora ID de Orden Único */}
              <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181c26] border border-[#00D4FF]/40">
                <span className="text-xs font-semibold text-zinc-300">ID:</span>
                <span className="text-sm font-extrabold text-[#00D4FF] tracking-wide">
                  {completedOrder.orderId}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyOrder(completedOrder.orderId)}
                  className="text-zinc-400 hover:text-white ml-1"
                  title="Copiar ID de orden"
                >
                  {copiedOrder ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 mt-3 leading-relaxed">
                ¡Pedido Realizado con Éxito! ID:{' '}
                <strong className="text-[#00D4FF]">{completedOrder.orderId}</strong>. Se ha enviado
                automáticamente un mensaje de WhatsApp a nuestro equipo para la activación.
              </p>
            </div>

            {/* Mini Tracking de Estado de la Orden */}
            <div className="mt-5 rounded-2xl bg-[#0A0B0F] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                </div>
                <div className="flex-1 text-xs">
                  <p className="font-bold text-white">Orden Generada ({completedOrder.orderId})</p>
                  <p className="text-zinc-400">
                    {completedOrder.customerName} • {completedOrder.paymentMethod}
                  </p>
                </div>
                <span className="text-[11px] text-zinc-500">{completedOrder.createdAt}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 text-xs">
                  <p className="font-bold text-white">Mensaje Enviado a WhatsApp</p>
                  <p className="text-zinc-400">
                    Total: {formatBs(completedOrder.totalBs)} Bs ($
                    {formatUsdt(completedOrder.totalUsdt)} USDT)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 text-xs">
                  <p className="font-bold text-amber-200">Activación Inmediata en Curso</p>
                  <p className="text-zinc-400">
                    Confirma los datos de pago en el chat para activar
                  </p>
                </div>
              </div>
            </div>

            {/* Acciones Directas (Reabrir WhatsApp si el navegador bloqueó ventana emergente) */}
            <div className="mt-5 space-y-2.5">
              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#0095FF] hover:brightness-110 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_10px_26px_-6px_rgba(0,212,255,0.55)] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Abrir Chat de WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsSuccessModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-bold text-zinc-300 transition-colors"
              >
                Seguir Explorando la Tienda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
