import csv
import json
import math
import os
import random
import sys
import time
import tracemalloc

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(BASE_DIR, "src"))

from search import linear_search_price_range, search_price_range
from sorting import check_stability, insertion_sort, is_sorted_by_price, merge_sort, quick_sort


def generate_synthetic_products(n, order_type):
    rng = random.Random(100 + n)
    if order_type == "ascending":
        return [{"id": i, "price": round(1.0 + (i * 0.5), 2), "rating": 4.0} for i in range(n)]
    if order_type == "descending":
        return [{"id": i, "price": round(1.0 + ((n - i) * 0.5), 2), "rating": 4.0} for i in range(n)]
    return [{"id": i, "price": round(rng.uniform(1.0, 2000.0), 2), "rating": round(rng.uniform(2.5, 5.0), 2)} for i in range(n)]


def measure_sort(func, data, track_memory=False):
    if track_memory:
        tracemalloc.start()
    start = time.perf_counter()
    sorted_items, stats = func(data)
    elapsed_ms = (time.perf_counter() - start) * 1000.0
    peak_kb = 0.0
    if track_memory:
        _, peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        peak_kb = round(peak / 1024.0, 2)

    valid = is_sorted_by_price(sorted_items)
    stable = check_stability(data, sorted_items) if len(data) <= 20000 else None

    return {
        "time_ms": round(elapsed_ms, 3),
        "time_sec": round(elapsed_ms / 1000.0, 6),
        "comparisons": stats["comparisons"],
        "writes": stats["writes"],
        "steps": stats["steps"],
        "peak_kb": peak_kb,
        "valid": valid,
        "stable": stable,
        "estimated": False
    }


def estimate_quadratic(base_row, base_n, target_n, order_type):
    ratio = target_n / base_n
    ratio_sq = ratio * ratio
    est_ms = round(base_row["time_ms"] * ratio_sq, 2)
    if order_type == "descending":
        comps = target_n * (target_n - 1) // 2
        writes = comps + (target_n - 1)
    else:
        comps = target_n * (target_n - 1) // 4
        writes = comps + (target_n - 1)
    return {
        "time_ms": est_ms,
        "time_sec": round(est_ms / 1000.0, 3),
        "comparisons": comps,
        "writes": writes,
        "steps": comps + writes,
        "peak_kb": round(base_row["peak_kb"] * ratio, 2),
        "valid": True,
        "stable": True,
        "estimated": True
    }


def benchmark_real_dataset():
    data_path = os.path.join(BASE_DIR, "data", "products.json")
    with open(data_path, "r", encoding="utf-8") as f:
        base = json.load(f)

    asc_data, _ = merge_sort(base)
    desc_data = list(reversed(asc_data))
    datasets = {
        "random": base,
        "ascending": asc_data,
        "descending": desc_data
    }

    rows = []
    algorithms = [
        ("Insertion Sort", insertion_sort),
        ("Merge Sort", merge_sort),
        ("Quick Sort", quick_sort)
    ]

    for order_type, data in datasets.items():
        for algo_name, algo_fn in algorithms:
            res = measure_sort(algo_fn, data, track_memory=True)
            rows.append({
                "dataset": "real_1500",
                "n": len(data),
                "order": order_type,
                "algorithm": algo_name,
                **res
            })
            print(f"[Real N={len(data)} | {order_type:10s}] {algo_name:15s} -> {res['time_ms']:8.2f} ms | steps={res['steps']} | stable={res['stable']}")

    return rows


def benchmark_scale():
    sizes = [1000, 10000, 100000, 1000000]
    orders = ["random", "ascending", "descending"]
    rows = []
    insertion_base = {}

    for n in sizes:
        for order_type in orders:
            data = generate_synthetic_products(n, order_type)
            track_mem = n <= 100000

            if n <= 10000 or order_type == "ascending":
                ins_res = measure_sort(insertion_sort, data, track_memory=track_mem)
                if n == 10000 and order_type != "ascending":
                    insertion_base[order_type] = ins_res
            else:
                ins_res = estimate_quadratic(insertion_base[order_type], 10000, n, order_type)

            rows.append({
                "dataset": "synthetic",
                "n": n,
                "order": order_type,
                "algorithm": "Insertion Sort",
                **ins_res
            })
            tag = "EST" if ins_res["estimated"] else "RUN"
            print(f"[{tag} N={n:7d} | {order_type:10s}] Insertion Sort  -> {ins_res['time_ms']:12.2f} ms | steps={ins_res['steps']}")

            mrg_res = measure_sort(merge_sort, data, track_memory=track_mem)
            rows.append({
                "dataset": "synthetic",
                "n": n,
                "order": order_type,
                "algorithm": "Merge Sort",
                **mrg_res
            })
            print(f"[RUN N={n:7d} | {order_type:10s}] Merge Sort      -> {mrg_res['time_ms']:12.2f} ms | steps={mrg_res['steps']}")

            qck_res = measure_sort(quick_sort, data, track_memory=track_mem)
            rows.append({
                "dataset": "synthetic",
                "n": n,
                "order": order_type,
                "algorithm": "Quick Sort",
                **qck_res
            })
            print(f"[RUN N={n:7d} | {order_type:10s}] Quick Sort      -> {qck_res['time_ms']:12.2f} ms | steps={qck_res['steps']}")

    return rows


def benchmark_quick_sort_pivot_trap():
    sizes = [500, 1000, 2000, 4000]
    rows = []
    for n in sizes:
        data = generate_synthetic_products(n, "ascending")
        mid_res = measure_sort(lambda d: quick_sort(d, "middle"), data)
        last_res = measure_sort(lambda d: quick_sort(d, "last"), data)
        rows.append({
            "n": n,
            "middle_pivot_ms": mid_res["time_ms"],
            "middle_pivot_steps": mid_res["steps"],
            "last_pivot_ms": last_res["time_ms"],
            "last_pivot_steps": last_res["steps"]
        })
        print(f"[Pivot Trap N={n:4d} Asc] Middle={mid_res['time_ms']:6.2f} ms vs Last={last_res['time_ms']:8.2f} ms")
    return rows


def benchmark_range_search():
    sizes = [1000, 10000, 100000, 1000000, 2000000]
    rows = []
    for n in sizes:
        sorted_data = [{"id": i, "price": round(1.0 + (i * (1999.0 / n)), 4)} for i in range(n)]
        min_p = 500.0
        max_p = 520.0

        t0 = time.perf_counter()
        bin_items, bin_stats = search_price_range(sorted_data, min_p, max_p)
        bin_ms = (time.perf_counter() - t0) * 1000.0

        t1 = time.perf_counter()
        lin_items, lin_stats = linear_search_price_range(sorted_data, min_p, max_p)
        lin_ms = (time.perf_counter() - t1) * 1000.0

        assert len(bin_items) == len(lin_items)
        rows.append({
            "n": n,
            "min_price": min_p,
            "max_price": max_p,
            "found_count": len(bin_items),
            "binary_time_ms": round(bin_ms, 4),
            "binary_steps": bin_stats["steps"],
            "linear_time_ms": round(lin_ms, 4),
            "linear_steps": lin_stats["steps"],
            "theoretical_log2": round(math.log2(n), 2)
        })
        print(f"[Range Search N={n:7d}] Binary={bin_ms:7.4f} ms ({bin_stats['steps']} steps) | Linear={lin_ms:8.2f} ms ({lin_stats['steps']} steps) | found={len(bin_items)}")

    return rows


def save_results(payload):
    out_dir = os.path.join(BASE_DIR, "test_results")
    data_dir = os.path.join(BASE_DIR, "data")
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(data_dir, exist_ok=True)

    json_path = os.path.join(out_dir, "benchmark_results.json")
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    csv_path = os.path.join(out_dir, "benchmark_results.csv")
    fieldnames = [
        "dataset", "n", "order", "algorithm", "time_ms", "time_sec",
        "comparisons", "writes", "steps", "peak_kb", "valid", "stable", "estimated"
    ]
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in payload["real_dataset"] + payload["scale_sort"]:
            writer.writerow(row)

    js_path = os.path.join(data_dir, "benchmark_data.js")
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("window.BENCHMARK_DATA = ")
        json.dump(payload, f)
        f.write(";\n")


def main():
    print("=== 1. Real Marketplace Dataset (N=1500) ===")
    real_rows = benchmark_real_dataset()
    print("\n=== 2. Large-Scale Sorting Benchmark (N=1,000 .. 1,000,000) ===")
    scale_rows = benchmark_scale()
    print("\n=== 3. Quick Sort Pivot Comparison on Ascending Input ===")
    pivot_rows = benchmark_quick_sort_pivot_trap()
    print("\n=== 4. Million-Scale Price Range Search (N=1,000 .. 2,000,000) ===")
    search_rows = benchmark_range_search()

    payload = {
        "hardware": {
            "model": "Lenovo LOQ 15IAX9 (83GS)",
            "cpu": "12th Gen Intel Core i5-12450HX",
            "ram": "24 GB",
            "gpu": "NVIDIA GeForce RTX 3050 6GB Laptop GPU",
            "os": "Windows 11 Pro",
            "python": sys.version.split()[0],
            "storage": "WD PC SN5000S 512GB NVMe SSD",
            "resolution": "1920x1080"
        },
        "real_dataset": real_rows,
        "scale_sort": scale_rows,
        "pivot_trap": pivot_rows,
        "range_search": search_rows
    }
    save_results(payload)
    print("\nSaved benchmark_results.json, benchmark_results.csv, and data/benchmark_data.js")


if __name__ == "__main__":
    main()
