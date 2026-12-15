# Süni İntellektdən İstifadə və Şəffaflıq Bəyanatı (AI Usage Declaration)

Bu layihənin (**VSA Mini-Case — Variant B: E-Ticarət Platformasında Məhsul Axtarışı və Çeşidləmə Mühərriki**) hazırlanması zamanı süni intellekt alətlərindən və xarici verilənlər mənbələrindən aşağıda göstərilən mərhələlərdə şəffaf şəkildə istifadə olunmuşdur.

## AI Usage Declaration (Qarabağ Universiteti Şablonu)

- **Tool:** Google Gemini (Antigravity mühiti daxilində)
- **Development Environment (IDE):** Antigravity və Visual Studio Code (VS Code)
- **External Data Source:** DummyJSON Public REST API (`https://dummyjson.com/products?limit=0`)
- **Purpose:**
  1. Çeşidləmə alqoritmlərinin (**Insertion Sort**, **Merge Sort**, **Quick Sort**) və **Binary Search** qiymət aralığı axtarışının psevdokod və Python dilində sıfırdan (hazır kitabxanalar olmadan) yazılmasının öyrənilməsi və tətbiqi.
  2. İctimai API (`DummyJSON`) və xarici verilənlər mənbəyindən real məhsul verilənlərinin əldə edilməsi, 1 500 məhsulluq lokal kataloqun qurulması və alqoritmlərin real məlumatlar üzərində sınaqdan keçirilməsi.
  3. Sadə e-ticarət veb-interfeysinin, VisuAlgo tipli addım-addım (irəli/geriyə, 0.5x–4x sürətli, aktiv kod sətirli) və 1 000 000+ məhsul miqyası vizuallaşdırmasının **HTML, CSS və JavaScript** kodlarının yazılması.
  4. Kənar halların (Unit & Edge Cases) və 1–2 milyon elementlik performans ölçmə (benchmark) skriptlərinin hazırlanması, qrafiklərin və hesabat strukturunun tərtibi.
- **Used Sections:**
  - `src/sorting.py`, `src/search.py` (alqoritmlərin öyrənilməsi və strukturlaşdırılması)
  - `src/fetch_dataset.py`, `data/products.json`, `data/products.js` (API verilənlərinin alınması)
  - `index.html`, `web/style.css`, `web/app.js` (HTML/CSS/JS vizuallaşdırma və marketplace interfeysi)
  - `tests/test_edge_cases.py`, `benchmarks/benchmark.py`, `benchmarks/generate_charts.py` (test və ölçmələr)
  - `report/report.md`, `report/report.pdf` (nəticələrin sənədləşdirilməsi)

## İstifadə Olunan Əsas Sorğular (Prompts)

1. **Alqoritmlərin öyrənilməsi:** *"Insertion Sort, Merge Sort və Quick Sort alqoritmlərinin psevdokodunu və Python-da hazır sort funksiyaları olmadan necə yazıldığını izah et. Sabitlik (stability) niyə Merge Sort-da qorunur, Quick Sort-da isə pozulur?"*
2. **Real məhsul verilənləri (API):** *"DummyJSON public API-dən real məhsulları çəkib 1500 məhsulluq e-ticarət dataset-i yaradan sadə Python skripti hazırla; eyni qiymətli, fərqli reytinqli məhsullar da olsun ki, sabitliyi yoxlaya bilək."*
3. **İnteraktiv HTML/CSS Marketplace və VisuAlgo vizuallaşdırması:** *"HTML, CSS və sadə JavaScript ilə server tələb etməyən marketplace və VisuAlgo tipli addım-addım sorting vizuallaşdırıcısı yaz; üst paneldə Big-O, ms, addım sayı və sabitlik görünsün, geriyə/irəli və 2x sürət idarəsi olsun."*
4. **1 000 000+ məhsul testi və sənədləşdirmə:** *"1 000-dən 1 000 000-a qədər məhsul üçün təsadüfi, artan və azalan girişlərdə icra müddətini və 2 milyon məhsulda ikili axtarış addımlarını ölçən benchmark skripti yaz və nəticələri HTML səhifədə addım-addım göstər."*

## Müdafiəyə Hazırlıq Bəyanatı

Bütün mənbə kodları (**Antigravity** və **VS Code** mühitində) sadə, mürəkkəb siniflər və giriş modifikatorları olmadan, oxunaqlı funksiyalar şəklində yazılmışdır. Tələbə hər bir çeşidləmə və axtarış funksiyasının işləmə məntiqini, sabitlik mexanizmini və mürəkkəblik hesablamalarını şifahi şəkildə izah etməyə hazırdır.
