# Mini-Case Hesabatı — ShopSort (Variant B)

**Azərbaycan Respublikası Elm və Təhsil Nazirliyi**  
**Qarabağ Universiteti — Mühəndislik Fakültəsi**  
**Fənn:** Verilənlərin Strukturu və alqoritmlər  
**Tələbə:** Səid Saruxanov (Qrup: KOM25)  
**Müəllim:** Şamil Hümbətov  
**Tarix:** 17 dekabr 2026  
**GitHub:** https://github.com/srxnvseid/vsa_minicase  

---

## 1. Başlıq və Məqsədlər
**Başlıq:** E-Ticarət Platformasında Məhsul Axtarışı, Filtrləmə və Çeşidləmə Mühərriki (ShopSort).

Bu layihəni yaratmaqda əsas məqsədim çeşidləmə alqoritmlərini sadəcə nəzəri düstur və ya konsol çıxışı kimi deyil, real məhsul kataloqu üzərində **vizual olaraq** görmək və bununla da alqoritmləri öyrənmə prosesimi sürətləndirmək olmuşdur. Proqramlaşdırma dili olaraq **Python** seçdim, çünki sintaksisi sadə və oxunaqlıdır.

İşə əvvəlcə **Google Gemini** vasitəsilə Insertion Sort, Merge Sort və Quick Sort alqoritmlərinin psevdokodlarını öyrənməklə başladım. Daha sonra çeşidləmə alqoritmlərini hazır kitabxanalar (`sorted()`, `.sort()`, `bisect`) olmadan **VS Code** mühitində özüm əl ilə kodlaşdırdım, tətbiqin interaktiv veb-vizuallaşdırma hissəsini (`Open.html`), API yükləyicisini və benchmark skriptlərini isə **Antigravity** mühitində hazırladım.

## 2. Problemin Təhlili və Listing Sisteminin İşləməsi
- **Real verilənlər (`src/fetch_dataset.py`):** DummyJSON Public API-dən 194 real məhsul götürülür və eyni qiymətli (`$29.99`), fərqli reytinqli variantlarla 1 500 məhsulluq lokal baza (`data/products.json`, `data/products.js`) qurulur.
- **Filtrləmə boru kəməri:** `Open.html` səhifəsində qiymət aralığı (`Min–Max` və ya `$10–$50`, `$20–$60`, `$50–$250`), kateqoriya, minimum reytinq, ad axtarışı və giriş sırası (`Random / Ascending / Descending`) seçilir. `src/search.py`-dəki `filter_products` və `search_price_range` (Binary Search) aktiv məhsul dəstini ayırır.
- **3 alqoritmə birbaşa tətbiq:** Eyni filtrlənmiş məhsul dəsti dərhal Insertion Sort, Merge Sort və Quick Sort alqoritmlərinə ötürülür; icra müddəti (ms), qiymət müqayisələrinin sayı, yazmalar və sabitlik canlı ölçülür.
- **Real Listing + Real Code Visualizer:** Məhsullar həm canlı hərəkət edən real listing kartları (`Real Listings`), həm sütun qrafiki (`Bars`) kimi göstərilir; sağ tərəfdə isə `src/sorting.py` real Python kodu addım-addım işıqlanır.

## 3. Çeşidləmə Alqoritmləri
- **Insertion Sort (`Ω(N)` / `O(N²)` · `O(1)` yaddaş · Sabit):** Hər növbəti `key` məhsulunu sol tərəfdəki sıralı hissədə düzgün yerə daxil edir; ciddi `>` şərti bərabər qiymətlərin sırasını qoruyur.
- **Merge Sort (`Θ(N log N)` · `O(N)` yaddaş · Sabit):** Siyahını yarıya bölüb vahid `buffer` ilə `<=` şərti əsasında sabit birləşdirir — e-ticarət üçün əsas tövsiyədir.
- **Quick Sort (`Θ(N log N)` / `O(N²)` · `O(log N)` yaddaş · Qeyri-sabit):** İterativ `stack` və orta pivotlu Hoare bölməsi ilə sürətli yerində işləyir, lakin uzaq yerdəyişmələr bərabər qiymətli məhsulların sırasını poza bilir.

## 4. Testlər (8/8 PASS) və Empirik Nəticələr
- **Sistem:** Lenovo LOQ 15IAX9 (83GS) · Intel Core i5-12450HX · 24 GB RAM · RTX 3050 6GB · Windows 11 Pro · CPython 3.14.7 · VS Code & Antigravity.
- **Real 1 500 məhsul (Random):** Insertion `166.53 ms` (539K müqayisə, Sabit), Merge `15.13 ms` (13.7K müqayisə, Sabit), Quick `7.09 ms` (21.5K müqayisə, Qeyri-sabit).
- **1 000 000 məhsul (Random):** Merge `7.81 s`, Quick `6.99 s`, Insertion `~21.8 saat` (proqnoz); **1 000 000 (Ascending):** Insertion `123.71 ms`.
- **Qiymət aralığı axtarışı (2 000 000 məhsul):** Binary Search `0.1750 ms` (**42 addım**) vs Linear Scan `124.07 ms` (`2 000 000 addım`).

## 5. AI Şəffaflıq Bəyanatı
- **Tool:** Google Gemini və Antigravity · **Manual Coding IDE:** VS Code · **Language:** Python.
- Ətraflı bəyanat: `docs/ai_declaration.md` və tam 5 səhifəlik PDF hesabat: `report/report.pdf`.
