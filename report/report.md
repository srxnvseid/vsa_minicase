# Verilənlərin Strukturu və Alqoritmlər — Mini-Case Hesabatı (Variant B)

**Azərbaycan Respublikası Elm və Təhsil Nazirliyi**  
**Qarabağ Universiteti — Mühəndislik Fakültəsi**  
**İxtisas:** Kompüter mühəndisliyi  
**Mövzu:** E-Ticarət Platformasında Məhsul Axtarışı və Çeşidləmə Mühərriki (Variant B)  
**Tələbə:** Səid Saruxanov  
**Qrup:** KOM25  
**Müəllim:** Şamil Hümbətov  
**Tarix:** 15 dekabr 2026  

---

## 1. Problem Analizi və Struktur Seçimi (2.0 bal)

### 1.1 Problemin Təsviri
Müasir e-ticarət platformalarında istifadəçilər minlərlə (böyük platformalarda milyonlarla) məhsulu **qiymətə görə çeşidləyir** və **müəyyən qiymət aralığındakı** (`[min_price, max_price]`) məhsulları filtr edir. Bu layihədə əsas mühəndislik tələbləri aşağıdakılardır:

1. **Sabitlik (Stability):** Məhsullar əvvəlcədən reytinqə və ya kataloq sırasına görə düzülübsə, eyni qiymətə malik məhsulların (məsələn, `$29.99` olan bir neçə məhsulun) qiymətə görə çeşidlənmədən sonra əvvəlki nisbi sırası pozulmamalıdır.
2. **Sürətli Miqyaslanma:** Kataloq ölçüsü `N = 1 500` məhsuldan `N = 1 000 000+` məhsula qalxdıqda çeşidləmə saniyələr içində bitməli, qiymət aralığı axtarışı isə millisaniyədən az çəkməlidir.
3. **İnteraktiv Şəffaflıq:** Alqoritmlərin addımları, kodun icra olunan sətri, müqayisə/yerdəyişmə sayları və Big-O göstəriciləri birbaşa veb-brauzerdə (`index.html`) real verilənlər üzərində vizual müşahidə olunmalıdır.

### 1.2 Struktur və Alqoritm Seçimi (Time-Space Trade-Off)

| Alqoritm / Struktur | Ən yaxşı (Ω) | Orta (Θ) | Ən pis (O) | Əlavə Yaddaş | Sabitlik | E-ticarətdə uyğunluq |
|---|---|---|---|---|---|---|
| **Insertion Sort** | Ω(N) | Θ(N²) | O(N²) | O(1) | **Bəli (Sabit)** | Yalnız kiçik (`N < 50`) və ya demək olar ki sıralanmış siyahılar üçün |
| **Merge Sort** | Ω(N log N) | Θ(N log N) | O(N log N) | O(N) | **Bəli (Sabit)** | **Əsas tövsiyə:** Zəmanətli O(N log N) sürət + tam sabitlik |
| **Quick Sort (Hoare)** | Ω(N log N) | Θ(N log N) | O(N²) | O(log N) | **Xeyr (Qeyri-sabit)** | Ən sürətli orta vaxt və az yaddaş, lakin eyni qiymət sırasını pozur |
| **Binary Range Search** | Ω(1) | Θ(log N) | O(log N) | O(1) | — | Sıralanmış kataloqda 1–2 milyon məhsulu ~40 addımda tapır |
| **Linear Range Scan** | Ω(N) | Θ(N) | O(N) | O(1) | — | 1 milyon məhsulda 1 000 000 yoxlama tələb edir (çox yavaş) |

**Mühəndislik Qərarı (Time-Space Trade-Off):**
- **Merge Sort** əlavə `O(N)` bufer yaddaşı tələb etsə də (1 500 məhsulda cəmi ~12–24 KB, 1 000 000 istinadda ~8 MB), həm **bütün hallarda (təsadüfi, artan, azalan)** zəmanətli `Θ(N log N)` sürət verir, həm də eyni qiymətli məhsulların reytinq sırasını pozmur (`items[i]["price"] <= items[j]["price"]`).
- **Quick Sort** `O(log N)` yaddaşla yerində (in-place) işləyir və praktikada Merge Sort-dan ~10–15% sürətlidir, lakin uzaq indekslər arasında yerdəyişmə etdiyi üçün **qeyri-sabitdir** və eyni qiymətli məhsulların reytinq sırasını qarışdırır.
- **Insertion Sort** `O(1)` yaddaşlı və sabitdir, artıq sıralanmış kataloqda `Ω(N)` (1 000 000 elementdə cəmi `123.7 ms`) işləsə də, təsadüfi/tərs girişdə `O(N²)` olduğu üçün böyük kataloqlarda yararsızdır.
- **Axtarış:** Kataloq qiymətə görə çeşidləndikdən sonra `lower_bound_price` və `upper_bound_price` funksiyaları ilə **İkili Axtarış (Binary Search)** tətbiq etmək `O(N)` xətti skanı `O(log N + k)` səviyyəsinə endirir.

---

## 2. Mənbə Kodu və Sənədləşdirmə (2.5 bal)

Layihədə **heç bir hazır çeşidləmə və axtarış kitabxanası** (`sorted()`, `.sort()`, `Array.prototype.sort()`, `bisect`, `heapq`) istifadə olunmamışdır. Bütün kodlar **Antigravity** və **VS Code** mühitlərində sadə, oxunaqlı funksiyalarla yazılmışdır.

### 2.1 Repozitoriya Strukturu
```text
vsa_minicase/
├── index.html                  # Sadə Marketplace + VisuAlgo Addım Vizuallaşdırıcısı + 1M Lab
├── web/
│   ├── style.css               # İnterfeys stilləri
│   └── app.js                  # Sıfırdan JS çeşidləmə/axtarış və addım-addım oynadıcı
├── src/
│   ├── fetch_dataset.py        # DummyJSON API-dən 1 500 real məhsul kataloqu yaradır
│   ├── sorting.py              # insertion_sort, merge_sort, quick_sort, check_stability
│   └── search.py               # lower_bound_price, upper_bound_price, search_price_range
├── tests/
│   └── test_edge_cases.py      # 8 vahid və kənar hal testi
├── benchmarks/
│   ├── benchmark.py            # N = 1 000 .. 2 000 000 performans ölçmələri
│   └── generate_charts.py      # Empirik nəticələrdən SVG qrafiklər yaradır
├── data/                       # products.json, products.js, benchmark_data.js
├── test_results/               # edge_cases_output.txt, benchmark_results.json/.csv
├── screenshots/                # Qrafiklər və UI ekran görüntüləri
├── docs/                       # ai_declaration.md
└── report/                     # report.md, report.html, report.pdf
```

### 2.2 Əsas Funksiyaların Sadə İzahı (Müdafiə Üçün)
- **`insertion_sort(products)` (`src/sorting.py`):** İkinci elementdən başlayaraq hər `key` məhsulunu özündən əvvəlki sıralı hissə ilə müqayisə edir. Yalnız ciddi böyük (`items[j]["price"] > key_price`) şərti ilə sağa sürüşdürdüyü üçün bərabər qiymətlərin sırası dəyişmir (sabitdir).
- **`merge_sort(products)` / `merge_halves(...)` (`src/sorting.py`):** Siyahını rekursiv olaraq tən yarıya bölür (`mid = (left + right) // 2`), tək elementli hissələri əvvəlcədən yaradılmış vahid `buffer` massivi köməyi ilə birləşdirir. Birləşdirmədə `<=` istifadə olunduğu üçün bərabər qiymətlərdə sol tərəfdəki element həmişə əvvəl yazılır (sabitdir).
- **`quick_sort(products, pivot_mode)` / `hoare_partition(...)` (`src/sorting.py`):** Python rekursiya limitinə (`RecursionError`) düşməmək üçün açıq `stack` siyahısı ilə iterativ işləyir. Orta elementi pivot seçərək Hoare bölməsi aparır; sol və sağ göstəricilər qarşılaşdıqda elementləri dəyişir. Bu uzaq yerdəyişmə bərabər qiymətli məhsulların əvvəlki sırasını poza bilir (qeyri-sabitdir).
- **`lower_bound_price` & `upper_bound_price` (`src/search.py`):** Sıralı kataloqda `min_price`-dan böyük-bərabər ilk indeksi (`<` şərti ilə) və `max_price`-dan ciddi böyük ilk indeksi (`<=` şərti ilə) hər addımda axtarış diapazonunu yarıya bölərək tapır.
- **`check_stability(original, sorted)` (`src/sorting.py`):** Hər qiymət qrupunda məhsul ID-lərinin sıralanmadan əvvəlki və sonrakı ardıcıllığını müqayisə edərək sabitliyi avtomatik yoxlayır.

---

## 3. Test Halları — Unit & Edge Cases (1.5 bal)

`tests/test_edge_cases.py` skripti ilə 8 ssenari yoxlanılmış və bütün testlər uğurla keçmişdir (`test_results/edge_cases_output.txt`):

| № | Test Ssenarisi | Giriş Təsviri | Gözlənilən Nəticə | Faktiki Nəticə |
|---|---|---|---|---|
| 1 | **Boş siyahı** | `[]` | Xətasız boş nəticə, 0 addım | **PASS** (3 alqoritm + axtarış) |
| 2 | **Tək element** | `[49.99]` | Eyni element qorunur | **PASS** |
| 3 | **Təkrarlanan qiymətlər (Sabitlik)** | 5 ədəd `$29.99` (reytinq `4.9→3.2`) | Insertion=Sabit, Merge=Sabit, Quick=Qeyri-sabit | **PASS** (təsdiqləndi) |
| 4 | **Mənfi və sıfır dəyərlər** | `[-100, -15.5, -0.01, 0, 0, 12]` | Dəqiq artan sıra + sabit `0.0` sırası | **PASS** |
| 5 | **Artıq sıralanmış (Artan)** | `N = 50` artan | Insertion Sort cəmi `49` (`N-1`) müqayisə | **PASS** (`49` müqayisə) |
| 6 | **Tərs sıralanmış (Azalan)** | `N = 50` azalan | Insertion Sort `1225` (`N(N-1)/2`) müqayisə | **PASS** (`1225` müqayisə) |
| 7 | **Qiymət aralığı sərhədləri** | Eyni qiymət sərhədləri, boş/tərs aralıq | Bütün `$20.0` elementlər tapılır, sərhəd xaricində `[]` | **PASS** |
| 8 | **Real 1 500 məhsul kataloqu** | `data/products.json` (DummyJSON) | Düzgün sıralama + Binary `21` addım vs Linear `1500` | **PASS** |

---

## 4. Nəzəri və Empirik Performans Analizi (2.0 bal)

### 4.1 Sistem Məlumatları (Məcburi)

| Parametr | Dəyər |
|---|---|
| **Computer Model** | Lenovo LOQ 15IAX9 (83GS) |
| **CPU** | 12th Gen Intel Core i5-12450HX |
| **RAM** | 24 GB (23.78 GB istifadəyə yararlı) |
| **GPU** | NVIDIA GeForce RTX 3050 6GB Laptop GPU |
| **Operating System** | Microsoft Windows 11 Pro (Build 26300) |
| **Interpreter / Version** | CPython 3.14.7 |
| **IDE** | Antigravity & Visual Studio Code (VS Code) |
| **Screen Resolution** | 1920 × 1080 |
| **Storage Type** | WD PC SN5000S 512GB NVMe SSD |
| **Power Mode** | Plugged in / Balanced |

*Sistem parametrlərinin təsiri:* Python interpretator tək axınlı (single-threaded) işlədiyi üçün ölçülən ms nəticələri birbaşa i5-12450HX prosessorunun tək nüvə (single-core) tezliyindən və L2/L3 keş yaddaşından asılıdır. 24 GB RAM `N = 1 000 000` lüğət obyektinin (~200–300 MB) swap olmadan operativ yaddaşda saxlanmasına imkan verir.

### 4.2 Real Məhsul Kataloqu Üzrə Empirik Nəticələr (`N = 1 500`, DummyJSON)

| Giriş Növü | Alqoritm | Vaxt (ms) | Müqayisələr | Yazmalar / Swap | Cəmi Addım | Peak RAM (KB) | Sabitlik |
|---|---|---:|---:|---:|---:|---:|---|
| **Random** | Insertion Sort | 166.53 | 539 014 | 539 012 | 1 078 026 | 12.16 | **Bəli** |
| **Random** | Merge Sort | 15.13 | 13 668 | 15 952 | 29 620 | 24.30 | **Bəli** |
| **Random** | Quick Sort | 7.09 | 21 535 | 8 946 | 30 481 | 12.68 | **Xeyr** |
| **Ascending** | Insertion Sort | **0.49** | 1 499 | 1 499 | 2 998 | 12.16 | **Bəli** |
| **Ascending** | Merge Sort | 21.30 | 8 288 | 15 952 | 24 240 | 24.30 | **Bəli** |
| **Ascending** | Quick Sort | 4.21 | 19 326 | 1 500 | 20 826 | 12.68 | **Xeyr** |
| **Descending** | Insertion Sort | 311.48 | 1 115 595 | 1 115 592 | 2 231 187 | 12.16 | **Bəli** |
| **Descending** | Merge Sort | 19.29 | 8 449 | 15 952 | 24 401 | 24.30 | **Bəli** |
| **Descending** | Quick Sort | 5.32 | 19 327 | 3 000 | 22 327 | 12.68 | **Xeyr** |

![Real Dataset Input Comparison](../screenshots/chart_input_types.svg)

### 4.3 Böyük Miqyas Analizi (`N = 1 000` → `1 000 000`, Təsadüfi vs Artan vs Azalan)

| N | Giriş | Insertion Sort | Merge Sort | Quick Sort (Hoare) | Qeyd |
|---:|---|---:|---:|---:|---|
| 1 000 | Random | 292.61 ms (502K addım) | 17.16 ms (18.7K) | 3.58 ms (18.8K) | O(N log N) 17x–80x sürətli |
| 10 000 | Random | 7.86 s (50.2M addım) | 61.57 ms (254K) | 50.02 ms (246K) | 10x böyümə → Insertion ~100x artdı |
| 100 000 | Random | ~13.1 dəq* (5.0B addım) | 701.96 ms (3.21M) | 567.41 ms (3.18M) | Insertion praktik olaraq dayandı |
| **1 000 000** | **Random** | **~21.8 saat*** (500B addım) | **7.81 s** (38.6M) | **6.99 s** (38.2M) | Merge/Quick 1M məhsulu ~7 san-ə sıraladı |
| **1 000 000** | **Ascending** | **123.71 ms** (2.0M addım) | **4.50 s** (30.0M) | **2.34 s** (21.0M) | Insertion `Ω(N)` rekord sürət! |
| **1 000 000** | **Descending** | **~24.5 saat*** (1.0T addım) | **4.33 s** (29.8M) | **2.23 s** (22.0M) | Insertion `O(N²)` ən pis hal |

*\* `N ≥ 100 000` üçün təsadüfi/azalan Insertion Sort `N = 10 000` ölçümündən dəqiq `O(N²)` miqyaslanması ilə hesablanmışdır; artan `N = 1 000 000` isə real icra edilmişdir.*

![Million Scale Chart](../screenshots/chart_million_scale.svg)

### 4.4 Quick Sort Pivot Tələsi (Artan Sıralanmış Girişdə)

| N (Artan) | Middle Pivot (Hoare) | Last Pivot (Lomuto) | Yavaşlama |
|---:|---:|---:|---:|
| 500 | 0.51 ms | 14.36 ms | 28x |
| 1 000 | 1.16 ms | 54.62 ms | 47x |
| 2 000 | 2.50 ms | 198.41 ms | 79x |
| 4 000 | 5.29 ms | 853.19 ms | **161x** |

### 4.5 Qiymət Aralığı Axtarışı (`[$500, $520]`, `N = 1 000` → `2 000 000`)

| Kataloq Ölçüsü (N) | Tapılan Məhsul | Binary Search Vaxt | Binary Addım | Linear Scan Vaxt | Linear Addım | Addım Azalması |
|---:|---:|---:|---:|---:|---:|---:|
| 1 000 | 10 | 0.0143 ms | **19** | 0.05 ms | 1 000 | 53x |
| 10 000 | 100 | 0.0221 ms | **26** | 0.47 ms | 10 000 | 385x |
| 100 000 | 1 000 | 0.0412 ms | **33** | 8.96 ms | 100 000 | 3 030x |
| **1 000 000** | 10 005 | **0.1545 ms** | **40** | 52.05 ms | 1 000 000 | **25 000x** |
| **2 000 000** | 20 010 | **0.1750 ms** | **42** | 124.07 ms | 2 000 000 | **47 619x** |

![Range Search Chart](../screenshots/chart_range_search.svg)

### 4.6 İnteraktiv Veb-Vizuallaşdırıcı (`index.html`)
`index.html` faylını istənilən brauzerdə açmaqla (server tələb etmir) üç moduldan istifadə etmək mümkündür:
1. **Marketplace (1 500 real məhsul):** Canlı çeşidləmə, üst telemetriya paneli, `$29.99` bərabər-qiymət sabitlik sübutu və Binary Range Search.
2. **VisuAlgo Addım-Addım Vizuallaşdırıcı:** Real məhsullar üzərində `Prev / Play / Next / 0.5x / 1x / 2x / 4x` idarəetməsi və paralel aktiv Python kod sətri.
3. **Edge Cases & 1M+ Scale Lab:** Bütün 6+ kənar halın canlı testi və `10 → 10 000 000` böyümə + `1 000 000` elementdə 20 addımlıq Binary Search simulyatoru.

---

## 5. Texniki Refleksiya və AI Şəffaflıq Bəyanatı (2.0 bal)

### 5.1 Texniki Refleksiya (1.0 bal)
**Qarşılaşılan əsas problemlər və həlləri:**
1. **Quick Sort-da rekursiya və təkrar açar problemi:** İlkin klassik son-element pivotlu Lomuto implementasiyası artıq sıralanmış `N ≥ 1 000` massivdə həm `O(N²)` davranış göstərdi, həm də Python-un standart `1000` rekursiya limitini aşaraq `RecursionError` verdi. Həll olaraq iterativ `stack` + orta pivotlu **Hoare bölməsi** tətbiq edildi; bu, həm `N = 1 000 000` ölçüsündə sabit `O(N log N)` sürət (6.99 s) verdi, həm də Quick Sort-un qeyri-sabitliyini real göstərdi.
2. **Insertion Sort-un `N ≥ 100 000` məhdudiyyəti:** Təsadüfi 10 000 elementdə 7.86 s çəkən `O(N²)` alqoritmi 1 000 000 elementdə ~21.8 saat tələb edir. Buna görə benchmark skriptində artan `1 000 000` real ölçüldü (`123.7 ms`), təsadüfi/azalan 100K və 1M isə riyazi `O(N²)` əmsalı ilə proqnozlaşdırılaraq aydın işarələndi.
3. **Brauzerdə `file://` CORS məhdudiyyəti:** `index.html` faylını birbaşa klikləyib açdıqda `fetch("data/products.json")` brauzer təhlükəsizliyi (CORS) səbəbindən bloklanır. Həll olaraq Python skripti verilənləri həm `products.json`, həm də `products.js` (`window.PRODUCTS_DATA`) formatında ixrac edir.

**Sistemin `N > 10^7` (10 milyon+) məhsul üçün optimallaşdırılması:**
- **Hibrid Çeşidləmə (Timsort / Introsort):** Kiçik alt-massivlər (`N ≤ 32`) üçün Insertion Sort, böyük hissələr üçün Merge Sort birləşdirilməsi (Timsort) real qismən sıralı e-ticarət datasında ən yüksək sabit performansı verir.
- **Verilənlər Bazası B+ Tree İndeksləri:** Hər sorğuda 10M məhsulu RAM-da çeşidləmək əvəzinə PostgreSQL/MySQL-də `(price, rating DESC)` üzrə kompozit **B+ Tree indeksi** saxlanılsa, qiymət aralığı sorğuları `O(log N + k)` müddətdə diskdən birbaşa oxunar.
- **External Merge Sort & Paralelizm:** RAM-a sığmayan verilənlər hissələrə (chunks) bölünüb paralel nüvələrdə çeşidlənərək k-way merge (Min-Heap) ilə birləşdirilər, hesablamalar isə Python əvəzinə C/C++/Rust/NumPy qatında icra olunar.

### 5.2 AI Şəffaflıq Bəyanatı (1.0 bal)
- **Tool:** Google Gemini (Antigravity daxilində)
- **IDE:** Antigravity və Visual Studio Code (VS Code)
- **External API:** DummyJSON Public REST API (`https://dummyjson.com/products?limit=0`)
- **Purpose:** Sorting alqoritmlərinin psevdokod və Python implementasiyasının öyrənilməsi; public API-dən real məhsul datasetinin alınaraq alqoritmlərin burada tətbiqi; HTML, CSS və JavaScript ilə sadə marketplace, VisuAlgo tipli addım-addım (irəli/geriyə/2x) və 1 milyon məhsul vizuallaşdırmasının hazırlanması; unit/edge case və benchmark testlərinin yazılması.
- **Used Sections:** `src/`, `web/`, `index.html`, `tests/`, `benchmarks/`, `report/` (ətraflı sorğular: `docs/ai_declaration.md`).

---

## 6. İstinadlar
1. Mark Allen Weiss, *Data Structures and Algorithm Analysis in C++* (4th Edition), Pearson.
2. Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein, *Introduction to Algorithms (CLRS)*, 4th Edition, MIT Press.
3. Michael T. Goodrich, Roberto Tamassia, Michael H. Goldwasser, *Data Structures and Algorithms in Python*, Wiley.
4. DummyJSON Public Products API — https://dummyjson.com/products
5. VisuAlgo Sorting Visualization Reference — https://visualgo.net/en/sorting
