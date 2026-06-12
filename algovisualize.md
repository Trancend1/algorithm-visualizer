# AlgoVisualizer

**Visualizer sorting & pathfinding algorithms sebagai teaching tool**

> _"Lihat cara kerja algoritma, bukan hanya hasilnya."_

| Metadata | |
|---|---|
| Kategori | Data / Technical — Interactive Educational Tool |
| Target User | Mahasiswa CS/informatika, self-learner programming |
| Stack | React + TypeScript + Canvas API / SVG |
| Hosting | Vercel |
| Estimasi | 4-5 hari kerja intensif (Hari 27-31 dari timeline 40 hari) |

---

## Problem

Algoritma sorting dan pathfinding sering diajarkan lewat teks + pseudocode saja. Sulit membayangkan mengapa quicksort lebih cepat dari bubble sort, atau kenapa A* lebih efisien dari Dijkstra tanpa melihatnya bergerak.

Banyak visualizer yang sudah ada (VisuAlgo, Sorting.at, CS Visualizations) bagus secara teknikal tapi menempatkan user sebagai penonton pasif: animasi berputar, user menatap. Tidak ada penjelasan kontekstual tentang **mengapa** operasi tertentu terjadi.

## Insight

- Pemahaman datang dari **narasi**, bukan animasi. Animasi adalah hook — penjelasan adalah substansi.
- **Step-by-step control** (pause, previous, next) mengubah user dari penonton menjadi pelajar aktif.
- **Custom input** memungkinkan user membuktikan sendiri: "kalau array sudah terurut, quicksort jadi lambat?"
- **Complexity visualization** (bar chart langkah vs elemen) memberikan intuisi O(n log n) vs O(n²).

## Twist Utama

Bukan sekadar animasi — setiap langkah ada **explanation sidebar** yang menjelaskan APA yang terjadi dan KENAPA. Posisi sebagai **teaching tool**, bukan tech flex.

---

## User Persona

### Primer — Yoga, 20, Mahasiswa Informatika Semester 3

- **Konteks:** Semester ini ambil Struktur Data & Algoritma. UTS minggu depan.
- **Pain Point:** Baca pseudocode quicksort, mengerti alur, tapi tidak bisa bayangkan kenapa lebih cepat dari bubble sort untuk input besar.
- **Kebiasaan:** Cari YouTube, tonton visualisasi, tapi tidak bisa pause dan reflect per langkah.
- **Goal:** Mengerti intuisi di balik algoritma, bukan hafal langkahnya.

### Sekunder — Karin, 25, Self-learner

- **Konteks:** Belajar programming otodidak untuk career switch jadi developer.
- **Pain Point:** Sumber belajar DSA online banyak yang terlalu abstrak atau terlalu detail tanpa konteks.
- **Goal:** Punya referensi visual yang bisa dibuka kapanpun butuh refresh pemahaman.

---

## Fitur Lengkap

### Algoritma Sorting (4)

| Algoritma | Detail Visualisasi |
|---|---|
| **Quicksort** | Pivot selection + partition step eksplisit |
| **Merge Sort** | Fork/merge tree terlihat saat rekursi |
| **Heap Sort** | Heap tree sebelum extraction |
| **Radix Sort** | Digit bucket per pass |

### Algoritma Pathfinding (2)

| Algoritma | Detail Visualisasi |
|---|---|
| **Dijkstra** | Priority queue, explored nodes, shortest path tree |
| **A\*** | Heuristic cost overlay per node, perbedaan vs Dijkstra |

### Core Features

**Playback Controls**
- Play — animasi otomatis dengan speed adjustable
- Pause — berhenti di langkah saat ini
- Step Forward / Step Backward — maju/mundur 1 langkah (operasi terkecil bermakna)
- Jump to Start / Jump to End
- Speed slider: 0.25x – 4x

**Input Generator**
- Random array (8–100 elemen)
- Nearly sorted — test best case quicksort
- Reverse sorted — test worst case quicksort
- Manual input — ketik array sendiri
- Pathfinding: klik cell toggle wall, drag gambar obstacle, random maze generator

**Explanation Sidebar** _(fitur diferensiasi utama)_
- Sync dengan animasi: setiap langkah sidebar update dengan narasi
- 3 level detail: Singkat (1 kalimat), Detail (1 paragraf), Teknikal (dengan pseudocode line highlight)
- Terminology tooltip: hover kata seperti "pivot" → popup definisi
- Complexity counter: live update comparisons, swaps, node visits

**Complexity Comparison Mode**
- Jalankan 2 algoritma side-by-side dengan input yang sama
- Real-time comparison bar: comparisons count, swaps count, time elapsed

---

## User Flow

### Flow Utama — Sorting Visualizer

| # | Langkah |
|---|---------|
| 1 | Landing di tab "Sorting" (default aktif) |
| 2 | Pilih algoritma dari dropdown |
| 3 | Pilih input type |
| 4 | Atur ukuran array via slider (default: 20) |
| 5 | Klik Play → animasi mulai, sidebar tampilkan narasi |
| 6 | Pause di langkah menarik → baca explanation |
| 7 | Step Backward → sidebar update ke langkah itu |
| 8 | Hover bar yang di-highlight → tooltip konteks |
| 9 | Selesai → complexity counter tampilkan total |
| 10 | "Compare Mode" → pilih pembanding → side-by-side |

### Flow Sekunder — Pathfinding Visualizer

| # | Langkah |
|---|---------|
| 1 | Klik tab "Pathfinding" → grid 20x20 dengan start (hijau) & end (merah) |
| 2 | Klik/drag cell untuk gambar dinding |
| 3 | Atau "Random Maze" untuk labirin acak |
| 4 | Pilih algoritma: Dijkstra atau A* |
| 5 | Play → node dieksplorasi: kuning = frontier, biru = explored |
| 6 | A*: overlay heuristic cost di setiap cell |
| 7 | Path ditemukan → garis oranye dari start ke end |
| 8 | "Compare: Dijkstra vs A*" → lihat perbedaan node explored |

---

## Success Criteria

1. Semua 4 sorting algorithm menghasilkan array terurut benar untuk semua jenis input (sorted, reverse, random, duplicate)
2. Step backward bekerja tanpa re-run algoritma — history array valid di semua langkah
3. Explanation sidebar sync dengan animasi — tidak ada frame tanpa narasi
4. Pathfinding A* selalu menemukan shortest path & eksplorasi lebih sedikit node dari Dijkstra
5. Lighthouse Performance ≥ 85 (Canvas rendering tidak drop frame di n=100)
6. 3 orang yang baru belajar sorting bisa berkata "oh, jadi gitu caranya" tanpa penjelasan verbal

---

*AlgoVisualizer — membuktikan kamu tidak hanya bisa pakai algoritma, kamu cukup paham untuk mengajarkannya.*
