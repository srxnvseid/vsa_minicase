import json
import math
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load_results():
    path = os.path.join(BASE_DIR, "test_results", "benchmark_results.json")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def fmt_ms(val):
    if val >= 60000:
        return f"{val / 60000:.1f} min"
    if val >= 1000:
        return f"{val / 1000:.2f} s"
    if val >= 10:
        return f"{val:.1f} ms"
    return f"{val:.3f} ms"


def build_svg_header(width, height, title, subtitle):
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        '<rect width="100%" height="100%" fill="#ffffff" rx="12"/>',
        f'<rect x="0.5" y="0.5" width="{width - 1}" height="{height - 1}" fill="none" stroke="#e2e8f0" rx="12"/>',
        f'<text x="32" y="38" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#0f172a">{title}</text>',
        f'<text x="32" y="60" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#475569">{subtitle}</text>'
    ]
    return parts


def create_input_types_chart(real_rows, out_path):
    width, height = 780, 420
    parts = build_svg_header(
        width,
        height,
        "Real Dataset (N = 1,500): Input Order Comparison",
        "Measured execution time (ms) across Random, Ascending, and Descending inputs"
    )

    orders = ["random", "ascending", "descending"]
    order_labels = ["Random", "Ascending (Sorted)", "Descending (Reverse)"]
    algos = [
        ("Insertion Sort", "#dc2626"),
        ("Merge Sort", "#2563eb"),
        ("Quick Sort", "#059669")
    ]

    lookup = {}
    max_val = 1.0
    for row in real_rows:
        lookup[(row["order"], row["algorithm"])] = row["time_ms"]
        if row["time_ms"] > max_val:
            max_val = row["time_ms"]

    chart_x, chart_y = 75, 105
    chart_w, chart_h = 665, 240

    for i in range(5):
        y_val = max_val * i / 4.0
        y_pos = chart_y + chart_h - (chart_h * i / 4.0)
        parts.append(f'<line x1="{chart_x}" y1="{y_pos:.1f}" x2="{chart_x + chart_w}" y2="{y_pos:.1f}" stroke="#e2e8f0" stroke-dasharray="4 4"/>')
        parts.append(f'<text x="{chart_x - 10}" y="{y_pos + 4:.1f}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#64748b">{y_val:.0f}</text>')

    parts.append(f'<line x1="{chart_x}" y1="{chart_y + chart_h}" x2="{chart_x + chart_w}" y2="{chart_y + chart_h}" stroke="#94a3b8"/>')
    parts.append(f'<text x="20" y="{chart_y + chart_h / 2:.1f}" transform="rotate(-90 20 {chart_y + chart_h / 2:.1f})" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#475569">Time (ms)</text>')

    group_w = chart_w / len(orders)
    bar_w = 48
    gap = 12

    for g_idx, order in enumerate(orders):
        group_center = chart_x + group_w * g_idx + group_w / 2.0
        start_x = group_center - ((bar_w * 3 + gap * 2) / 2.0)

        for a_idx, (algo_name, color) in enumerate(algos):
            val = lookup.get((order, algo_name), 0.0)
            bar_h = max(3.0, (val / max_val) * chart_h)
            bx = start_x + a_idx * (bar_w + gap)
            by = chart_y + chart_h - bar_h
            parts.append(f'<rect x="{bx:.1f}" y="{by:.1f}" width="{bar_w}" height="{bar_h:.1f}" fill="{color}" rx="4"/>')
            parts.append(f'<text x="{bx + bar_w / 2:.1f}" y="{by - 6:.1f}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#1e293b">{val:.1f}</text>')

        parts.append(f'<text x="{group_center:.1f}" y="{chart_y + chart_h + 24}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="600" fill="#0f172a">{order_labels[g_idx]}</text>')

    lx = 210
    ly = 392
    for algo_name, color in algos:
        parts.append(f'<rect x="{lx}" y="{ly - 10}" width="12" height="12" fill="{color}" rx="2"/>')
        parts.append(f'<text x="{lx + 18}" y="{ly}" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#334155">{algo_name}</text>')
        lx += 135

    parts.append("</svg>")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(parts))


def create_million_scale_chart(scale_rows, out_path):
    width, height = 780, 440
    parts = build_svg_header(
        width,
        height,
        "Scaling Behavior: N = 1,000 to N = 1,000,000 (Random Input, Log Scale)",
        "Log10 time (ms) showing O(N^2) explosion vs O(N log N) scalability"
    )

    sizes = [1000, 10000, 100000, 1000000]
    algos = [
        ("Insertion Sort", "#dc2626"),
        ("Merge Sort", "#2563eb"),
        ("Quick Sort", "#059669")
    ]

    lookup = {}
    for row in scale_rows:
        if row["order"] == "random":
            lookup[(row["algorithm"], row["n"])] = row

    chart_x, chart_y = 85, 100
    chart_w, chart_h = 640, 255
    min_exp, max_exp = 0, 8

    for exp in range(min_exp, max_exp + 1, 2):
        frac = (exp - min_exp) / (max_exp - min_exp)
        y_pos = chart_y + chart_h - frac * chart_h
        label = f"10^{exp} ms"
        parts.append(f'<line x1="{chart_x}" y1="{y_pos:.1f}" x2="{chart_x + chart_w}" y2="{y_pos:.1f}" stroke="#e2e8f0" stroke-dasharray="4 4"/>')
        parts.append(f'<text x="{chart_x - 10}" y="{y_pos + 4:.1f}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#64748b">{label}</text>')

    parts.append(f'<line x1="{chart_x}" y1="{chart_y + chart_h}" x2="{chart_x + chart_w}" y2="{chart_y + chart_h}" stroke="#94a3b8"/>')
    parts.append(f'<text x="20" y="{chart_y + chart_h / 2:.1f}" transform="rotate(-90 20 {chart_y + chart_h / 2:.1f})" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#475569">Time (log10 ms)</text>')

    x_positions = [chart_x + 40 + i * ((chart_w - 80) / (len(sizes) - 1)) for i in range(len(sizes))]
    for idx, n in enumerate(sizes):
        xp = x_positions[idx]
        parts.append(f'<text x="{xp:.1f}" y="{chart_y + chart_h + 24}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="600" fill="#0f172a">N = {n:,}</text>')

    for algo_name, color in algos:
        pts = []
        for idx, n in enumerate(sizes):
            row = lookup[(algo_name, n)]
            val = max(1.0, row["time_ms"])
            exp = min(max_exp, max(min_exp, math.log10(val)))
            xp = x_positions[idx]
            yp = chart_y + chart_h - ((exp - min_exp) / (max_exp - min_exp)) * chart_h
            pts.append((xp, yp, row))

        poly = " ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in pts)
        parts.append(f'<polyline fill="none" stroke="{color}" stroke-width="3" points="{poly}"/>')

        for idx, (xp, yp, row) in enumerate(pts):
            dash = ' stroke-dasharray="2 2"' if row["estimated"] else ""
            parts.append(f'<circle cx="{xp:.1f}" cy="{yp:.1f}" r="5" fill="{color}" stroke="#ffffff" stroke-width="2"{dash}/>')
            offset_y = -12 if algo_name != "Quick Sort" else 18
            lbl = fmt_ms(row["time_ms"]) + (" (est)" if row["estimated"] else "")
            parts.append(f'<text x="{xp:.1f}" y="{yp + offset_y:.1f}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="{color}">{lbl}</text>')

    lx = 180
    ly = 412
    for algo_name, color in algos:
        parts.append(f'<rect x="{lx}" y="{ly - 10}" width="12" height="12" fill="{color}" rx="2"/>')
        parts.append(f'<text x="{lx + 18}" y="{ly}" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#334155">{algo_name}</text>')
        lx += 145

    parts.append("</svg>")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(parts))


def create_range_search_chart(search_rows, out_path):
    width, height = 780, 420
    parts = build_svg_header(
        width,
        height,
        "Price Range Search: Binary Search O(log N) vs Linear Scan O(N)",
        "Number of comparison steps from N = 1,000 up to N = 2,000,000 products"
    )

    chart_x, chart_y = 85, 100
    chart_w, chart_h = 640, 240
    max_exp = 7

    for exp in range(0, max_exp + 1):
        frac = exp / max_exp
        y_pos = chart_y + chart_h - frac * chart_h
        parts.append(f'<line x1="{chart_x}" y1="{y_pos:.1f}" x2="{chart_x + chart_w}" y2="{y_pos:.1f}" stroke="#e2e8f0" stroke-dasharray="4 4"/>')
        parts.append(f'<text x="{chart_x - 10}" y="{y_pos + 4:.1f}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#64748b">10^{exp}</text>')

    parts.append(f'<line x1="{chart_x}" y1="{chart_y + chart_h}" x2="{chart_x + chart_w}" y2="{chart_y + chart_h}" stroke="#94a3b8"/>')
    parts.append(f'<text x="20" y="{chart_y + chart_h / 2:.1f}" transform="rotate(-90 20 {chart_y + chart_h / 2:.1f})" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#475569">Steps (log10)</text>')

    x_positions = [chart_x + 35 + i * ((chart_w - 70) / (len(search_rows) - 1)) for i in range(len(search_rows))]

    bin_pts = []
    lin_pts = []
    for idx, row in enumerate(search_rows):
        xp = x_positions[idx]
        b_exp = math.log10(max(1, row["binary_steps"]))
        l_exp = math.log10(max(1, row["linear_steps"]))
        by = chart_y + chart_h - (b_exp / max_exp) * chart_h
        ly = chart_y + chart_h - (l_exp / max_exp) * chart_h
        bin_pts.append((xp, by, row["binary_steps"]))
        lin_pts.append((xp, ly, row["linear_steps"]))
        parts.append(f'<text x="{xp:.1f}" y="{chart_y + chart_h + 24}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">{row["n"]:,}</text>')

    parts.append('<polyline fill="none" stroke="#dc2626" stroke-width="3" points="' + " ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in lin_pts) + '"/>')
    parts.append('<polyline fill="none" stroke="#059669" stroke-width="3" points="' + " ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in bin_pts) + '"/>')

    for xp, yp, steps in lin_pts:
        parts.append(f'<circle cx="{xp:.1f}" cy="{yp:.1f}" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>')
        parts.append(f'<text x="{xp:.1f}" y="{yp - 10:.1f}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#dc2626">{steps:,}</text>')

    for xp, yp, steps in bin_pts:
        parts.append(f'<circle cx="{xp:.1f}" cy="{yp:.1f}" r="5" fill="#059669" stroke="#ffffff" stroke-width="2"/>')
        parts.append(f'<text x="{xp:.1f}" y="{yp - 10:.1f}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#059669">{steps} steps</text>')

    parts.append('<rect x="210" y="382" width="12" height="12" fill="#059669" rx="2"/>')
    parts.append('<text x="228" y="392" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#334155">Binary Range Search O(log N)</text>')
    parts.append('<rect x="430" y="382" width="12" height="12" fill="#dc2626" rx="2"/>')
    parts.append('<text x="448" y="392" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#334155">Linear Range Scan O(N)</text>')
    parts.append("</svg>")

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(parts))


def main():
    data = load_results()
    shots_dir = os.path.join(BASE_DIR, "screenshots")
    os.makedirs(shots_dir, exist_ok=True)
    create_input_types_chart(data["real_dataset"], os.path.join(shots_dir, "chart_input_types.svg"))
    create_million_scale_chart(data["scale_sort"], os.path.join(shots_dir, "chart_million_scale.svg"))
    create_range_search_chart(data["range_search"], os.path.join(shots_dir, "chart_range_search.svg"))
    print("Generated SVG charts in screenshots/")


if __name__ == "__main__":
    main()
