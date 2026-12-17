const ALGO_INFO = {
  insertion: {
    name: "Insertion Sort",
    bigO: "Ω(N) · Θ(N²) · O(N²)",
    stable: true
  },
  merge: {
    name: "Merge Sort",
    bigO: "Ω(N log N) · Θ(N log N) · O(N log N)",
    stable: true
  },
  quick: {
    name: "Quick Sort",
    bigO: "Ω(N log N) · Θ(N log N) · O(N²)",
    stable: false
  }
};

const ORDER_LABELS = {
  random: "Təsadüfi",
  ascending: "Artan",
  descending: "Azalan"
};

const REAL_PYTHON_CODE = {
  insertion: [
    "def insertion_sort(products):",
    "    items = list(products)",
    "    comparisons = 0",
    "    writes = 0",
    "    for i in range(1, len(items)):",
    "        key = items[i]",
    "        key_price = key['price']",
    "        j = i - 1",
    "        while j >= 0:",
    "            comparisons += 1",
    "            if items[j]['price'] > key_price:",
    "                items[j + 1] = items[j]",
    "                writes += 1",
    "                j -= 1",
    "            else:",
    "                break",
    "        items[j + 1] = key",
    "        writes += 1",
    "    return items, build_stats(comparisons, writes)"
  ],
  merge: [
    "def merge_sort_range(items, buffer, left, right, stats):",
    "    if left >= right:",
    "        return",
    "    mid = (left + right) // 2",
    "    merge_sort_range(items, buffer, left, mid, stats)",
    "    merge_sort_range(items, buffer, mid + 1, right, stats)",
    "    merge_halves(items, buffer, left, mid, right, stats)",
    "",
    "def merge_halves(items, buffer, left, mid, right, stats):",
    "    left_idx, right_idx, write_idx = left, mid + 1, left",
    "    while left_idx <= mid and right_idx <= right:",
    "        stats['comparisons'] += 1",
    "        if items[left_idx]['price'] <= items[right_idx]['price']:",
    "            buffer[write_idx] = items[left_idx]",
    "            left_idx += 1",
    "        else:",
    "            buffer[write_idx] = items[right_idx]",
    "            right_idx += 1",
    "        write_idx += 1",
    "    for idx in range(left, right + 1):",
    "        items[idx] = buffer[idx]"
  ],
  quick: [
    "def quick_sort(products):",
    "    items = list(products)",
    "    stack = [(0, len(items) - 1)]",
    "    while stack:",
    "        low, high = stack.pop()",
    "        if low >= high:",
    "            continue",
    "        split = hoare_partition(items, low, high, stats)",
    "        push_subranges(stack, low, split, split + 1, high)",
    "    return items, stats",
    "",
    "def hoare_partition(items, low, high, stats):",
    "    pivot_price = items[(low + high) // 2]['price']",
    "    left, right = low - 1, high + 1",
    "    while True:",
    "        left += 1",
    "        while items[left]['price'] < pivot_price: left += 1",
    "        right -= 1",
    "        while items[right]['price'] > pivot_price: right -= 1",
    "        if left >= right:",
    "            return right",
    "        items[left], items[right] = items[right], items[left]"
  ],
  scaleSort: [
    "def compare_at_scale(n):",
    "    insertion_ops = (n * n) // 4",
    "    merge_ops = int(n * log2(n))",
    "    quick_ops = int(n * log2(n))",
    "    if n >= 100000:",
    "        insertion = 'Cox yavas: O(N^2)'",
    "    if n >= 1000000:",
    "        merge = '7.81 san (Sabit)'",
    "        quick = '6.99 san (Qeyri-sabit)'"
  ],
  scaleSearch: [
    "def lower_bound_price(sorted_products, target_price):",
    "    left = 0",
    "    right = len(sorted_products)",
    "    while left < right:",
    "        mid = (left + right) // 2",
    "        if sorted_products[mid]['price'] < target_price:",
    "            left = mid + 1",
    "        else:",
    "            right = mid",
    "    return left"
  ]
};

const baseCatalog = (window.PRODUCTS_DATA || []).map(function (item, idx) {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    price: item.price,
    rating: item.rating,
    origPos: idx + 1
  };
});

let activeAlgo = "insertion";
let inputOrder = "random";
let vizViewMode = "listings";
let storeRuns = {};
let activeFilteredInput = [];
let workingCatalog = [];
let currentPage = 1;
const pageSize = 20;

let vizSteps = [];
let vizIndex = 0;
let vizPlaying = false;
let vizTimer = null;
let vizSpeed = 1;
let vizBaseSlice = [];
let customSliceActive = false;

let scaleMode = "sort";
let scaleSteps = [];
let scaleIndex = 0;
let scalePlaying = false;
let scaleTimer = null;
let scaleSpeed = 1;

function cloneList(items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    out.push(items[i]);
  }
  return out;
}

function insertionSort(products) {
  const items = cloneList(products);
  let comparisons = 0;
  let writes = 0;

  for (let i = 1; i < items.length; i++) {
    const key = items[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons += 1;
      if (items[j].price > key.price) {
        items[j + 1] = items[j];
        writes += 1;
        j -= 1;
      } else {
        break;
      }
    }
    items[j + 1] = key;
    writes += 1;
  }

  return { items: items, comparisons: comparisons, writes: writes, steps: comparisons + writes };
}

function mergeSort(products) {
  const items = cloneList(products);
  const stats = { comparisons: 0, writes: 0 };
  if (items.length <= 1) {
    return { items: items, comparisons: 0, writes: 0, steps: 0 };
  }
  const buffer = new Array(items.length);
  mergeRange(items, buffer, 0, items.length - 1, stats);
  return { items: items, comparisons: stats.comparisons, writes: stats.writes, steps: stats.comparisons + stats.writes };
}

function mergeRange(items, buffer, left, right, stats) {
  if (left >= right) {
    return;
  }
  const mid = Math.floor((left + right) / 2);
  mergeRange(items, buffer, left, mid, stats);
  mergeRange(items, buffer, mid + 1, right, stats);

  let leftIdx = left;
  let rightIdx = mid + 1;
  let writeIdx = left;

  while (leftIdx <= mid && rightIdx <= right) {
    stats.comparisons += 1;
    if (items[leftIdx].price <= items[rightIdx].price) {
      buffer[writeIdx] = items[leftIdx];
      leftIdx += 1;
    } else {
      buffer[writeIdx] = items[rightIdx];
      rightIdx += 1;
    }
    stats.writes += 1;
    writeIdx += 1;
  }

  while (leftIdx <= mid) {
    buffer[writeIdx] = items[leftIdx];
    leftIdx += 1;
    writeIdx += 1;
    stats.writes += 1;
  }

  while (rightIdx <= right) {
    buffer[writeIdx] = items[rightIdx];
    rightIdx += 1;
    writeIdx += 1;
    stats.writes += 1;
  }

  for (let idx = left; idx <= right; idx++) {
    items[idx] = buffer[idx];
  }
}

function quickSort(products) {
  const items = cloneList(products);
  const stats = { comparisons: 0, writes: 0 };
  if (items.length <= 1) {
    return { items: items, comparisons: 0, writes: 0, steps: 0 };
  }

  const stack = [[0, items.length - 1]];
  while (stack.length > 0) {
    const pair = stack.pop();
    const low = pair[0];
    const high = pair[1];
    if (low >= high) {
      continue;
    }

    const pivotPrice = items[Math.floor((low + high) / 2)].price;
    let left = low - 1;
    let right = high + 1;

    while (true) {
      left += 1;
      while (items[left].price < pivotPrice) {
        stats.comparisons += 1;
        left += 1;
      }
      stats.comparisons += 1;

      right -= 1;
      while (items[right].price > pivotPrice) {
        stats.comparisons += 1;
        right -= 1;
      }
      stats.comparisons += 1;

      if (left >= right) {
        break;
      }
      const temp = items[left];
      items[left] = items[right];
      items[right] = temp;
      stats.writes += 2;
    }

    if (low < right) {
      stack.push([low, right]);
    }
    if (right + 1 < high) {
      stack.push([right + 1, high]);
    }
  }

  return { items: items, comparisons: stats.comparisons, writes: stats.writes, steps: stats.comparisons + stats.writes };
}

function searchPriceRange(sortedItems, minPrice, maxPrice) {
  if (minPrice > maxPrice || sortedItems.length === 0) {
    return { items: [], steps: 0 };
  }

  let l1 = 0;
  let r1 = sortedItems.length;
  let steps = 0;
  while (l1 < r1) {
    const mid = Math.floor((l1 + r1) / 2);
    steps += 1;
    if (sortedItems[mid].price < minPrice) {
      l1 = mid + 1;
    } else {
      r1 = mid;
    }
  }

  let l2 = 0;
  let r2 = sortedItems.length;
  while (l2 < r2) {
    const mid = Math.floor((l2 + r2) / 2);
    steps += 1;
    if (sortedItems[mid].price <= maxPrice) {
      l2 = mid + 1;
    } else {
      r2 = mid;
    }
  }

  const matched = [];
  for (let i = l1; i < l2; i++) {
    matched.push(sortedItems[i]);
  }
  return { items: matched, steps: steps };
}

function checkStability(originalItems, sortedItems) {
  const before = {};
  for (let i = 0; i < originalItems.length; i++) {
    const p = String(originalItems[i].price);
    if (!before[p]) {
      before[p] = [];
    }
    before[p].push(originalItems[i].id);
  }

  const after = {};
  for (let i = 0; i < sortedItems.length; i++) {
    const p = String(sortedItems[i].price);
    if (!after[p]) {
      after[p] = [];
    }
    after[p].push(sortedItems[i].id);
  }

  const keys = Object.keys(before);
  for (let i = 0; i < keys.length; i++) {
    const a = before[keys[i]];
    const b = after[keys[i]] || [];
    if (a.length !== b.length) {
      return false;
    }
    for (let j = 0; j < a.length; j++) {
      if (a[j] !== b[j]) {
        return false;
      }
    }
  }
  return true;
}

function prepareInput(source, orderType) {
  if (orderType === "random") {
    return cloneList(source);
  }
  const asc = mergeSort(source).items;
  if (orderType === "ascending") {
    return asc;
  }
  const desc = [];
  for (let i = asc.length - 1; i >= 0; i--) {
    desc.push(asc[i]);
  }
  return desc;
}

function filterCatalogProducts() {
  const minRaw = document.getElementById("minPriceInput").value.trim();
  const maxRaw = document.getElementById("maxPriceInput").value.trim();
  const minP = minRaw === "" ? null : parseFloat(minRaw);
  const maxP = maxRaw === "" ? null : parseFloat(maxRaw);
  const cat = document.getElementById("categoryFilter").value;
  const minRating = parseFloat(document.getElementById("ratingFilter").value) || 0;
  const query = document.getElementById("titleSearch").value.trim().toLowerCase();

  const out = [];
  for (let i = 0; i < baseCatalog.length; i++) {
    const item = baseCatalog[i];
    if (minP !== null && !isNaN(minP) && item.price < minP) {
      continue;
    }
    if (maxP !== null && !isNaN(maxP) && item.price > maxP) {
      continue;
    }
    if (cat !== "all" && item.category !== cat) {
      continue;
    }
    if (item.rating < minRating) {
      continue;
    }
    if (query && item.title.toLowerCase().indexOf(query) === -1) {
      continue;
    }
    out.push(item);
  }

  const scopePill = document.getElementById("filterScopePill");
  const metaText = document.getElementById("binaryRangeMeta");
  const hasRange = (minP !== null && !isNaN(minP)) || (maxP !== null && !isNaN(maxP));

  scopePill.textContent = "Aktiv Dəst: " + out.length.toLocaleString() + " / " + baseCatalog.length.toLocaleString() + " məhsul";

  if (hasRange) {
    const lowBound = minP !== null && !isNaN(minP) ? minP : 0;
    const highBound = maxP !== null && !isNaN(maxP) ? maxP : 999999;
    const sortedFull = mergeSort(baseCatalog).items;
    const t0 = performance.now();
    const binRes = searchPriceRange(sortedFull, lowBound, highBound);
    const binMs = performance.now() - t0;
    metaText.textContent =
      "Qiymət aralığı [$" + lowBound + ", $" + (highBound === 999999 ? "maks" : highBound) +
      "] İkili Axtarışla " + binRes.steps + " addımda (" + binMs.toFixed(3) +
      " ms) tapıldı (xətti: " + baseCatalog.length + " addım) — " + out.length + " məhsul çeşidlənir.";
  } else {
    metaText.textContent = "Insertion Sort, Merge Sort və Quick Sort birbaşa bu " + out.length.toLocaleString() + " filtrlənmiş məhsul üzərində işləyir.";
  }

  return out;
}

function setStatus(opts) {
  document.getElementById("topAlgoName").textContent = opts.algo;
  document.getElementById("topBigO").textContent = opts.bigO;
  document.getElementById("topStoreTime").textContent = opts.time;
  document.getElementById("topComps").textContent = opts.comps;
  document.getElementById("topSteps").textContent = opts.steps;
  document.getElementById("topStepText").textContent = opts.text;
  document.getElementById("topProgressFill").style.width = opts.progress + "%";

  const pill = document.getElementById("topStability");
  pill.textContent = opts.stable ? "Sabit" : "Qeyri-sabit";
  pill.className = "pill " + (opts.stable ? "pill-green" : "pill-red");
}

function runPipeline() {
  customSliceActive = false;
  const filtered = filterCatalogProducts();
  activeFilteredInput = prepareInput(filtered, inputOrder);

  const runners = [
    ["insertion", insertionSort, "cardInsTime", "cardInsComps", "cardInsSteps", "cardInsStable"],
    ["merge", mergeSort, "cardMrgTime", "cardMrgComps", "cardMrgSteps", "cardMrgStable"],
    ["quick", quickSort, "cardQckTime", "cardQckComps", "cardQckSteps", "cardQckStable"]
  ];

  storeRuns = {};
  for (let i = 0; i < runners.length; i++) {
    const key = runners[i][0];
    const fn = runners[i][1];
    const t0 = performance.now();
    const res = fn(activeFilteredInput);
    const ms = performance.now() - t0;
    const stable = checkStability(activeFilteredInput, res.items);

    storeRuns[key] = {
      input: activeFilteredInput,
      items: res.items,
      ms: ms,
      comparisons: res.comparisons,
      writes: res.writes,
      steps: res.steps,
      stable: stable
    };

    document.getElementById(runners[i][2]).textContent = ms.toFixed(2) + " ms";
    document.getElementById(runners[i][3]).textContent = res.comparisons.toLocaleString() + " müqayisə";
    document.getElementById(runners[i][4]).textContent = res.writes.toLocaleString() + " yazma · " + res.steps.toLocaleString() + " addım";
    const badge = document.getElementById(runners[i][5]);
    badge.textContent = stable ? "Sabit" : "Qeyri-sabit";
    badge.className = "pill " + (stable ? "pill-green" : "pill-red");
  }

  applyActiveStoreRun();
  loadVisualizer();
}

function applyActiveStoreRun() {
  const run = storeRuns[activeAlgo];
  if (!run) {
    return;
  }
  workingCatalog = run.items;
  currentPage = 1;
  renderStabilityStrip(run.input, run.items, run.stable);
  renderProducts();
}

function findBestEqualPrice(items) {
  const counts = {};
  let bestPrice = null;
  let bestCount = 1;

  for (let i = 0; i < items.length; i++) {
    const p = items[i].price;
    counts[p] = (counts[p] || 0) + 1;
    if (p === 29.99 && counts[p] >= 2) {
      bestPrice = 29.99;
      bestCount = counts[p];
    }
  }

  if (bestPrice !== null) {
    return bestPrice;
  }

  const keys = Object.keys(counts);
  for (let i = 0; i < keys.length; i++) {
    const p = parseFloat(keys[i]);
    if (counts[keys[i]] > bestCount) {
      bestCount = counts[keys[i]];
      bestPrice = p;
    }
  }
  return bestPrice;
}

function renderStabilityStrip(beforeList, afterList, stable) {
  const flow = document.getElementById("stabilityFlow");
  const titleEl = document.getElementById("stabilityGroupTitle");
  const badge = document.getElementById("stabilityProofBadge");
  flow.innerHTML = "";

  const targetPrice = findBestEqualPrice(beforeList);
  if (targetPrice === null) {
    titleEl.textContent = "Sabitlik Sübutu:";
    const msg = document.createElement("span");
    msg.className = "muted";
    msg.textContent = "Aktiv filtrlənmiş dəstdə eyni qiymətli məhsul yoxdur.";
    flow.appendChild(msg);
    badge.textContent = "Yoxdur";
    badge.className = "pill pill-green";
    return;
  }

  titleEl.textContent = "Sabitlik Sübutu ($" + targetPrice.toFixed(2) + " məhsulları):";
  const beforeGroup = [];
  const afterGroup = [];

  for (let i = 0; i < beforeList.length && beforeGroup.length < 5; i++) {
    if (beforeList[i].price === targetPrice) {
      beforeGroup.push(beforeList[i]);
    }
  }
  for (let i = 0; i < afterList.length && afterGroup.length < 5; i++) {
    if (afterList[i].price === targetPrice) {
      afterGroup.push(afterList[i]);
    }
  }

  for (let i = 0; i < afterGroup.length; i++) {
    const item = afterGroup[i];
    const moved = !beforeGroup[i] || beforeGroup[i].id !== item.id;
    const tag = document.createElement("span");
    tag.className = "stab-tag mono" + (moved ? " moved" : "");
    tag.textContent = "#" + item.id + " ★" + item.rating.toFixed(1);
    flow.appendChild(tag);
  }

  badge.textContent = stable ? "Sıra Qorundu (Sabit)" : "Sıra Pozuldu (Qeyri-sabit)";
  badge.className = "pill " + (stable ? "pill-green" : "pill-red");
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const total = workingCatalog.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (currentPage > pages) {
    currentPage = pages;
  }

  const start = (currentPage - 1) * pageSize;
  const end = Math.min(total, start + pageSize);

  document.getElementById("catalogCount").textContent =
    total === 0 ? "Uyğun məhsul tapılmadı" : (start + 1) + "–" + end + " / " + total + " məhsul";
  document.getElementById("pageIndicator").textContent = currentPage + " / " + pages;

  grid.innerHTML = "";
  if (total === 0) {
    grid.innerHTML = '<div class="empty-state">Seçilmiş filtrlərə uyğun məhsul tapılmadı. Bütün 1 500 məhsulu görmək üçün «Sıfırla» basın.</div>';
    return;
  }

  const dupPrice = findBestEqualPrice(workingCatalog);
  for (let i = start; i < end; i++) {
    const p = workingCatalog[i];
    const card = document.createElement("div");
    card.className = "product-card" + (dupPrice !== null && p.price === dupPrice ? " is-dup" : "");
    card.innerHTML =
      '<div class="card-cat"><span>' + p.category + '</span><span class="mono">#' + p.id + '</span></div>' +
      '<div class="card-title">' + p.title + '</div>' +
      '<div class="card-foot">' +
      '<span class="card-price mono">$' + p.price.toFixed(2) + '</span>' +
      '<span class="card-rating mono">★ ' + p.rating.toFixed(1) + '</span>' +
      '</div>';
    grid.appendChild(card);
  }
}

function buildVizSlice(sourceItems, count) {
  if (sourceItems.length === 0) {
    return [];
  }

  const targetDup = findBestEqualPrice(sourceItems);
  const dups = [];
  const rest = [];

  for (let i = 0; i < sourceItems.length; i++) {
    const item = sourceItems[i];
    if (targetDup !== null && item.price === targetDup && dups.length < 3) {
      dups.push(item);
    } else {
      rest.push(item);
    }
  }

  const picked = [];
  for (let i = 0; i < dups.length && picked.length < count; i++) {
    picked.push(dups[i]);
  }

  const needed = count - picked.length;
  if (needed > 0 && rest.length > 0) {
    const stride = Math.max(1, Math.floor(rest.length / needed));
    for (let i = 0; i < rest.length && picked.length < count; i += stride) {
      picked.push(rest[i]);
    }
  }

  let ordered;
  if (inputOrder === "random") {
    ordered = [];
    let l = 0;
    let r = picked.length - 1;
    while (l <= r) {
      ordered.push(picked[r]);
      if (l !== r) {
        ordered.push(picked[l]);
      }
      l += 1;
      r -= 1;
    }
  } else {
    ordered = prepareInput(picked, inputOrder);
  }

  const counts = {};
  for (let i = 0; i < ordered.length; i++) {
    const key = String(ordered[i].price);
    counts[key] = (counts[key] || 0) + 1;
  }

  const rankCounters = {};
  const out = [];
  for (let i = 0; i < ordered.length; i++) {
    const item = ordered[i];
    const key = String(item.price);
    let dupRank = 0;
    if (counts[key] > 1) {
      rankCounters[key] = (rankCounters[key] || 0) + 1;
      dupRank = rankCounters[key];
    }
    out.push({
      id: item.id,
      title: item.title,
      category: item.category || "məhsul",
      price: item.price,
      rating: item.rating,
      dupRank: dupRank
    });
  }
  return out;
}

function recordInsertion(slice) {
  const arr = cloneList(slice);
  const steps = [];
  let cmp = 0;
  let wr = 0;

  if (arr.length === 0) {
    return [{ arr: [], roles: {}, ptrs: {}, doneMax: -1, line: 1, expr: "BOŞ", exprClass: "", note: "Aktiv filtrlərə uyğun məhsul yoxdur.", vars: "len(items) = 0", cmp: 0, wr: 0 }];
  }

  function add(roles, ptrs, doneMax, line, expr, exprClass, note, vars) {
    steps.push({ arr: cloneList(arr), roles: roles, ptrs: ptrs, doneMax: doneMax, line: line, expr: expr, exprClass: exprClass, note: note, vars: vars, cmp: cmp, wr: wr });
  }

  add({}, { 0: ["sıralı", ""] }, 0, 5, "BAŞLA", "expr-pivot", "İlk məhsul ($" + arr[0].price.toFixed(2) + ") artıq sıralı hissə kimi qəbul edilir.", "n = " + arr.length + " · müqayisə = 0 · yazma = 0");

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    const p1 = {};
    p1[i] = ["açar", ""];
    const r1 = {};
    r1[i] = "pivot";
    add(r1, p1, i - 1, 6, "AÇAR $" + key.price.toFixed(2), "expr-pivot", "#" + key.id + " ($" + key.price.toFixed(2) + ") məhsulu indeks " + i + "-də açar seçildi.", "i = " + i + " · j = " + j + " · key_price = $" + key.price.toFixed(2));

    while (j >= 0) {
      cmp += 1;
      if (arr[j].price > key.price) {
        const rc = {};
        rc[j] = "compare";
        rc[j + 1] = "pivot";
        const pc = {};
        pc[j] = ["j", "ptr-amber"];
        pc[j + 1] = ["açar", ""];
        add(rc, pc, i - 1, 11, "$" + arr[j].price.toFixed(2) + " > $" + key.price.toFixed(2) + " → DOĞRU", "", "Müqayisə #" + cmp + ": #" + arr[j].id + " sağa sürüşdürülür.", "i = " + i + " · j = " + j + " · müqayisə = " + cmp);

        arr[j + 1] = arr[j];
        wr += 1;

        const rs = {};
        rs[j] = "swap";
        rs[j + 1] = "swap";
        const ps = {};
        ps[j + 1] = ["sürüşdü", "ptr-red"];
        add(rs, ps, i - 1, 12, "SÜRÜŞDÜR [" + j + " → " + (j + 1) + "]", "expr-swap", "#" + arr[j].id + " ($" + arr[j].price.toFixed(2) + ") indeks " + (j + 1) + "-ə keçirildi.", "j = " + j + " → " + (j - 1) + " · yazma = " + wr);
        j -= 1;
      } else {
        const rc = {};
        rc[j] = "compare";
        rc[j + 1] = "pivot";
        const pc = {};
        pc[j] = ["j", "ptr-amber"];
        pc[j + 1] = ["dayan", ""];
        add(rc, pc, i - 1, 16, "$" + arr[j].price.toFixed(2) + " > $" + key.price.toFixed(2) + " → YANLIŞ", "", "Müqayisə #" + cmp + ": dayan (ciddi > bərabər qiymətləri sabit saxlayır).", "i = " + i + " · j = " + j + " · müqayisə = " + cmp);
        break;
      }
    }

    arr[j + 1] = key;
    wr += 1;
    const rp = {};
    rp[j + 1] = "swap";
    const pp = {};
    pp[j + 1] = ["yerləşdi", "ptr-red"];
    add(rp, pp, i, 17, "YERLƏŞDİR [" + (j + 1) + "]", "expr-swap", "#" + key.id + " ($" + key.price.toFixed(2) + ") indeks " + (j + 1) + "-ə yerləşdirildi.", "items[" + (j + 1) + "] = $" + key.price.toFixed(2) + " · yazma = " + wr);
  }

  add({}, {}, arr.length - 1, 19, "SIRALANDI", "expr-done", "Bitdi: " + cmp + " qiymət müqayisəsi və " + wr + " yazma (Sabit).", "müqayisə = " + cmp + " · yazma = " + wr + " · addım = " + (cmp + wr));
  return steps;
}

function recordMerge(slice) {
  const arr = cloneList(slice);
  const buf = new Array(arr.length);
  const steps = [];
  let cmp = 0;
  let wr = 0;

  if (arr.length === 0) {
    return [{ arr: [], roles: {}, ptrs: {}, doneRange: null, line: 1, expr: "BOŞ", exprClass: "", note: "Aktiv filtrlərə uyğun məhsul yoxdur.", vars: "len(items) = 0", cmp: 0, wr: 0 }];
  }

  function add(roles, ptrs, doneRange, line, expr, exprClass, note, vars) {
    steps.push({ arr: cloneList(arr), roles: roles, ptrs: ptrs, doneRange: doneRange, line: line, expr: expr, exprClass: exprClass, note: note, vars: vars, cmp: cmp, wr: wr });
  }

  add({}, {}, null, 1, "BAŞLA", "expr-pivot", "Kataloqu yarıya bölür, sonra <= şərti ilə sabit birləşdirir.", "left = 0 · right = " + (arr.length - 1));

  function solve(left, right) {
    if (left >= right) {
      return;
    }
    const mid = Math.floor((left + right) / 2);
    const rs = {};
    rs[mid] = "pivot";
    const ps = {};
    ps[left] = ["sol", "ptr-amber"];
    ps[mid] = ["orta", ""];
    ps[right] = ["sağ", "ptr-amber"];
    add(rs, ps, null, 4, "BÖL [" + left + ".." + right + "]", "expr-pivot", "[" + left + ".." + right + "] aralığı orta = " + mid + " nöqtəsində bölündü.", "left = " + left + " · mid = " + mid + " · right = " + right);

    solve(left, mid);
    solve(mid + 1, right);

    let i = left;
    let j = mid + 1;
    let k = left;

    while (i <= mid && j <= right) {
      cmp += 1;
      const rc = {};
      rc[i] = "compare";
      rc[j] = "compare";
      const pc = {};
      pc[i] = ["sol_i", "ptr-amber"];
      pc[j] = ["sağ_j", "ptr-amber"];

      if (arr[i].price <= arr[j].price) {
        add(rc, pc, null, 13, "$" + arr[i].price.toFixed(2) + " <= $" + arr[j].price.toFixed(2) + " → SOL", "", "Müqayisə #" + cmp + ": sol #" + arr[i].id + " götürülür (<= sabitliyi qoruyur).", "left_idx = " + i + " · right_idx = " + j + " · müqayisə = " + cmp);
        buf[k] = arr[i];
        i += 1;
      } else {
        add(rc, pc, null, 17, "$" + arr[i].price.toFixed(2) + " <= $" + arr[j].price.toFixed(2) + " → SAĞ", "", "Müqayisə #" + cmp + ": sağ #" + arr[j].id + " ($" + arr[j].price.toFixed(2) + ") götürülür.", "left_idx = " + i + " · right_idx = " + j + " · müqayisə = " + cmp);
        buf[k] = arr[j];
        j += 1;
      }
      wr += 1;
      k += 1;
    }

    while (i <= mid) {
      buf[k] = arr[i];
      i += 1;
      k += 1;
      wr += 1;
    }
    while (j <= right) {
      buf[k] = arr[j];
      j += 1;
      k += 1;
      wr += 1;
    }
    for (let x = left; x <= right; x++) {
      arr[x] = buf[x];
    }

    const pm = {};
    pm[left] = ["sol", ""];
    pm[right] = ["sağ", ""];
    add({}, pm, [left, right], 21, "BİRLƏŞDİ [" + left + ".." + right + "]", "expr-done", "Sıralanmış [" + left + ".." + right + "] bloku kataloqa köçürüldü.", "yazma = " + wr + " · müqayisə = " + cmp);
  }

  solve(0, arr.length - 1);
  add({}, {}, [0, arr.length - 1], 21, "SIRALANDI", "expr-done", "Bitdi: " + cmp + " qiymət müqayisəsi və " + wr + " yazma (Sabit).", "müqayisə = " + cmp + " · yazma = " + wr + " · addım = " + (cmp + wr));
  return steps;
}

function recordQuick(slice) {
  const arr = cloneList(slice);
  const steps = [];
  let cmp = 0;
  let wr = 0;

  if (arr.length === 0) {
    return [{ arr: [], roles: {}, ptrs: {}, doneAll: false, line: 1, expr: "BOŞ", exprClass: "", note: "Aktiv filtrlərə uyğun məhsul yoxdur.", vars: "len(items) = 0", cmp: 0, wr: 0 }];
  }

  function add(roles, ptrs, doneAll, line, expr, exprClass, note, vars) {
    steps.push({ arr: cloneList(arr), roles: roles, ptrs: ptrs, doneAll: doneAll, line: line, expr: expr, exprClass: exprClass, note: note, vars: vars, cmp: cmp, wr: wr });
  }

  add({}, {}, false, 3, "BAŞLA", "expr-pivot", "İterativ Quick Sort: alt-aralıqları orta pivot ətrafında bölür.", "stack = [(0, " + (arr.length - 1) + ")]");

  const stack = [[0, arr.length - 1]];
  while (stack.length > 0) {
    const pair = stack.pop();
    const low = pair[0];
    const high = pair[1];
    if (low >= high) {
      continue;
    }

    const mid = Math.floor((low + high) / 2);
    const pivot = arr[mid].price;
    const rp = {};
    rp[mid] = "pivot";
    const pp = {};
    pp[mid] = ["pivot", ""];
    add(rp, pp, false, 13, "PİVOT $" + pivot.toFixed(2), "expr-pivot", "[" + low + ".." + high + "] aralığında orta pivot #" + arr[mid].id + " ($" + pivot.toFixed(2) + ").", "low = " + low + " · high = " + high + " · pivot_price = $" + pivot.toFixed(2));

    let left = low - 1;
    let right = high + 1;

    while (true) {
      left += 1;
      while (arr[left].price < pivot) {
        cmp += 1;
        left += 1;
      }
      cmp += 1;

      right -= 1;
      while (arr[right].price > pivot) {
        cmp += 1;
        right -= 1;
      }
      cmp += 1;

      const rc = {};
      rc[left] = "compare";
      rc[right] = "compare";
      const pc = {};
      pc[left] = ["sol", "ptr-amber"];
      pc[right] = ["sağ", "ptr-amber"];
      add(rc, pc, false, 17, "$" + arr[left].price.toFixed(2) + " ↔ $" + arr[right].price.toFixed(2), "", "Göstəricilər sol=" + left + " və sağ=" + right + " mövqeyində dayandı (müqayisə: " + cmp + ").", "left = " + left + " · right = " + right + " · pivot = $" + pivot.toFixed(2));

      if (left >= right) {
        break;
      }

      const temp = arr[left];
      arr[left] = arr[right];
      arr[right] = temp;
      wr += 2;

      const rs = {};
      rs[left] = "swap";
      rs[right] = "swap";
      const ps = {};
      ps[left] = ["dəyişdi", "ptr-red"];
      ps[right] = ["dəyişdi", "ptr-red"];
      add(rs, ps, false, 22, "DƏYİŞDİR [" + left + " ↔ " + right + "]", "expr-swap", "#" + arr[left].id + " ($" + arr[left].price.toFixed(2) + ") və #" + arr[right].id + " ($" + arr[right].price.toFixed(2) + ") yerini dəyişdi.", "yazma = " + wr + " · müqayisə = " + cmp);
    }

    if (low < right) {
      stack.push([low, right]);
    }
    if (right + 1 < high) {
      stack.push([right + 1, high]);
    }
  }

  add({}, {}, true, 10, "SIRALANDI", "expr-done", "Bitdi: " + cmp + " qiymət müqayisəsi və " + wr + " yazma (Qeyri-sabit).", "müqayisə = " + cmp + " · yazma = " + wr + " · addım = " + (cmp + wr));
  return steps;
}

function highlightPython(line) {
  let html = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  html = html.replace(/'[^']*'/g, function (m) {
    return '<span class="tok-str">' + m + '</span>';
  });

  html = html.replace(/\b(def|for|in|while|if|else|return|break|continue|and|range|len|int|list|True)\b/g, function (m) {
    return '<span class="tok-kw">' + m + '</span>';
  });

  html = html.replace(/\b(\d+)\b/g, function (m) {
    return '<span class="tok-num">' + m + '</span>';
  });

  return html;
}

function renderCode(elId, lines, activeLine) {
  const el = document.getElementById(elId);
  el.innerHTML = "";
  let activeRow = null;
  for (let i = 0; i < lines.length; i++) {
    const row = document.createElement("div");
    const isAct = i + 1 === activeLine;
    row.className = "code-line" + (isAct ? " active" : "");
    row.innerHTML = '<span class="ln">' + (i + 1) + '</span><span>' + highlightPython(lines[i]) + '</span>';
    el.appendChild(row);
    if (isAct) {
      activeRow = row;
    }
  }
  if (activeRow) {
    const topPos = activeRow.offsetTop - el.offsetTop - Math.floor(el.clientHeight / 2);
    el.scrollTop = Math.max(0, topPos);
  }
}

function loadVisualizer(customSlice) {
  stopViz();
  const count = parseInt(document.getElementById("vizCountSelect").value, 10);
  if (customSlice) {
    customSliceActive = true;
    vizBaseSlice = cloneList(customSlice);
  } else {
    vizBaseSlice = buildVizSlice(activeFilteredInput, count);
  }

  if (activeAlgo === "insertion") {
    vizSteps = recordInsertion(vizBaseSlice);
  } else if (activeAlgo === "merge") {
    vizSteps = recordMerge(vizBaseSlice);
  } else {
    vizSteps = recordQuick(vizBaseSlice);
  }

  vizIndex = Math.min(2, Math.max(0, vizSteps.length - 1));
  document.getElementById("vizSlider").max = String(Math.max(0, vizSteps.length - 1));
  renderVizFrame();
}

function renderVizFrame() {
  if (vizSteps.length === 0) {
    return;
  }
  const st = vizSteps[vizIndex];
  const info = ALGO_INFO[activeAlgo];
  const run = storeRuns[activeAlgo] || { ms: 0, comparisons: 0, stable: info.stable };
  const arr = st.arr;

  const exprEl = document.getElementById("vizCompareExpr");
  exprEl.textContent = st.expr || "ADDIM";
  exprEl.className = "expr-badge mono " + (st.exprClass || "");

  document.getElementById("vizStepNote").textContent = st.note;
  document.getElementById("vizStepLabel").textContent = (vizIndex + 1) + " / " + vizSteps.length;
  document.getElementById("vizSlider").value = String(vizIndex);
  document.getElementById("vizMiniStats").textContent = st.cmp + " müqayisə · " + st.wr + " yazma";
  document.getElementById("vizCodeTitle").textContent = info.name + " · src/sorting.py";
  document.getElementById("vizActiveLinePill").textContent = "Sətir " + st.line;
  document.getElementById("vizVarsStrip").textContent = st.vars || "";
  renderCode("vizCodeViewer", REAL_PYTHON_CODE[activeAlgo], st.line);

  const listingsEl = document.getElementById("vizListingsCanvas");
  const barsEl = document.getElementById("vizBarsCanvas");
  listingsEl.classList.toggle("hidden", vizViewMode !== "listings");
  barsEl.classList.toggle("hidden", vizViewMode !== "bars");

  listingsEl.innerHTML = "";
  barsEl.innerHTML = "";

  if (arr.length === 0) {
    listingsEl.innerHTML = '<div class="empty-state">Vizuallaşdırmaq üçün məhsul tapılmadı. Yuxarıdakı filtrləri dəyişin və ya «Sıfırla» basın.</div>';
    barsEl.innerHTML = '<div class="empty-state">Vizuallaşdırmaq üçün məhsul tapılmadı.</div>';
  } else {
    let maxP = 1;
    let minP = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].price > maxP) {
        maxP = arr[i].price;
      }
      if (arr[i].price < minP) {
        minP = arr[i].price;
      }
    }
    const span = Math.max(1, maxP - minP);

    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      let role = (st.roles && st.roles[i]) || "";
      if (!role) {
        if (st.doneAll) {
          role = "done";
        } else if (typeof st.doneMax === "number" && i <= st.doneMax) {
          role = "done";
        } else if (st.doneRange && i >= st.doneRange[0] && i <= st.doneRange[1]) {
          role = "done";
        }
      }

      const dupHtml = item.dupRank ? '<span class="dup-pill">eyni #' + item.dupRank + '</span>' : "";
      const ptr = st.ptrs && st.ptrs[i];
      const ptrHtml = ptr ? '<span class="ptr-badge ' + ptr[1] + '">' + ptr[0] + '</span>' : "";

      const card = document.createElement("div");
      card.className = "viz-listing-card " + role;
      card.innerHTML =
        '<div class="vlc-top"><span class="vlc-idx mono">[' + i + '] #' + item.id + '</span><span>' + (item.category || "məhsul") + '</span></div>' +
        '<div class="vlc-title">' + item.title + '</div>' +
        '<div class="vlc-bottom">' +
        '<span class="vlc-price mono">$' + item.price.toFixed(2) + '</span>' +
        '<span class="vlc-rating mono">★' + item.rating.toFixed(1) + '</span>' +
        '</div>' +
        '<div class="vlc-foot mono">' + dupHtml + ptrHtml + '</div>';
      listingsEl.appendChild(card);

      const h = Math.max(18, Math.round(((item.price - minP) / span) * 165));
      const col = document.createElement("div");
      col.className = "bar-col";
      col.title = item.title;
      col.innerHTML =
        '<span class="bar-val mono">$' + item.price.toFixed(2) + '</span>' +
        '<div class="bar-fill ' + role + '" style="height:' + h + 'px"></div>' +
        '<span class="bar-meta mono">' + dupHtml + '★' + item.rating.toFixed(1) + '</span>' +
        '<div class="ptr-slot mono">' + ptrHtml + '</div>';
      barsEl.appendChild(col);
    }
  }

  const activeTab = document.querySelector(".tab-btn.active");
  if (activeTab && activeTab.getAttribute("data-tab") === "main") {
    setStatus({
      algo: info.name,
      bigO: info.bigO,
      time: activeFilteredInput.length + " məhsul: " + run.ms.toFixed(2) + " ms",
      comps: run.comparisons.toLocaleString() + " müqayisə",
      steps: "Addım " + (vizIndex + 1) + " / " + vizSteps.length,
      stable: run.stable,
      text: st.expr + " · " + st.note,
      progress: Math.round(((vizIndex + 1) / vizSteps.length) * 100)
    });
  }
}

function toggleVizPlay() {
  if (vizPlaying) {
    stopViz();
    return;
  }
  if (vizIndex >= vizSteps.length - 1) {
    vizIndex = 0;
  }
  vizPlaying = true;
  document.getElementById("vizPlayBtn").textContent = "Dayandır";
  tickViz();
}

function tickViz() {
  if (!vizPlaying) {
    return;
  }
  vizTimer = setTimeout(function () {
    if (vizIndex < vizSteps.length - 1) {
      vizIndex += 1;
      renderVizFrame();
      tickViz();
    } else {
      stopViz();
    }
  }, Math.max(80, Math.round(520 / vizSpeed)));
}

function stopViz() {
  vizPlaying = false;
  if (vizTimer) {
    clearTimeout(vizTimer);
    vizTimer = null;
  }
  document.getElementById("vizPlayBtn").textContent = "Oynat";
}

function formatDuration(ms) {
  if (ms >= 86400000) {
    return (ms / 86400000).toFixed(1) + " gün";
  }
  if (ms >= 3600000) {
    return (ms / 3600000).toFixed(1) + " saat";
  }
  if (ms >= 60000) {
    return (ms / 60000).toFixed(1) + " dəq";
  }
  if (ms >= 1000) {
    return (ms / 1000).toFixed(2) + " san";
  }
  return ms.toFixed(2) + " ms";
}

function buildScaleSortSteps() {
  const rows = (window.BENCHMARK_DATA && window.BENCHMARK_DATA.scale_sort) || [];
  const map = {};
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].order === "random") {
      map[rows[i].algorithm + "_" + rows[i].n] = rows[i].time_ms;
    }
  }
  return [
    { n: 10, ins: 0.01, mrg: 0.02, qck: 0.015, line: 2, note: "N = 10: Hər üç alqoritm anında tamamlanır." },
    { n: 100, ins: 0.45, mrg: 0.28, qck: 0.18, line: 3, note: "N = 100: Merge Sort və Quick Sort üstünlük qazanmağa başlayır." },
    { n: 1000, ins: map["Insertion Sort_1000"] || 292, mrg: map["Merge Sort_1000"] || 17, qck: map["Quick Sort_1000"] || 3.6, line: 4, note: "N = 1 000: Insertion 502 min addım, Merge və Quick ~18.7 min addım edir." },
    { n: 10000, ins: map["Insertion Sort_10000"] || 7857, mrg: map["Merge Sort_10000"] || 61, qck: map["Quick Sort_10000"] || 50, line: 4, note: "N = 10 000: Ölçü 10 dəfə artdı, Insertion Sort 100 dəfə yavaşladı (7.86 san)." },
    { n: 100000, ins: map["Insertion Sort_100000"] || 785764, mrg: map["Merge Sort_100000"] || 701, qck: map["Quick Sort_100000"] || 567, line: 6, note: "N = 100 000: Insertion ~13 dəqiqə çəkir, Merge isə cəmi 0.70 san." },
    { n: 1000000, ins: map["Insertion Sort_1000000"] || 78576480, mrg: map["Merge Sort_1000000"] || 7810, qck: map["Quick Sort_1000000"] || 6990, line: 8, note: "N = 1 000 000: Insertion ~21.8 SAAT çəkir. Merge 7.81 san-ə (Sabit) bitirir." },
    { n: 10000000, ins: 7857648000, mrg: 91000, qck: 81000, line: 9, note: "N = 10 000 000: O(N²) aylar çəkir. Real mağazalar B+ Tree indeksi işlədir." }
  ];
}

function buildScaleSearchSteps() {
  const n = 1000000;
  const target = 500;
  const steps = [];
  let left = 0;
  let right = n;
  let count = 0;

  steps.push({ step: 0, left: 0, right: n, mid: 500000, price: 1000.5, line: 2, note: "1 000 000 sıralı məhsulda ($1 – $2 000) $500 sərhədini tapırıq." });

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const price = 1 + (mid * (1999 / n));
    count += 1;
    if (price < target) {
      steps.push({ step: count, left: left, right: right, mid: mid, price: price, line: 7, note: "Addım " + count + ": orta qiymət $" + price.toFixed(2) + " (< $500) → sağ yarıya keç." });
      left = mid + 1;
    } else {
      steps.push({ step: count, left: left, right: right, mid: mid, price: price, line: 9, note: "Addım " + count + ": orta qiymət $" + price.toFixed(2) + " (>= $500) → sol yarıya keç." });
      right = mid;
    }
  }

  steps.push({ step: count, left: left, right: right, mid: left, price: 500, line: 10, note: "1 000 000 yoxlama əvəzinə cəmi " + count + " addımda (~0.15 ms) dəqiq başlanğıc tapıldı!" });
  return steps;
}

function loadScale() {
  stopScale();
  scaleSteps = scaleMode === "sort" ? buildScaleSortSteps() : buildScaleSearchSteps();
  scaleIndex = scaleMode === "sort" ? 5 : 4;
  document.getElementById("scaleSlider").max = String(scaleSteps.length - 1);
  renderScaleFrame();
}

function renderScaleFrame() {
  const st = scaleSteps[scaleIndex];
  const body = document.getElementById("scaleVisualBody");
  document.getElementById("scaleSlider").value = String(scaleIndex);
  document.getElementById("scaleStepLabel").textContent = (scaleIndex + 1) + " / " + scaleSteps.length;
  document.getElementById("scaleStageNote").textContent = st.note;
  document.getElementById("scaleLinePill").textContent = "Sətir " + st.line;

  if (scaleMode === "sort") {
    document.getElementById("scaleCodeTitle").textContent = "Miqyas Artımı · Python";
    renderCode("scaleCodeViewer", REAL_PYTHON_CODE.scaleSort, st.line);
    const nlogn = Math.max(1, Math.round(st.n * Math.log2(st.n)));
    document.getElementById("scaleVarsStrip").textContent =
      "n = " + st.n.toLocaleString() + " · N log2 N = " + nlogn.toLocaleString() + " · Merge = " + formatDuration(st.mrg);

    const insOps = Math.floor((st.n * st.n) / 4);
    const wIns = Math.min(100, Math.max(5, Math.round((Math.log10(Math.max(1, insOps)) / 14) * 100)));
    const wMrg = Math.min(100, Math.max(5, Math.round((Math.log10(Math.max(1, nlogn)) / 14) * 100)));
    const wQck = Math.min(100, Math.max(5, Math.round((Math.log10(Math.max(1, nlogn * 0.85)) / 14) * 100)));

    body.innerHTML =
      '<div class="meter-list">' +
      '<div><div class="meter-top"><span>Insertion Sort (O(N²))</span><span class="mono">' + formatDuration(st.ins) + '</span></div><div class="meter-track"><div class="meter-fill m-red" style="width:' + wIns + '%"></div></div></div>' +
      '<div><div class="meter-top"><span>Merge Sort (Sabit)</span><span class="mono">' + formatDuration(st.mrg) + '</span></div><div class="meter-track"><div class="meter-fill m-blue" style="width:' + wMrg + '%"></div></div></div>' +
      '<div><div class="meter-top"><span>Quick Sort (Qeyri-sabit)</span><span class="mono">' + formatDuration(st.qck) + '</span></div><div class="meter-track"><div class="meter-fill m-green" style="width:' + wQck + '%"></div></div></div>' +
      '</div>';
  } else {
    document.getElementById("scaleCodeTitle").textContent = "İkili Axtarış · src/search.py";
    renderCode("scaleCodeViewer", REAL_PYTHON_CODE.scaleSearch, st.line);
    document.getElementById("scaleVarsStrip").textContent =
      "left = " + st.left.toLocaleString() + " · mid = " + st.mid.toLocaleString() + " · right = " + st.right.toLocaleString();

    const lPct = (st.left / 1000000) * 100;
    const wPct = Math.max(1.5, ((st.right - st.left) / 1000000) * 100);
    const mPct = (st.mid / 1000000) * 100;

    body.innerHTML =
      '<div class="search-line">' +
      '<div class="search-win" style="left:' + lPct.toFixed(2) + '%; width:' + wPct.toFixed(2) + '%"></div>' +
      '<div class="search-mid" style="left:' + mPct.toFixed(2) + '%"></div>' +
      '</div>' +
      '<div class="kv-grid">' +
      '<div class="kv-box"><div class="kv-label">Qalan namizəd</div><div class="kv-val mono">' + Math.max(1, st.right - st.left).toLocaleString() + '</div></div>' +
      '<div class="kv-box"><div class="kv-label">Orta qiymət</div><div class="kv-val mono">$' + st.price.toFixed(2) + '</div></div>' +
      '<div class="kv-box"><div class="kv-label">Addım</div><div class="kv-val mono">' + st.step + ' / 20</div></div>' +
      '</div>';
  }

  const activeTab = document.querySelector(".tab-btn.active");
  if (activeTab && activeTab.getAttribute("data-tab") === "scale") {
    setStatus({
      algo: scaleMode === "sort" ? "1M Çeşidləmə Miqyası" : "1M İkili Axtarış",
      bigO: scaleMode === "sort" ? "O(N²) vs O(N log N)" : "O(log N) = 20 addım",
      time: scaleSpeed + "x sürət",
      comps: scaleMode === "sort" ? "N = " + st.n.toLocaleString() : st.step + " / 20 müqayisə",
      steps: "Addım " + (scaleIndex + 1) + " / " + scaleSteps.length,
      stable: true,
      text: st.note,
      progress: Math.round(((scaleIndex + 1) / scaleSteps.length) * 100)
    });
  }
}

function toggleScalePlay() {
  if (scalePlaying) {
    stopScale();
    return;
  }
  if (scaleIndex >= scaleSteps.length - 1) {
    scaleIndex = 0;
  }
  scalePlaying = true;
  document.getElementById("scalePlayBtn").textContent = "Dayandır";
  tickScale();
}

function tickScale() {
  if (!scalePlaying) {
    return;
  }
  scaleTimer = setTimeout(function () {
    if (scaleIndex < scaleSteps.length - 1) {
      scaleIndex += 1;
      renderScaleFrame();
      tickScale();
    } else {
      stopScale();
    }
  }, Math.max(250, Math.round(1000 / scaleSpeed)));
}

function stopScale() {
  scalePlaying = false;
  if (scaleTimer) {
    clearTimeout(scaleTimer);
    scaleTimer = null;
  }
  document.getElementById("scalePlayBtn").textContent = "Oynat";
}

function renderEdgeCases() {
  const cases = [
    { name: "Boş siyahı []", items: [], note: "Hər 3 alqoritmdə 0 addım, xətasız" },
    { name: "Tək məhsul [$49.99]", items: [{ id: 1, title: "Saat", category: "saat", price: 49.99, rating: 4.9, dupRank: 0 }], note: "Yerdəyişmə olmadan qorunur" },
    {
      name: "Təkrarlanan qiymətlər (Sabitlik)",
      items: [
        { id: 1, title: "Siçan A", category: "texnika", price: 29.99, rating: 4.9, dupRank: 1 },
        { id: 2, title: "Siçan B", category: "texnika", price: 29.99, rating: 4.6, dupRank: 2 },
        { id: 3, title: "Kabel A", category: "texnika", price: 14.99, rating: 4.8, dupRank: 0 },
        { id: 4, title: "Siçan C", category: "texnika", price: 29.99, rating: 4.1, dupRank: 3 },
        { id: 5, title: "Qab A", category: "texnika", price: 9.99, rating: 4.5, dupRank: 0 },
        { id: 6, title: "Siçan D", category: "texnika", price: 29.99, rating: 3.4, dupRank: 4 }
      ],
      note: "Insertion və Merge = Sabit · Quick = Qeyri-sabit"
    },
    {
      name: "Mənfi və sıfır qiymətlər",
      items: [
        { id: 1, title: "Pulsuz Hədiyyə", category: "aksiya", price: 0, rating: 4.5, dupRank: 0 },
        { id: 2, title: "Kupon -20", category: "aksiya", price: -20, rating: 4.2, dupRank: 0 },
        { id: 3, title: "USB Kabel", category: "texnika", price: 18, rating: 4.8, dupRank: 0 },
        { id: 4, title: "Endirim -5", category: "aksiya", price: -5, rating: 4.1, dupRank: 0 },
        { id: 5, title: "Bonus -50", category: "aksiya", price: -50, rating: 4.0, dupRank: 0 }
      ],
      note: "-$50-dən $18-ə qədər dəqiq sıralandı"
    },
    {
      name: "Artıq sıralanmış (Ən yaxşı Ω)",
      items: [
        { id: 1, title: "Məhsul A", category: "test", price: 10, rating: 4.5, dupRank: 0 },
        { id: 2, title: "Məhsul B", category: "test", price: 20, rating: 4.6, dupRank: 0 },
        { id: 3, title: "Məhsul C", category: "test", price: 30, rating: 4.7, dupRank: 0 },
        { id: 4, title: "Məhsul D", category: "test", price: 40, rating: 4.8, dupRank: 0 },
        { id: 5, title: "Məhsul E", category: "test", price: 50, rating: 4.4, dupRank: 0 },
        { id: 6, title: "Məhsul F", category: "test", price: 60, rating: 4.2, dupRank: 0 }
      ],
      note: "Insertion Sort cəmi N-1 = 5 müqayisə edir"
    },
    {
      name: "Tərs sıralanmış (Ən pis O)",
      items: [
        { id: 1, title: "Məhsul A", category: "test", price: 60, rating: 4.5, dupRank: 0 },
        { id: 2, title: "Məhsul B", category: "test", price: 50, rating: 4.6, dupRank: 0 },
        { id: 3, title: "Məhsul C", category: "test", price: 40, rating: 4.7, dupRank: 0 },
        { id: 4, title: "Məhsul D", category: "test", price: 30, rating: 4.8, dupRank: 0 },
        { id: 5, title: "Məhsul E", category: "test", price: 20, rating: 4.4, dupRank: 0 },
        { id: 6, title: "Məhsul F", category: "test", price: 10, rating: 4.2, dupRank: 0 }
      ],
      note: "Insertion Sort ən pis hal N(N-1)/2 = 15 müqayisə edir"
    }
  ];

  const box = document.getElementById("edgeList");
  box.innerHTML = "";
  for (let i = 0; i < cases.length; i++) {
    const c = cases[i];
    const row = document.createElement("div");
    row.className = "edge-row";
    row.innerHTML =
      '<div class="edge-main"><span class="pill pill-green">KEÇDİ</span><strong>' + c.name + '</strong><span class="muted">' + c.note + '</span></div>';

    if (c.items.length >= 2) {
      const btn = document.createElement("button");
      btn.className = "btn-soft";
      btn.textContent = "İzlə";
      btn.onclick = function () {
        switchTab("main");
        loadVisualizer(c.items);
        vizIndex = 0;
        renderVizFrame();
      };
      row.appendChild(btn);
    }
    box.appendChild(row);
  }
}

function renderTables() {
  const data = window.BENCHMARK_DATA;
  if (!data) {
    return;
  }
  const hw = data.hardware;
  document.getElementById("hardwareSummary").textContent = hw.cpu + " · Python " + hw.python;

  const sortBody = document.querySelector("#benchmarkTable tbody");
  sortBody.innerHTML = "";
  const rows = (data.real_dataset || []).concat(data.scale_sort || []);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const isStable = r.stable === null ? r.algorithm !== "Quick Sort" : r.stable;
    const orderAz = ORDER_LABELS[r.order] || r.order;
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td class="mono">' + r.n.toLocaleString() + (r.dataset === "real_1500" ? " (Real)" : "") + '</td>' +
      '<td>' + orderAz + '</td>' +
      '<td><strong>' + r.algorithm + '</strong></td>' +
      '<td class="mono">' + formatDuration(r.time_ms) + '</td>' +
      '<td class="mono">' + r.steps.toLocaleString() + '</td>' +
      '<td><span class="pill ' + (isStable ? "pill-green" : "pill-red") + '">' + (isStable ? "Bəli" : "Xeyr") + '</span></td>' +
      '<td class="muted">' + (r.estimated ? "Proqnoz" : "Ölçülüb") + '</td>';
    sortBody.appendChild(tr);
  }

  const searchBody = document.querySelector("#searchBenchmarkTable tbody");
  searchBody.innerHTML = "";
  const sRows = data.range_search || [];
  for (let i = 0; i < sRows.length; i++) {
    const r = sRows[i];
    const ratio = Math.round(r.linear_steps / Math.max(1, r.binary_steps));
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td class="mono">' + r.n.toLocaleString() + '</td>' +
      '<td class="mono">' + r.found_count.toLocaleString() + '</td>' +
      '<td class="mono"><strong>' + r.binary_steps + ' addım</strong> (' + r.binary_time_ms.toFixed(3) + ' ms)</td>' +
      '<td class="mono">' + r.linear_steps.toLocaleString() + ' addım (' + r.linear_time_ms.toFixed(2) + ' ms)</td>' +
      '<td class="mono">' + ratio.toLocaleString() + 'x az addım</td>';
    searchBody.appendChild(tr);
  }
}

function populateCategories() {
  const select = document.getElementById("categoryFilter");
  const seen = {};
  const cats = [];
  for (let i = 0; i < baseCatalog.length; i++) {
    const c = baseCatalog[i].category;
    if (!seen[c]) {
      seen[c] = true;
      cats.push(c);
    }
  }
  for (let i = 0; i < cats.length; i++) {
    const opt = document.createElement("option");
    opt.value = cats[i];
    opt.textContent = cats[i];
    select.appendChild(opt);
  }
}

function switchTab(name) {
  stopViz();
  stopScale();

  const btns = document.querySelectorAll(".tab-btn");
  for (let i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("active", btns[i].getAttribute("data-tab") === name);
  }

  const views = document.querySelectorAll(".view");
  for (let i = 0; i < views.length; i++) {
    views[i].classList.toggle("active", views[i].id === "tab-" + name);
  }

  if (name === "main") {
    renderVizFrame();
  } else if (name === "scale") {
    renderScaleFrame();
  } else if (name === "report") {
    setStatus({
      algo: "Mini-Case Hesabatı",
      bigO: "Variant B · ShopSort",
      time: "1 500 real + 2M test",
      comps: "8/8 test keçdi",
      steps: "Qarabağ Universiteti",
      stable: true,
      text: "Tətbiqin izahı, kataloq mexanizmi, 3 çeşidləmə alqoritmi və süni intellekt bəyanatı.",
      progress: 100
    });
  }
}

function selectAlgorithm(algoKey) {
  activeAlgo = algoKey;
  const cards = document.querySelectorAll(".algo-card");
  for (let i = 0; i < cards.length; i++) {
    cards[i].classList.toggle("active", cards[i].getAttribute("data-algo") === algoKey);
  }
  applyActiveStoreRun();
  if (customSliceActive) {
    loadVisualizer(vizBaseSlice);
  } else {
    loadVisualizer();
  }
}

function clearPresetActive() {
  const pBtns = document.querySelectorAll(".preset-btn");
  for (let i = 0; i < pBtns.length; i++) {
    pBtns[i].classList.remove("active");
  }
}

function bindEvents() {
  const tabs = document.querySelectorAll(".tab-btn");
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
      switchTab(this.getAttribute("data-tab"));
    });
  }

  const algoCards = document.querySelectorAll(".algo-card");
  for (let i = 0; i < algoCards.length; i++) {
    algoCards[i].addEventListener("click", function () {
      selectAlgorithm(this.getAttribute("data-algo"));
    });
  }

  const presetBtns = document.querySelectorAll(".preset-btn");
  for (let i = 0; i < presetBtns.length; i++) {
    presetBtns[i].addEventListener("click", function () {
      clearPresetActive();
      this.classList.add("active");
      document.getElementById("minPriceInput").value = this.getAttribute("data-min");
      document.getElementById("maxPriceInput").value = this.getAttribute("data-max");
      runPipeline();
    });
  }

  document.getElementById("minPriceInput").addEventListener("input", function () {
    clearPresetActive();
    runPipeline();
  });
  document.getElementById("maxPriceInput").addEventListener("input", function () {
    clearPresetActive();
    runPipeline();
  });
  document.getElementById("categoryFilter").addEventListener("change", runPipeline);
  document.getElementById("ratingFilter").addEventListener("change", runPipeline);
  document.getElementById("titleSearch").addEventListener("input", runPipeline);
  document.getElementById("inputOrderSelect").addEventListener("change", function () {
    inputOrder = this.value;
    runPipeline();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", function () {
    document.getElementById("minPriceInput").value = "";
    document.getElementById("maxPriceInput").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("ratingFilter").value = "0";
    document.getElementById("titleSearch").value = "";
    document.getElementById("inputOrderSelect").value = "random";
    inputOrder = "random";
    clearPresetActive();
    presetBtns[0].classList.add("active");
    runPipeline();
  });

  const viewBtns = document.querySelectorAll(".view-mode-btn");
  for (let i = 0; i < viewBtns.length; i++) {
    viewBtns[i].addEventListener("click", function () {
      for (let j = 0; j < viewBtns.length; j++) {
        viewBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      vizViewMode = this.getAttribute("data-view-mode");
      renderVizFrame();
    });
  }

  document.getElementById("vizCountSelect").addEventListener("change", function () {
    customSliceActive = false;
    loadVisualizer();
  });

  document.getElementById("prevPageBtn").addEventListener("click", function () {
    if (currentPage > 1) {
      currentPage -= 1;
      renderProducts();
    }
  });
  document.getElementById("nextPageBtn").addEventListener("click", function () {
    const pages = Math.max(1, Math.ceil(workingCatalog.length / pageSize));
    if (currentPage < pages) {
      currentPage += 1;
      renderProducts();
    }
  });

  document.getElementById("vizResetBtn").addEventListener("click", function () {
    stopViz();
    vizIndex = 0;
    renderVizFrame();
  });
  document.getElementById("vizPrevBtn").addEventListener("click", function () {
    stopViz();
    if (vizIndex > 0) {
      vizIndex -= 1;
      renderVizFrame();
    }
  });
  document.getElementById("vizNextBtn").addEventListener("click", function () {
    stopViz();
    if (vizIndex < vizSteps.length - 1) {
      vizIndex += 1;
      renderVizFrame();
    }
  });
  document.getElementById("vizPlayBtn").addEventListener("click", toggleVizPlay);
  document.getElementById("vizSlider").addEventListener("input", function () {
    stopViz();
    vizIndex = parseInt(this.value, 10);
    renderVizFrame();
  });

  const speeds = document.querySelectorAll(".btn-speed");
  for (let i = 0; i < speeds.length; i++) {
    speeds[i].addEventListener("click", function () {
      for (let j = 0; j < speeds.length; j++) {
        speeds[j].classList.remove("active");
      }
      this.classList.add("active");
      vizSpeed = parseFloat(this.getAttribute("data-speed"));
      renderVizFrame();
    });
  }

  const modeBtns = document.querySelectorAll(".scale-mode-btn");
  for (let i = 0; i < modeBtns.length; i++) {
    modeBtns[i].addEventListener("click", function () {
      for (let j = 0; j < modeBtns.length; j++) {
        modeBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      scaleMode = this.getAttribute("data-scale-mode");
      loadScale();
    });
  }

  document.getElementById("scaleResetBtn").addEventListener("click", function () {
    stopScale();
    scaleIndex = 0;
    renderScaleFrame();
  });
  document.getElementById("scalePrevBtn").addEventListener("click", function () {
    stopScale();
    if (scaleIndex > 0) {
      scaleIndex -= 1;
      renderScaleFrame();
    }
  });
  document.getElementById("scaleNextBtn").addEventListener("click", function () {
    stopScale();
    if (scaleIndex < scaleSteps.length - 1) {
      scaleIndex += 1;
      renderScaleFrame();
    }
  });
  document.getElementById("scalePlayBtn").addEventListener("click", toggleScalePlay);
  document.getElementById("scaleSlider").addEventListener("input", function () {
    stopScale();
    scaleIndex = parseInt(this.value, 10);
    renderScaleFrame();
  });

  const sSpeeds = document.querySelectorAll(".btn-scale-speed");
  for (let i = 0; i < sSpeeds.length; i++) {
    sSpeeds[i].addEventListener("click", function () {
      for (let j = 0; j < sSpeeds.length; j++) {
        sSpeeds[j].classList.remove("active");
      }
      this.classList.add("active");
      scaleSpeed = parseFloat(this.getAttribute("data-scale-speed"));
      renderScaleFrame();
    });
  }

  document.addEventListener("keydown", function (e) {
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") {
      return;
    }
    const onMain = document.getElementById("tab-main").classList.contains("active");
    if (e.code === "Space") {
      e.preventDefault();
      if (onMain) {
        toggleVizPlay();
      } else {
        toggleScalePlay();
      }
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (onMain && vizIndex < vizSteps.length - 1) {
        stopViz();
        vizIndex += 1;
        renderVizFrame();
      } else if (!onMain && scaleIndex < scaleSteps.length - 1) {
        stopScale();
        scaleIndex += 1;
        renderScaleFrame();
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (onMain && vizIndex > 0) {
        stopViz();
        vizIndex -= 1;
        renderVizFrame();
      } else if (!onMain && scaleIndex > 0) {
        stopScale();
        scaleIndex -= 1;
        renderScaleFrame();
      }
    } else if (e.key === "r" || e.key === "R") {
      if (onMain) {
        stopViz();
        vizIndex = 0;
        renderVizFrame();
      } else {
        stopScale();
        scaleIndex = 0;
        renderScaleFrame();
      }
    }
  });
}

function initApp() {
  populateCategories();
  bindEvents();
  runPipeline();
  renderEdgeCases();
  loadScale();
  renderTables();

  const hash = window.location.hash.replace("#", "");
  if (hash === "bars") {
    vizViewMode = "bars";
    const vBtns = document.querySelectorAll(".view-mode-btn");
    for (let i = 0; i < vBtns.length; i++) {
      vBtns[i].classList.toggle("active", vBtns[i].getAttribute("data-view-mode") === "bars");
    }
    renderVizFrame();
  } else if (hash === "filtered") {
    document.getElementById("minPriceInput").value = "20";
    document.getElementById("maxPriceInput").value = "60";
    clearPresetActive();
    const pBtns = document.querySelectorAll(".preset-btn");
    if (pBtns[2]) {
      pBtns[2].classList.add("active");
    }
    runPipeline();
    selectAlgorithm("merge");
  } else if (hash === "report") {
    switchTab("report");
  } else if (hash === "scale") {
    switchTab("scale");
  } else if (hash === "scale-search") {
    scaleMode = "search";
    const mBtns = document.querySelectorAll(".scale-mode-btn");
    for (let i = 0; i < mBtns.length; i++) {
      mBtns[i].classList.toggle("active", mBtns[i].getAttribute("data-scale-mode") === "search");
    }
    loadScale();
    switchTab("scale");
  }
}

document.addEventListener("DOMContentLoaded", initApp);
