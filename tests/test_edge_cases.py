import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(BASE_DIR, "src"))

from search import linear_search_price_range, search_price_range
from sorting import check_stability, insertion_sort, is_sorted_by_price, merge_sort, quick_sort


def make_item(item_id, price, rating=4.0, title="Item"):
    return {
        "id": item_id,
        "title": f"{title} {item_id}",
        "price": price,
        "rating": rating,
        "category": "test"
    }


def run_all_algorithms(data):
    ins_res, ins_stats = insertion_sort(data)
    mrg_res, mrg_stats = merge_sort(data)
    qck_res, qck_stats = quick_sort(data)
    return [
        ("Insertion Sort", ins_res, ins_stats),
        ("Merge Sort", mrg_res, mrg_stats),
        ("Quick Sort", qck_res, qck_stats)
    ]


def test_empty_list():
    data = []
    for name, result, stats in run_all_algorithms(data):
        assert result == [], f"{name} failed on empty list"
        assert is_sorted_by_price(result)
        assert check_stability(data, result)
    matched, search_stats = search_price_range([], 10, 50)
    assert matched == [] and search_stats["steps"] == 0
    return "PASS | Case 1: Empty list [] handled by all 3 sorts and range search"


def test_single_element():
    data = [make_item(1, 49.99, 4.8)]
    for name, result, stats in run_all_algorithms(data):
        assert len(result) == 1 and result[0]["id"] == 1, f"{name} failed on single element"
        assert is_sorted_by_price(result)
        assert check_stability(data, result)
    matched, search_stats = search_price_range(data, 40.0, 60.0)
    assert len(matched) == 1 and matched[0]["id"] == 1
    return "PASS | Case 2: Single element [49.99] preserved and found in range"


def test_duplicate_keys_stability():
    data = [
        make_item(1, 29.99, 4.9, "Headphones A"),
        make_item(2, 29.99, 4.6, "Headphones B"),
        make_item(3, 19.99, 4.8, "Cable A"),
        make_item(4, 29.99, 4.2, "Headphones C"),
        make_item(5, 19.99, 4.1, "Cable B"),
        make_item(6, 29.99, 3.7, "Headphones D"),
        make_item(7, 9.99, 4.5, "Case A"),
        make_item(8, 29.99, 3.2, "Headphones E")
    ]
    results = run_all_algorithms(data)
    stability_report = {}

    for name, result, stats in results:
        assert is_sorted_by_price(result), f"{name} did not sort duplicates"
        stability_report[name] = check_stability(data, result)

    assert stability_report["Insertion Sort"] is True
    assert stability_report["Merge Sort"] is True
    assert stability_report["Quick Sort"] is False

    return (
        "PASS | Case 3: Duplicate prices & stability verified "
        "(Insertion=Stable, Merge=Stable, Quick=Unstable)"
    )


def test_negative_and_zero_prices():
    data = [
        make_item(1, 0.0, 4.5),
        make_item(2, -15.5, 4.2),
        make_item(3, 12.0, 4.8),
        make_item(4, 0.0, 3.9),
        make_item(5, -0.01, 4.1),
        make_item(6, -100.0, 4.0)
    ]
    expected_prices = [-100.0, -15.5, -0.01, 0.0, 0.0, 12.0]

    for name, result, stats in run_all_algorithms(data):
        prices = [item["price"] for item in result]
        assert prices == expected_prices, f"{name} failed on negative/zero prices"
        if name in ("Insertion Sort", "Merge Sort"):
            assert check_stability(data, result)

    return "PASS | Case 4: Negative and zero prices [-100.0 .. 12.0] sorted accurately"


def test_already_sorted_ascending():
    data = [make_item(i, float(i * 5), 4.5) for i in range(1, 51)]
    for name, result, stats in run_all_algorithms(data):
        assert is_sorted_by_price(result)
        if name == "Insertion Sort":
            assert stats["comparisons"] == 49
    return "PASS | Case 5: Already sorted (N=50) verified; Insertion Sort O(N) = 49 comparisons"


def test_reverse_sorted_descending():
    data = [make_item(i, float((51 - i) * 5), 4.5) for i in range(1, 51)]
    for name, result, stats in run_all_algorithms(data):
        assert is_sorted_by_price(result)
        if name == "Insertion Sort":
            assert stats["comparisons"] == 50 * 49 // 2
    return "PASS | Case 6: Reverse sorted (N=50) verified; Insertion Sort O(N^2) = 1225 comparisons"


def test_price_range_edge_cases():
    data = [
        make_item(1, 10.0),
        make_item(2, 20.0),
        make_item(3, 20.0),
        make_item(4, 20.0),
        make_item(5, 35.0),
        make_item(6, 50.0)
    ]
    matched, stats = search_price_range(data, 20.0, 20.0)
    assert [x["id"] for x in matched] == [2, 3, 4]

    empty_low, _ = search_price_range(data, 1.0, 5.0)
    assert empty_low == []

    empty_high, _ = search_price_range(data, 60.0, 100.0)
    assert empty_high == []

    invalid_bounds, _ = search_price_range(data, 40.0, 10.0)
    assert invalid_bounds == []

    linear_matched, _ = linear_search_price_range(data, 15.0, 40.0)
    binary_matched, _ = search_price_range(data, 15.0, 40.0)
    assert [x["id"] for x in linear_matched] == [x["id"] for x in binary_matched]

    return "PASS | Case 7: Binary price range search boundaries, duplicates, and empty ranges verified"


def test_real_marketplace_dataset():
    data_path = os.path.join(BASE_DIR, "data", "products.json")
    with open(data_path, "r", encoding="utf-8") as f:
        products = json.load(f)

    assert len(products) == 1500
    ins_res, _ = insertion_sort(products)
    mrg_res, _ = merge_sort(products)
    qck_res, _ = quick_sort(products)

    assert is_sorted_by_price(ins_res)
    assert is_sorted_by_price(mrg_res)
    assert is_sorted_by_price(qck_res)
    assert check_stability(products, ins_res) is True
    assert check_stability(products, mrg_res) is True
    assert check_stability(products, qck_res) is False

    matched_bin, bin_stats = search_price_range(mrg_res, 20.0, 50.0)
    matched_lin, lin_stats = linear_search_price_range(mrg_res, 20.0, 50.0)
    assert len(matched_bin) == len(matched_lin)
    assert bin_stats["steps"] < lin_stats["steps"]

    return (
        f"PASS | Case 8: Real dataset (N={len(products)}) sorted & range-searched "
        f"(Binary={bin_stats['steps']} steps vs Linear={lin_stats['steps']} steps)"
    )


def main():
    tests = [
        test_empty_list,
        test_single_element,
        test_duplicate_keys_stability,
        test_negative_and_zero_prices,
        test_already_sorted_ascending,
        test_reverse_sorted_descending,
        test_price_range_edge_cases,
        test_real_marketplace_dataset
    ]

    lines = []
    for test_fn in tests:
        message = test_fn()
        print(message)
        lines.append(message)

    summary = f"\nAll {len(tests)}/{len(tests)} edge case and unit tests passed."
    print(summary)
    lines.append(summary)

    out_dir = os.path.join(BASE_DIR, "test_results")
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "edge_cases_output.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
