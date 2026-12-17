# Süni İntellektdən İstifadə və Şəffaflıq Bəyanatı (AI Usage Declaration)

- **Tool:** Google Gemini və Antigravity
- **Manual Coding IDE:** Visual Studio Code (VS Code)
- **Language Choice:** Python (sintaksisinin sadəliyi və oxunaqlılığı səbəbilə)
- **External Data Source:** DummyJSON Public REST API (`https://dummyjson.com/products?limit=0`)
- **Purpose:**
  1. Əvvəlcə **Google Gemini** vasitəsilə çeşidləmə alqoritmlərinin (**Insertion Sort**, **Merge Sort**, **Quick Sort**) psevdokodlarını öyrənmək.
  2. Alqoritmləri öyrənmə prosesini sürətləndirmək məqsədilə onları real məhsul kataloqu üzərində addım-addım vizuallaşdırmaq fikrini həyata keçirmək.
  3. Çeşidləmə və axtarış alqoritmlərinin özünü hazır kitabxanalardan (`sorted()`, `.sort()`, `bisect`) istifadə etmədən **VS Code** mühitində əl ilə kodlaşdırmaq.
  4. **Antigravity** mühitində interaktiv veb-interfeysin (`Open.html` — Real Listing Visualizer, VisuAlgo Bars, Real Code Visualizer, filtr boru kəməri və daxili hesabat bölməsi), DummyJSON API skriptinin və 1M–2M benchmark/test skriptlərinin hazırlanması.
- **Used Sections:**
  - Psevdokod öyrənilməsi: Google Gemini
  - Əl ilə alqoritm kodlaşdırılması (VS Code): `src/sorting.py`, `src/search.py`
  - Vizuallaşdırıcı, API dataset, test və benchmark qatı (Antigravity): `Open.html`, `web/style.css`, `web/app.js`, `src/fetch_dataset.py`, `tests/test_edge_cases.py`, `benchmarks/benchmark.py`, `report/`
