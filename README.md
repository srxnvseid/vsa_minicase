# VSA Mini-Case — E-Commerce Sorting & Search Engine (Variant B)

**Qarabağ Universiteti · Mühəndislik Fakültəsi · Verilənlərin Strukturu və Alqoritmlər**  
**Tələbə:** Səid Saruxanov (KOM25) · **Müəllim:** Şamil Hümbətov

An interactive e-commerce marketplace and algorithm laboratory comparing **Insertion Sort**, **Merge Sort**, **Quick Sort**, and **Binary Price Range Search** implemented completely from scratch (no `sorted()`, `.sort()`, `bisect`, or `heapq`) on 1,500 real products (from DummyJSON Public API) and scaled benchmarks up to **1,000,000–2,000,000 products**.

---

## Quick Start (Zero Server Required)

1. **Open the Visual Marketplace & VisuAlgo Lab:**
   - Double-click [`Open.html`](Open.html) directly in Chrome, Edge, or Firefox.
   - Use the **3 tabs**:
     1. **Visualizer & Store:** Filter 1,500 real products (price range, category, min rating, search, input order) directly into Insertion / Merge / Quick Sort, watch the **Real Listing Visualizer** (or **Bars**) synced with the **Real Code Visualizer** (`src/sorting.py`), and inspect live price comparison counts & stability.
     2. **1M Scale & Edge Cases:** Run all 6+ edge cases (`Watch` replays them live), step through **10 → 10,000,000** sorting growth, and step through a **20-step Binary Search on 1,000,000 products**.
     3. **Report & Guide:** Quick Azerbaijani overview of the app, listing pipeline, 3 sorting algorithms, and AI transparency declaration.

2. **Run Python Tests & Benchmarks (Pure Python Standard Library):**
```powershell
python tests/test_edge_cases.py
python benchmarks/benchmark.py
python benchmarks/generate_charts.py
```

3. **Re-fetch Dataset from DummyJSON API (optional — dataset is already bundled in `data/`):**
```powershell
python src/fetch_dataset.py
```

---

## Live UI Previews

### 1. Marketplace & Sticky Big-O Telemetry Bar (1,500 Real Products)
![Marketplace UI](screenshots/ui_marketplace.png)

### 2. VisuAlgo Step-by-Step Visualizer (Prev / Play / Next / 2x + Active Python Line)
![VisuAlgo Step Visualizer](screenshots/ui_visualizer.png)

### 3. Edge Cases & 1,000,000-Product Binary Search Step Simulator
![1M Scale Visualizer](screenshots/ui_scale_search.png)

---

## Key Benchmark Highlights (Python 3.14.7 · Intel i5-12450HX · 24 GB RAM)

| Scale (N) | Input Order | Insertion Sort | Merge Sort (Stable) | Quick Sort (Unstable) |
|---:|---|---:|---:|---:|
| 1,500 (Real) | Random | 166.53 ms | 15.13 ms | 7.09 ms |
| 1,500 (Real) | Ascending | **0.49 ms** | 21.30 ms | 4.21 ms |
| 1,500 (Real) | Descending | 311.48 ms | 19.29 ms | 5.32 ms |
| 1,000,000 | Random | ~21.8 hours (est. O(N²)) | **7.81 s** (38.6M steps) | **6.99 s** (38.2M steps) |
| 1,000,000 | Ascending | **123.71 ms** (2.0M steps) | 4.50 s | 2.34 s |

### Price Range Search (`[$500, $520]` on Sorted Catalog)

| Catalog Size (N) | Binary Search (`O(log N)`) | Linear Scan (`O(N)`) | Step Reduction |
|---:|---:|---:|---:|
| 1,000 | 0.0143 ms (**19 steps**) | 0.05 ms (1,000 steps) | 53x |
| 100,000 | 0.0412 ms (**33 steps**) | 8.96 ms (100,000 steps) | 3,030x |
| 1,000,000 | 0.1545 ms (**40 steps**) | 52.05 ms (1,000,000 steps) | **25,000x** |
| 2,000,000 | 0.1750 ms (**42 steps**) | 124.07 ms (2,000,000 steps) | **47,619x** |

---

## Repository Structure

```text
vsa_minicase/
├── Open.html                   # Standalone web marketplace, Real Listing & Real Code visualizer + in-app report
├── web/
│   ├── style.css               # Clean light-mode UI stylesheet
│   └── app.js                  # From-scratch JS algorithms & step-by-step player
├── src/
│   ├── fetch_dataset.py        # Fetches DummyJSON API & builds 1,500-product dataset
│   ├── sorting.py              # Pure Python Insertion, Merge, Quick Sort & stability check
│   └── search.py               # Pure Python Binary Range Search & Linear Scan
├── tests/
│   └── test_edge_cases.py      # 8 unit & edge case tests
├── benchmarks/
│   ├── benchmark.py            # N=1k..2M benchmarks & tracemalloc memory profiling
│   └── generate_charts.py      # Pure Python SVG chart generator
├── data/                       # products.json, products.js, benchmark_data.js
├── test_results/               # edge_cases_output.txt, benchmark_results.json/.csv
├── screenshots/                # SVG benchmark charts & PNG UI screenshots
├── report/
│   ├── report.pdf              # Full Azerbaijani academic report (5 rubric sections)
│   ├── report.md               # Markdown source of the report
│   └── report.html             # Printable HTML source of the report
└── docs/
    └── ai_declaration.md       # Full AI Transparency & Usage Declaration
```

---

## Documentation & AI Transparency

- Full Academic Report (PDF): [`report/report.pdf`](report/report.pdf)
- Full Academic Report (Markdown): [`report/report.md`](report/report.md)
- AI Transparency Declaration (Google Gemini, DummyJSON API, HTML/CSS/JS, Antigravity & VS Code): [`docs/ai_declaration.md`](docs/ai_declaration.md)
