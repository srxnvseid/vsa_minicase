# VSA Portfolio, Ev Tapşırıqları və Mini-Case Layihəsi (Variant B)

**Qarabağ Universiteti · Mühəndislik Fakültəsi · Verilənlərin Strukturu və Alqoritmlər**  
**Tələbə:** Səid Saruxanov (KOM25) · **Müəllim:** Şamil Hümbətov

Bu repozitoriya semestr ərzində **Verilənlərin Strukturu və Alqoritmlər (VSA)** fənni üzrə yerinə yetirilmiş bütün işləri vahid yerdə birləşdirir:
1. **VSA Laboratoriya Portfoliosu** (`Labs_Portfolio/`)
2. **Flowgorithm Ev Tapşırıqları və Blok-Sxemlər** (`Flowgorithm_ev tapsiriqlari/`)
3. **C++ DSA & STL Öyrənmə Materialları** (`cpp-dsa (learning phase)/`)
4. **Mini-Case Layihəsi — Variant B: ShopSort** (`Open.html`, `src/`, `web/`, `tests/`, `benchmarks/`, `report/`)

---

## 1. VSA Laboratoriya Portfoliosu (`Labs_Portfolio/`)

| Qovluq | Mövzu | Əsas Fayllar |
|---|---|---|
| `Labs_Portfolio/Lab0/` | Matris əməliyyatları (Transpoze, Cəm, Determinant) | `.cpp`, `.fprg` blok-sxemlər, `Completed Hesabat.docx` |
| `Labs_Portfolio/Lab1/` | Tək istiqamətli bağlı siyahı (Linked List) | `VSA1-Lab1-LinkedList/`, `VSA1-Lab1-LinkedList.pdf` |
| `Labs_Portfolio/Lab2/` | Linked List (Playlist), Stack (Browser History), Queue (Airport) | `task1_playlist.cpp`, `task2_browser_history.cpp`, `task3_airport.cpp`, `VSA1_LAB2_Səid_Saruxanov.pdf` |
| `Labs_Portfolio/Lab3/` | Queue (Aptek növbəsi) və Prioritetli Növbə (Avtobus dayanacağı) | `task1.cpp`, `task2.cpp`, `VSA1_LAB3_Səid_Saruxanov.pdf` |
| `Labs_Portfolio/Lab4/` | Heş Cədvəli (Hash Table, kolliziya həlli) | `task1.cpp`, `task2.cpp`, `task3.cpp`, `DSA_Lab4_Komanda_Hesabati.pdf` |
| `Labs_Portfolio/Lab_codes/` | Əlavə laboratoriya və imtahan hazırlıq kodları | `linkedlist.cpp`, `midterm-prep.cpp`, `Həftə 3 lab tapşırığı/` |

---

## 2. Ev Tapşırıqları — Flowgorithm Blok-Sxemləri (`Flowgorithm_ev tapsiriqlari/`)

- **`1ev/`:** 1-ci həftə tapşırıqları — 15 ədəd Flowgorithm blok-sxem faylı (`T1_1.fprg` – `T1_16.fprg`), `VSA1_Homework_W1.docx`, `1.Giriş.md` və ekran görüntüləri.
- **`2ev/`:** 2-ci həftə tapşırıqları — 16 ədəd Flowgorithm blok-sxem faylı (`M2.fprg` – `M4.fprg`, `MESELELER1.fprg` – `MESELELER14.fprg`).

---

## 3. C++ DSA və STL Öyrənmə Mərhələsi (`cpp-dsa (learning phase)/`)

- İnteraktiv öyrənmə bələdçiləri: `dsa,stl,c++,icpc.html`, `dsa_cpp_stl_guide.html`.
- STL praktika kodları (`vector`, `list`, `deque`, `queue`) və Eolymp / Codeforces məsələ həlləri (`cpp/`, `cpp/codeforces/`).

---

## 4. Mini-Case Layihəsi — Variant B: ShopSort (Mənbə Kodu və Vizuallaşdırıcı)

**ShopSort** — çeşidləmə alqoritmlərini real e-ticarət kataloqu üzərində addım-addım izləməklə öyrənmə prosesini sürətləndirmək üçün hazırlanmış tətbiqdir. **Insertion Sort**, **Merge Sort**, **Quick Sort** və **İkili Qiymət Aralığı Axtarışı (Binary Search)** hazır kitabxanalar (`sorted()`, `.sort()`, `bisect`) olmadan sıfırdan Python və JavaScript-də yazılmışdır.

### Sürətli Başlanğıc (Server Tələb Etmir)
1. [`Open.html`](Open.html) faylına iki dəfə klikləyib istənilən brauzerdə açın:
   - **Vizuallaşdırıcı və Mağaza:** 1 500 real məhsulu qiymət aralığı, kateqoriya, reytinq və ada görə filtrləyir; eyni filtrlənmiş siyahını 3 alqoritmlə canlı çeşidləyir; **Real Kartlar** (və ya **Sütunlar**) rejimini **Real Python Kodu** (`src/sorting.py`) ilə sinxron göstərir (`Başlanğıc / Geri / Oynat / İrəli`, `0.5x–4x`).
   - **1M Miqyas və Testlər:** 6+ kənar hal testi (`İzlə` ilə canlı təkrar), **10 → 10 000 000** çeşidləmə artımı və **1 000 000 məhsulda 20 addımlıq İkili Axtarış** simulyatoru.
   - **Hesabat və İzah:** Tətbiqin qısa izahı və tam PDF hesabat keçidi.
2. Python testləri və benchmark ölçmələri (yalnız standart kitabxana):
```powershell
python tests/test_edge_cases.py
python benchmarks/benchmark.py
python benchmarks/generate_charts.py
```

### İnterfeys Ekran Görüntüləri
![Əsas Ekran — Real Kartlar və Real Python Kodu](screenshots/ui_marketplace.png)
![Qiymət Aralığı ($20–$60) Filtrlənmiş Merge Sort](screenshots/ui_visualizer.png)

### Əsas Ölçmə Nəticələri (Python 3.14.7 · Intel i5-12450HX · 24 GB RAM)

| Ölçü (N) | Giriş Sırası | Insertion Sort (Sabit) | Merge Sort (Sabit) | Quick Sort (Qeyri-sabit) |
|---:|---|---:|---:|---:|
| 1 500 (Real) | Təsadüfi | 166.53 ms | 15.13 ms | 7.09 ms |
| 1 500 (Real) | Artan | **0.49 ms** | 21.30 ms | 4.21 ms |
| 1 500 (Real) | Azalan | 311.48 ms | 19.29 ms | 5.32 ms |
| 1 000 000 | Təsadüfi | ~21.8 saat (proqnoz O(N²)) | **7.81 san** (38.6M addım) | **6.99 san** (38.2M addım) |
| 1 000 000 | Artan | **123.71 ms** (2.0M addım) | 4.50 san | 2.34 san |

**Qiymət Aralığı Axtarışı (`[$500, $520]`):** `N = 2 000 000` məhsulda İkili Axtarış **0.175 ms (42 addım)**, Xətti Axtarış **124.07 ms (2 000 000 addım)** — **47 619x** daha az addım.

---

## Repozitoriya Strukturu

```text
vsa_minicase/
├── Labs_Portfolio/                 # VSA Lab 0–4 kodları, blok-sxemlər və PDF hesabatlar
├── Flowgorithm_ev tapsiriqlari/    # 1ev/ və 2ev/ Flowgorithm (.fprg) ev tapşırıqları
├── cpp-dsa (learning phase)/       # C++ STL bələdçiləri, Eolymp və Codeforces həlləri
├── Open.html                       # Mini-Case interaktiv veb-tətbiqi (Real Kartlar + Kod + Hesabat)
├── web/                            # Dark-mode CSS (style.css) və JS vizuallaşdırıcı (app.js)
├── src/                            # fetch_dataset.py, sorting.py, search.py
├── tests/                          # test_edge_cases.py (8/8 KEÇDİ)
├── benchmarks/                     # benchmark.py (1K–2M), generate_charts.py
├── data/                           # 1 500 real məhsul (products.json/.js) və benchmark_data.js
├── test_results/                   # edge_cases_output.txt, benchmark_results.json/.csv
├── screenshots/                    # SVG qrafiklər və UI ekran görüntüləri
├── report/                         # 5 səhifəlik PDF hesabat (report.pdf), report.md, report.html
└── docs/                           # ai_declaration.md
```

---

## Hesabat və Süni İntellekt Bəyanatı

- **Tam 5 Səhifəlik Mini-Case PDF Hesabatı:** [`report/report.pdf`](report/report.pdf)
- **Ətraflı AI Bəyanatı:** [`docs/ai_declaration.md`](docs/ai_declaration.md)

| Bölmə | Məlumat |
|---|---|
| **İstifadə olunan alətlər** | **Google Gemini** (psevdokod öyrənilməsi), **Antigravity** (veb-vizuallaşdırıcı və skriptlər) |
| **Əl ilə kodlaşdırma** | **VS Code** — çeşidləmə alqoritmlərinin (`src/sorting.py`, `src/search.py`) **Python** dilində (sadə sintaksisə görə) sıfırdan yazılması |
| **Məqsəd** | Alqoritmləri real məhsullar üzərində vizuallaşdıraraq öyrənmə prosesini sürətləndirmək |
| **AI tətbiq olunan hissələr** | Psevdokod izahı (Gemini); HTML/CSS/JS vizuallaşdırıcı (`Open.html`, `web/`), DummyJSON API yükləyicisi və benchmark/test skriptləri (Antigravity) |
