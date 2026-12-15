import json
import os
import random
import urllib.request


def fetch_api_products():
    url = "https://dummyjson.com/products?limit=0"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as response:
        payload = json.loads(response.read().decode("utf-8"))
    return payload.get("products", [])


def build_marketplace_dataset(base_products, target_count):
    rng = random.Random(42)
    variants = [
        "Standard",
        "Plus",
        "Pro",
        "Lite",
        "Compact",
        "Studio",
        "Edition",
        "Bundle",
        "Classic",
        "Max"
    ]
    shared_prices = [
        9.99, 14.99, 19.99, 24.99, 29.99, 39.99, 49.99,
        59.99, 79.99, 99.99, 129.99, 149.99, 199.99, 249.99, 299.99
    ]

    result = []
    product_id = 1

    for item in base_products:
        result.append({
            "id": product_id,
            "title": str(item.get("title", "Product")),
            "category": str(item.get("category", "general")),
            "brand": str(item.get("brand", "Generic")),
            "price": round(float(item.get("price", 19.99)), 2),
            "rating": round(float(item.get("rating", 4.0)), 2),
            "stock": int(item.get("stock", 25))
        })
        product_id += 1

    index = 0
    while len(result) < target_count:
        base = base_products[index % len(base_products)]
        variant = variants[(index // len(base_products)) % len(variants)]
        cycle = (index // (len(base_products) * len(variants))) + 1

        if index % 3 == 0:
            price = rng.choice(shared_prices)
        else:
            factor = rng.uniform(0.75, 1.35)
            price = round(max(1.99, float(base.get("price", 25.0)) * factor), 2)

        rating = round(rng.uniform(2.50, 5.00), 2)
        suffix = f" {variant}" if cycle == 1 else f" {variant} {cycle}"

        result.append({
            "id": product_id,
            "title": f"{base.get('title', 'Product')}{suffix}",
            "category": str(base.get("category", "general")),
            "brand": str(base.get("brand", "Generic")),
            "price": price,
            "rating": rating,
            "stock": rng.randint(1, 150)
        })
        product_id += 1
        index += 1

    return result


def save_dataset(products, data_dir):
    os.makedirs(data_dir, exist_ok=True)
    json_path = os.path.join(data_dir, "products.json")
    js_path = os.path.join(data_dir, "products.js")

    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(products, f, indent=2)

    with open(js_path, "w", encoding="utf-8") as f:
        f.write("window.PRODUCTS_DATA = ")
        json.dump(products, f)
        f.write(";\n")


def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_dir = os.path.join(base_dir, "data")
    base_products = fetch_api_products()
    products = build_marketplace_dataset(base_products, 1500)
    save_dataset(products, data_dir)
    print(f"Fetched {len(base_products)} API products and saved {len(products)} items to data/")


if __name__ == "__main__":
    main()
