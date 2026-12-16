def insertion_sort(products):
    items = list(products)
    comparisons = 0
    writes = 0

    for i in range(1, len(items)):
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

    return items, build_stats(comparisons, writes)


def merge_sort(products):
    items = list(products)
    stats = {"comparisons": 0, "writes": 0, "steps": 0}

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
    left_idx = left
    right_idx = mid + 1
    write_idx = left

    while left_idx <= mid and right_idx <= right:
        stats["comparisons"] += 1
        if items[left_idx]["price"] <= items[right_idx]["price"]:
            buffer[write_idx] = items[left_idx]
            left_idx += 1
        else:
            buffer[write_idx] = items[right_idx]
            right_idx += 1
        stats["writes"] += 1
        write_idx += 1

    while left_idx <= mid:
        buffer[write_idx] = items[left_idx]
        left_idx += 1
        write_idx += 1
        stats["writes"] += 1

    while right_idx <= right:
        buffer[write_idx] = items[right_idx]
        right_idx += 1
        write_idx += 1
        stats["writes"] += 1

    for idx in range(left, right + 1):
        items[idx] = buffer[idx]


def quick_sort(products, pivot_mode="middle"):
    items = list(products)
    stats = {"comparisons": 0, "writes": 0, "steps": 0}

    if len(items) <= 1:
        return items, stats

    stack = [(0, len(items) - 1)]

    while stack:
        low, high = stack.pop()
        if low >= high:
            continue

        if pivot_mode == "last":
            pivot_pos = lomuto_partition(items, low, high, stats)
            push_subranges(stack, low, pivot_pos - 1, pivot_pos + 1, high)
        else:
            split = hoare_partition(items, low, high, stats)
            push_subranges(stack, low, split, split + 1, high)

    stats["steps"] = stats["comparisons"] + stats["writes"]
    return items, stats


def push_subranges(stack, low, left_high, right_low, high):
    left_len = left_high - low
    right_len = high - right_low

    if left_len > right_len:
        if low < left_high:
            stack.append((low, left_high))
        if right_low < high:
            stack.append((right_low, high))
    else:
        if right_low < high:
            stack.append((right_low, high))
        if low < left_high:
            stack.append((low, left_high))


def hoare_partition(items, low, high, stats):
    pivot_price = items[(low + high) // 2]["price"]
    left = low - 1
    right = high + 1

    while True:
        left += 1
        while items[left]["price"] < pivot_price:
            stats["comparisons"] += 1
            left += 1
        stats["comparisons"] += 1

        right -= 1
        while items[right]["price"] > pivot_price:
            stats["comparisons"] += 1
            right -= 1
        stats["comparisons"] += 1

        if left >= right:
            return right

        items[left], items[right] = items[right], items[left]
        stats["writes"] += 2


def lomuto_partition(items, low, high, stats):
    pivot_price = items[high]["price"]
    smaller_end = low - 1

    for current in range(low, high):
        stats["comparisons"] += 1
        if items[current]["price"] <= pivot_price:
            smaller_end += 1
            if smaller_end != current:
                items[smaller_end], items[current] = items[current], items[smaller_end]
                stats["writes"] += 2

    pivot_index = smaller_end + 1
    if pivot_index != high:
        items[pivot_index], items[high] = items[high], items[pivot_index]
        stats["writes"] += 2

    return pivot_index


def run_sort(algorithm_name, products):
    if algorithm_name == "insertion":
        return insertion_sort(products)
    if algorithm_name == "merge":
        return merge_sort(products)
    if algorithm_name == "quick":
        return quick_sort(products)
    raise ValueError(f"Unknown algorithm: {algorithm_name}")


def build_stats(comparisons, writes):
    return {
        "comparisons": comparisons,
        "writes": writes,
        "steps": comparisons + writes
    }


def is_sorted_by_price(products):
    for i in range(1, len(products)):
        if products[i - 1]["price"] > products[i]["price"]:
            return False
    return True


def group_ids_by_price(products):
    groups = {}
    for item in products:
        price = item["price"]
        if price not in groups:
            groups[price] = []
        groups[price].append(item["id"])
    return groups


def check_stability(original_products, sorted_products):
    original_groups = group_ids_by_price(original_products)
    sorted_groups = group_ids_by_price(sorted_products)

    for price in original_groups:
        if original_groups[price] != sorted_groups.get(price, []):
            return False

    return True
