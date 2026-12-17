# VSA Mini-Case — E-Ticarət Məhsul Axtarışı və Çeşidləmə Mühərriki (Variant B)

**Qarabağ Universiteti · Mühəndislik Fakültəsi · Verilənlərin Strukturu və Alqoritmlər**  
**Tələbə:** Səid Saruxanov (KOM25) · **Müəllim:** Şamil Hümbətov

**ShopSort** — çeşidləmə alqoritmlərini öyrənmə prosesini sürətləndirmək məqsədilə yaradılmış interaktiv e-ticarət və alqoritm laboratoriyasıdır. Layihədə **Insertion Sort**, **Merge Sort**, **Quick Sort** və **İkili Qiymət Aralığı Axtarışı (Binary Search)** heç bir hazır kitabxanadan (`sorted()`, `.sort()`, `bisect`, `heapq`) istifadə olunmadan sıfırdan reallaşdırılmış, 1 500 real məhsul (DummyJSON Public API) və **1 000 000–2 000 000** məhsulluq test dəstləri üzərində müqayisə edilmişdir.

---

## Sürətli Başlanğıc (Server Tələb Etmir)

1. **İnteraktiv Vizuallaşdırıcı və Mağazanı Açın:**
   - [`Open.html`](Open.html) faylına iki dəfə klikləyərək birbaşa Chrome, Edge və ya Firefox brauzerində açın.
   - **3 bölmədən** istifadə edin:
     1. **Vizuallaşdırıcı və Mağaza:** 1 500 real məhsulu qiymət aralığı, kateqoriya, minimum reytinq, ad və giriş sırasına görə filtrləyin; eyni filtrlənmiş siyahını **Insertion Sort**, **Merge Sort** və **Quick Sort** ilə canlı çeşidləyin; **Real Kartlar** (və ya **Sütunlar**) rejimini **Real Python Kodu** (`src/sorting.py`) ilə addım-addım (`Başlanğıc / Geri / Oynat / İrəli`, `0.5x–4x`, `Space` / `←` / `→` / `R`) izləyin.
     2. **1M Miqyas və Testlər:** 6+ kənar hal testini görün (`İzlə` düyməsi ilə əsas ekranda təkrar oynadın), **10 → 10 000 000** çeşidləmə artımını və **1 000 000 məhsulda 20 addımlıq İkili Axtarışı** addım-addım izləyin.
     3. **Hesabat və İzah:** Tətbiqin məqsədi, kataloq/filtr işləmə prinsipi, 3 alqoritmin izahı, AI bəyanatı və tam PDF hesabat keçidi.

2. **Python Testlərini və Benchmark Skriptlərini İcra Edin (Yalnız Standart Kitabxana):**
```powershell
python tests/test_edge_cases.py
python benchmarks/benchmark.py
python benchmarks/generate_charts.py
```

3. **Məhsul Kataloqunu API-dən Yeniləmək (istəyə bağlı — data artıq `data/` qovluğunda hazırdır):**
```powershell
python src/fetch_dataset.py
```

---

## İnterfeys Ekran Görüntüləri

### 1. Real Kartlar + Real Python Kodu Vizuallaşdırıcısı (1 500 Məhsul)
![Əsas Ekran](screenshots/ui_marketplace.png)

### 2. Qiymət Aralığı ($20–$60) Filtrlənmiş Merge Sort və Canlı Müqayisələr
![Filtrlənmiş Merge Sort](screenshots/ui_visualizer.png)

### 3. 1 000 000 Məhsulda 20 Addımlıq İkili Axtarış Simulyatoru
![1M İkili Axtarış](screenshots/ui_scale_search.png)

---

## Əsas Ölçmə Nəticələri (Python 3.14.7 · Intel i5-12450HX · 24 GB RAM)

| Ölçü (N) | Giriş Sırası | Insertion Sort (Sabit) | Merge Sort (Sabit) | Quick Sort (Qeyri-sabit) |
|---:|---|---:|---:|---:|
| 1 500 (Real) | Təsadüfi | 166.53 ms | 15.13 ms | 7.09 ms |
| 1 500 (Real) | Artan | **0.49 ms** | 21.30 ms | 4.21 ms |
| 1 500 (Real) | Azalan | 311.48 ms | 19.29 ms | 5.32 ms |
| 1 000 000 | Təsadüfi | ~21.8 saat (proqnoz O(N²)) | **7.81 san** (38.6M addım) | **6.99 san** (38.2M addım) |
| 1 000 000 | Artan | **123.71 ms** (2.0M addım) | 4.50 san | 2.34 san |

### Qiymət Aralığı Axtarışı (`[$500, $520]` — Sıralanmış Kataloqda)

| Kataloq Ölçüsü (N) | İkili Axtarış (`O(log N)`) | Xətti Axtarış (`O(N)`) | Addım Azalması |
|---:|---:|---:|---:|
| 1 000 | 0.0143 ms (**19 addım**) | 0.05 ms (1 000 addım) | 53x |
| 100 000 | 0.0412 ms (**33 addım**) | 8.96 ms (100 000 addım) | 3 030x |
| 1 000 000 | 0.1545 ms (**40 addım**) | 52.05 ms (1 000 000 addım) | **25 000x** |
| 2 000 000 | 0.1750 ms (**42 addım**) | 124.07 ms (2 000 000 addım) | **47 619x** |

---

## Repozitoriya Strukturu

```text
vsa_minicase/
├── Open.html                   # Server tələb etməyən Mağaza, Real Kartlar/Kod vizuallaşdırıcısı və Hesabat
├── web/
│   ├── style.css               # Dark-mode interfeys stilləri
│   └── app.js                  # Sıfırdan JS çeşidləmə/axtarış və addım-addım oynadıcı
├── src/
│   ├── fetch_dataset.py        # DummyJSON API-dən 1 500 real məhsul kataloqu yaradır
│   ├── sorting.py              # Python Insertion, Merge, Quick Sort və sabitlik yoxlaması
│   └── search.py               # Python İkili Axtarış, Xətti Axtarış və kombinə olunmuş filtr
├── tests/
│   └── test_edge_cases.py      # 8 vahid və kənar hal testi (8/8 KEÇDİ)
├── benchmarks/
│   ├── benchmark.py            # N = 1 000 .. 2 000 000 performans və yaddaş ölçmələri
│   └── generate_charts.py      # Empirik nəticələrdən SVG qrafiklər yaradır
├── data/                       # products.json, products.js, benchmark_data.js
├── test_results/               # edge_cases_output.txt, benchmark_results.json/.csv
├── screenshots/                # SVG qrafiklər və UI ekran görüntüləri
├── report/
│   ├── report.pdf              # 5 səhifəlik Qarabağ Universiteti şablonunda PDF hesabat
│   ├── report.md               # Hesabatın Markdown mətni
│   └── report.html             # Hesabatın çap üçün HTML mənbəyi
└── docs/
    └── ai_declaration.md       # Süni intellektdən istifadə və şəffaflıq bəyanatı
```

---

## Sənədləşdirmə və Süni İntellekt Bəyanatı

- **Tam 5 Səhifəlik PDF Hesabat:** [`report/report.pdf`](report/report.pdf)
- **Hesabat (Markdown):** [`report/report.md`](report/report.md)
- **Süni İntellekt Şəffaflıq Bəyanatı:** [`docs/ai_declaration.md`](docs/ai_declaration.md)
  - Sintaksisinin sadəliyinə görə **Python** seçilmişdir.
  - Alqoritmlərin psevdokodları əvvəlcə **Google Gemini** vasitəsilə öyrənilmiş, çeşidləmə alqoritmləri **VS Code**-da əl ilə kodlaşdırılmış, öyrənmə prosesini sürətləndirmək üçün interaktiv vizuallaşdırıcı və benchmark qatı isə **Antigravity** mühitində hazırlanmışdır.
