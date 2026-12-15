def insertion_sort(products):
    items = list(products)
    n = len(items)
    comparisons = 0
    writes = 0

    for i in range(1, n):
        key = items[i]
        key_price = key["price"]
        j = i - 1

        while j >= 0:
            comparisons += 1
            if items[j]["price"] > key_price:
                items[j + 1] = items[j]
                writes += 1
                j -= 1
            else:
                break

        items[j + 1] = key
        writes += 1

    stats = {
        "comparisons": comparisons,
        "writes": writes,
        "steps": comparisons + writes
    }
    return items, stats


def merge_sort(products):
    items = list(products)
    stats = {
        "comparisons": 0,
        "writes": 0,
        "steps": 0
    }

    if len(items) <= 1:
        return items, stats

    buffer = [None] * len(items)
    merge_sort_range(items, buffer, 0, len(items) - 1, stats)
    stats["steps"] = stats["comparisons"] + stats["writes"]
    return items, stats


def merge_sort_range(items, buffer, left, right, stats):
    if left >= right:
        return

    mid = (left + right) // 2
    merge_sort_range(items, buffer, left, mid, stats)
    merge_sort_range(items, buffer, mid + 1, right, stats)
    merge_halves(items, buffer, left, mid, right, stats)


def merge_halves(items, buffer, left, mid, right, stats):
    i = left
    j = mid + 1
    k = left

    while i <= mid and j <= right:
        stats["comparisons"] += 1
        if items[i]["price"] <= items[j]["price"]:
            buffer[k] = items[i]
            i += 1
        else:
            buffer[k] = items[j]
            j += 1
        stats["writes"] += 1
        k += 1

    while i <= mid:
        buffer[k] = items[i]
        i += 1
        k += 1
        stats["writes"] += 1

    while j <= right:
        buffer[k] = items[j]
        j += 1
        k += 1
        stats["writes"] += 1

    for idx in range(left, right + 1):
        items[idx] = buffer[idx]


def quick_sort(products, pivot_mode="middle"):
    items = list(products)
    stats = {
        "comparisons": 0,
        "writes": 0,
        "steps": 0
    }

    if len(items) <= 1:
        return items, stats

    stack = [(0, len(items) - 1)]

    while stack:
        low, high = stack.pop()
        if low >= high:
            continue

        if pivot_mode == "last":
            pivot_pos = lomuto_partition(items, low, high, stats)
            left_high = pivot_pos - 1
            right_low = pivot_pos + 1
        else:
            split = hoare_partition(items, low, high, stats)
            left_high = split
            right_low = split + 1

        if (left_high - low) > (high - right_low):
            if low < left_high:
                stack.append((low, left_high))
            if right_low < high:
                stack.append((right_low, high))
        else:
            if right_low < high:
                stack.append((right_low, high))
            if low < left_high:
                stack.append((low, left_high))

    stats["steps"] = stats["comparisons"] + stats["writes"]
    return items, stats


def hoare_partition(items, low, high, stats):
    pivot_price = items[(low + high) // 2]["price"]
    i = low - 1
    j = high + 1

    while True:
        i += 1
        while items[i]["price"] < pivot_price:
            stats["comparisons"] += 1
            i += 1
        stats["comparisons"] += 1

        j -= 1
        while items[j]["price"] > pivot_price:
            stats["comparisons"] += 1
            j -= 1
        stats["comparisons"] += 1

        if i >= j:
            return j

        items[i], items[j] = items[j], items[i]
        stats["writes"] += 2


def lomuto_partition(items, low, high, stats):
    pivot_price = items[high]["price"]
    i = low - 1

    for j in range(low, high):
        stats["comparisons"] += 1
        if items[j]["price"] <= pivot_price:
            i += 1
            if i != j:
                items[i], items[j] = items[j], items[i]
                stats["writes"] += 2

    if i + 1 != high:
        items[i + 1], items[high] = items[high], items[i + 1]
        stats["writes"] += 2

    return i + 1


def is_sorted_by_price(products):
    for i in range(1, len(products)):
        if products[i - 1]["price"] > products[i]["price"]:
            return False
    return True


def check_stability(original_products, sorted_products):
    original_groups = {}
    for item in original_products:
        price = item["price"]
        if price not in original_groups:
            original_groups[price] = []
        original_groups[price].append(item["id"])

    sorted_groups = {}
    for item in sorted_products:
        price = item["price"]
        if price not in sorted_groups:
            sorted_groups[price] = []
        sorted_groups[price].append(item["id"])

    for price in original_groups:
        if original_groups[price] != sorted_groups.get(price, []):
            return False

    return True
