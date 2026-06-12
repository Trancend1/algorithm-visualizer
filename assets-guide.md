# Assets Guide — AlgoVisualizer

Panduan aset, ikon, warna, font, dan resource eksternal.

---

## Prinsip

- **Zero external graphic library.** Tidak ada D3.js, Chart.js, atau library charting lain.
- **Canvas API** untuk bar chart (sorting).
- **SVG native** untuk grid (pathfinding).
- **Ikon inline SVG** — tidak perlu icon library. Cukup SVG kecil inline untuk tombol playback.

---

## Warna

### Palette Utama

| Token | Value | Penggunaan |
|-------|-------|------------|
| `--color-primary` | `#4D96FF` | Bar default, tombol utama |
| `--color-accent` | `#FF6B6B` | Bar dalam perbandingan, highlight kritis |
| `--color-warning` | `#FFD93D` | Pivot, frontier node |
| `--color-success` | `#6BCB77` | Sorted section, path found |
| `--color-bg` | `#1A1A2E` | Background utama |
| `--color-surface` | `#16213E` | Card/panel background |
| `--color-text` | `#EAEAEA` | Text utama |
| `--color-text-muted` | `#8B8B9E` | Secondary text |
| `--color-border` | `#2A2A4A` | Border/divider |

### Pathfinding Spesifik

| Token | Value | Penggunaan |
|-------|-------|------------|
| `--color-start` | `#2ECC71` | Start node |
| `--color-end` | `#E74C3C` | End node |
| `--color-frontier` | `#F1C40F` | Frontier (queue) |
| `--color-explored` | `#3498DB` | Explored nodes |
| `--color-path` | `#E67E22` | Final shortest path |
| `--color-wall` | `#2C3E50` | Obstacle/wall |
| `--color-empty` | `#ECF0F1` | Empty cell |

### CSS Variables

```css
:root {
  --color-primary: #4D96FF;
  --color-accent: #FF6B6B;
  --color-warning: #FFD93D;
  --color-success: #6BCB77;
  --color-bg: #1A1A2E;
  --color-surface: #16213E;
  --color-text: #EAEAEA;
  --color-text-muted: #8B8B9E;
  --color-border: #2A2A4A;
  --color-start: #2ECC71;
  --color-end: #E74C3C;
  --color-frontier: #F1C40F;
  --color-explored: #3498DB;
  --color-path: #E67E22;
  --color-wall: #2C3E50;
  --color-empty: #ECF0F1;
}
```

---

## Font

| Level | Stack |
|-------|-------|
| Headings | `'Inter', system-ui, -apple-system, sans-serif` |
| Body | `'Inter', system-ui, -apple-system, sans-serif` |
| Code/Pseudocode | `'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace` |
| Complexity numbers | `'JetBrains Mono', monospace` |

### Loading

```html
<!-- Google Fonts (add to index.html) -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
```

Atau self-host via `@fontsource`:

```bash
npm install @fontsource/inter @fontsource/jetbrains-mono
```

```typescript
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
```

---

## Ikon

Gunakan **inline SVG** — tidak perlu icon library. Semua ikon untuk playback controls:

| Nama | SVG Path |
|------|----------|
| **Play** | `<polygon points="0,0 0,24 24,12" />` |
| **Pause** | `<rect x="0" y="0" width="8" height="24"/><rect x="16" y="0" width="8" height="24"/>` |
| **Step Forward** | `<polygon points="0,0 12,12 0,24"/><rect x="16" y="0" width="6" height="24"/>` |
| **Step Backward** | `<polygon points="16,0 4,12 16,24"/><rect x="2" y="0" width="6" height="24"/>` |
| **Jump to Start** | `<polygon points="12,0 0,12 12,24"/><polygon points="20,0 8,12 20,24"/>` |
| **Jump to End** | `<polygon points="4,0 16,12 4,24"/><polygon points="12,0 24,12 12,24"/>` |
| **Speed** (slider icon) | `<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="10,6 10,18 18,12"/>` |
| **Compare** | `<rect x="0" y="0" width="10" height="24"/><rect x="14" y="4" width="10" height="20"/>` |

---

## Resource Eksternal

### Wajib (tanpa biaya)

| Resource | Penggunaan | Link |
|----------|------------|------|
| Google Fonts (Inter) | Tipografi UI | https://fonts.google.com/specimen/Inter |
| Google Fonts (JetBrains Mono) | Code/pseudocode | https://fonts.google.com/specimen/JetBrains+Mono |
| Favicon | Generate dari emoji 🔬 via https://favicon.io | https://favicon.io/emoji-favicons/ |

### Opsional (untuk README / presentasi)

| Resource | Penggunaan | Link |
|----------|------------|------|
| Carbon.sh | Screenshot kode untuk README | https://carbon.now.sh |
| Excalidraw | Diagram alur / arsitektur | https://excalidraw.com |
| ScreenToGif | GIF demo fitur | https://www.screentogif.com |

---

## Asset Sizes & Best Practices

| Aset | Format | Max Size | Notes |
|------|--------|----------|-------|
| Favicon | `.ico` / `.png` | 15KB | 32×32 atau 48×48 |
| OG Image | `.png` | 120KB | 1200×630px, untuk social share |
| README GIF | `.gif` | 5MB | Optimal 800×600, 15fps |
| Screenshot | `.webp` | 200KB | Gunakan WebP dengan lossy 85% |

---

## Accessibility

- Semua ikon SVG harus punya `<title>` atau `aria-label`
- Color tidak boleh jadi satu-satunya indikator — tambahkan pattern/shape
  - Contoh: frontier node = kuning + lingkaran, explored = biru + kotak
- Focus styles untuk keyboard navigation
- `prefers-reduced-motion` untuk user yang sensitive motion
- Contrast ratio minimal 4.5:1 untuk semua text
- Speed slider harus punya label + value display

```css
/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .bar-chart, .grid-cell {
    transition: none !important;
    animation: none !important;
  }
}
```
