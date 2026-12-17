def lower_bound_price(sorted_products, target_price):
    left = 0
    right = len(sorted_products)
    comparisons = 0

    while left < right:
        mid = (left + right) // 2
        comparisons += 1
        if sorted_products[mid]["price"] < target_price:
            left = mid + 1
        else:
            right = mid

    return left, comparisons


def upper_bound_price(sorted_products, target_price):
    left = 0
    right = len(sorted_products)
    comparisons = 0

    while left < right:
        mid = (left + right) // 2
        comparisons += 1
        if sorted_products[mid]["price"] <= target_price:
            left = mid + 1
        else:
            right = mid

    return left, comparisons


def search_price_range(sorted_products, min_price, max_price):
    if min_price > max_price or len(sorted_products) == 0:
        return [], {
            "comparisons": 0,
            "steps": 0,
            "start_index": 0,
            "end_index": 0,
            "count": 0
        }

    start_index, left_comps = lower_bound_price(sorted_products, min_price)
    end_index, right_comps = upper_bound_price(sorted_products, max_price)
    matched = sorted_products[start_index:end_index]

    stats = {
        "comparisons": left_comps + right_comps,
        "steps": left_comps + right_comps,
        "start_index": start_index,
        "end_index": end_index,
        "count": len(matched)
    }
    return matched, stats


def linear_search_price_range(products, min_price, max_price):
    matched = []
    comparisons = 0

    for item in products:
        comparisons += 1
        if min_price <= item["price"] <= max_price:
            matched.append(item)

    stats = {
        "comparisons": comparisons,
        "steps": comparisons,
        "count": len(matched)
    }
    return matched, stats


def filter_products(products, min_price=None, max_price=None, category="all", min_rating=0.0, query=""):
    matched = []
    search_text = query.strip().lower()

    for item in products:
        if min_price is not None and item["price"] < min_price:
            continue
        if max_price is not None and item["price"] > max_price:
            continue
        if category != "all" and item.get("category") != category:
            continue
        if item.get("rating", 0.0) < min_rating:
            continue
        if search_text and search_text not in item.get("title", "").lower():
            continue
        matched.append(item)

    return matched
