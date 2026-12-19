# Laboratoriya İşi №1: Singly Linked List-in reallaşdırılması və tətbiqi

## Məlumat

- **Ad, Soyad:** Səid Saruxanov
- **Qrup:** KOM25
- **Fənn:** Verilənlər Strukturları və Alqoritmlər (VSA)
- **Mövzu:** Singly Linked List (Biristiqamətli Əlaqəli Siyahı)

---

## Yerinə Yetirilmiş Tapşırıqlar (Funksiyalar)

Proqram daxilində biristiqamətli əlaqəli siyahı üzərində aşağıdakı əsas əməliyyatlar və funksiyalar reallaşdırılmışdır:

1. **`create(int data)`** — Yeni bir düyün (`Node`) yaradır, daxilinə verilmiş dəyəri mənimsədir və `next` göstəricisini `NULL` təyin edir.
2. **`insertBeginning(Node *&head, int data)`** — Siyahının əvvəlinə yeni element əlavə edir.
3. **`insertEnd(Node *&head, int data)`** — Siyahının sonuna yeni element əlavə edir.
4. **`insertAt(Node *head, int key, int data)`** — Göstərilən `key` dəyərinə malik düyündən dərhal sonra yeni element əlavə edir.
5. **`deleteNode(Node *&head, int data)`** — Siyahıdan göstərilən dəyərə malik düyünü axtarıb silir və dinamik yaddaşı azad edir (`delete`).
6. **`search(Node *head, int search)`** — Verilmiş dəyərin siyahıda mövcud olub-olmadığını yoxlayır (`true` / `false` qaytarır).
7. **`reverselist(Node *&head)`** — Siyahının istiqamətini tərsinə çevirir (pointer-lərin istiqamətini dəyişərək).
8. **`len(Node *head, int data)`** — Siyahıdakı elementlərin (düyünlərin) ümumi sayını hesablayır.
9. **`findMaxMin(Node *head, int &max, int &min)`** — Siyahıdakı ən böyük və ən kiçik elementləri müəyyən edir.
10. **Siyahının çap edilməsi (`print` dövrü)** — `head` düyünündən başlayaraq sona qədər bütün elementlərin dəyərlərini ekrana çıxarır.


## İcra Təlimatı

### Üsul 1: G++ (MinGW) vasitəsilə birbaşa kompilyasiya

Terminalda layihə qovluğuna daxil olaraq aşağıdakı əmrləri icra edin:

```bash
# Kompilyasiya
g++ -std=c++20 src/linkedlist.cpp -o bin/linkedlist.exe

# İcra etmə
./bin/linkedlist.exe
```

### Üsul 2: CMake vasitəsilə qurulma

Layihədə `CMakeLists.txt` mövcud olduğu üçün CMake vasitəsilə də qura bilərsiniz:

```bash
# Build qovluğu yaratmaq və konfiqurasiya etmək
cmake -B build -G "MinGW Makefiles"

# Kompilyasiya
cmake --build build

# İcra etmə
./bin/linkedlist.exe
```
