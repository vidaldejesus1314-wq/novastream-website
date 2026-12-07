# NOVASTREAM — E-Commerce Digital SPA

Aplicación web e-commerce de una sola página (Single Page Application) moderna, responsiva y optimizada para celulares, construida con **React + Vite + Tailwind CSS + Lucide React**, lista para desplegar en **Vercel**.

## 1. Configuración Rápida (`src/App.jsx`)

Al inicio de `src/App.jsx` encontrarás el bloque global `CONFIG`:

```js
export const CONFIG = {
  WHATSAPP_NUMBER: '584149647868',
  EXCHANGE_RATE: 1180, // Tasa ref: 1.180 Bs/USDT
  TELEGRAM_RESELLERS: 'https://t.me/TU_CANAL',
  GOOGLE_SHEET_CSV_URL: '', // Opcional: enlace CSV publicado de Google Sheets
};
```

## 2. Gestión de Precios y Stock con Google Sheets (Sin Programar)

Puedes importar directamente el archivo incluido `google-sheets-plantilla.csv` en Google Sheets. Las columnas exactas son:

| `id` | `nombre` | `categoria` | `precio_usdt` | `disponible` |
| --- | --- | --- | --- | --- |
| `TASA` | `Tasa Referencial Bs/USDT` | `CONFIG` | `1180` | `SI` |
| `combo-cine-vip` | `Cine VIP (Netflix Premium + Disney+ Premium + Prime Video)` | `combos` | `9.36` | `SI` |
| `netflix-premium` | `Netflix Premium (Perfil privado 4K)` | `streaming` | `4.11` | `SI` |

### Cómo publicar el CSV en 3 pasos:
1. Abre tu hoja en Google Sheets con las 5 columnas (`id, nombre, categoria, precio_usdt, disponible`).
2. Ve a **Archivo → Compartir → Publicar en la web**.
3. Elige **Valores separados por comas (.csv)**, pulsa **Publicar**, copia el enlace y pégalo en `GOOGLE_SHEET_CSV_URL` dentro de `src/App.jsx`.

Si `GOOGLE_SHEET_CSV_URL` está vacío o no hay conexión, la tienda carga automáticamente la base de datos local de respaldo sin mostrar errores.

## 3. Comandos Locales y Despliegue en Vercel

```bash
# Instalar dependencias
npm install

# Servidor local de desarrollo
npm run dev

# Compilar para producción
npm run build
```

Para desplegar en **Vercel**: sube esta carpeta a un repositorio de GitHub y conéctalo en [vercel.com/new](https://vercel.com/new) (Vercel detectará automáticamente **Vite** con comando `npm run build` y carpeta `dist`).
"# novastream-website" 
