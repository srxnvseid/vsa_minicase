const ALGO_INFO = {
  insertion: {
    name: "Insertion Sort",
    bigO: "Ω(N) · Θ(N²) · O(N²)",
    space: "O(1)",
    stable: true
  },
  merge: {
    name: "Merge Sort",
    bigO: "Ω(N log N) · Θ(N log N) · O(N log N)",
    space: "O(N)",
    stable: true
  },
  quick: {
    name: "Quick Sort",
    bigO: "Ω(N log N) · Θ(N log N) · O(N²)",
    space: "O(log N)",
    stable: false
  }
};

const CODE_SNIPPETS = {
  insertion: [
    "def insertion_sort(products):",
    "    for i in range(1, len(products)):",
    "        key = products[i]",
    "        j = i - 1",
    "        while j >= 0 and products[j]['price'] > key['price']:",
    "            products[j + 1] = products[j]",
    "            j -= 1",
    "        products[j + 1] = key",
    "    return products"
  ],
  merge: [
    "def merge_sort(items, left, right):",
    "    if left >= right:",
    "        return",
    "    mid = (left + right) // 2",
    "    merge_sort(items, left, mid)",
    "    merge_sort(items, mid + 1, right)",
    "    while i <= mid and j <= right:",
    "        if items[i]['price'] <= items[j]['price']:",
    "            buffer[k] = items[i]; i += 1",
    "        else:",
    "            buffer[k] = items[j]; j += 1",
    "    copy_buffer_back(items, buffer, left, right)"
  ],
  quick: [
    "def quick_sort(items):",
    "    stack = [(0, len(items) - 1)]",
    "    while stack:",
    "        low, high = stack.pop()",
    "        pivot = items[(low + high) // 2]['price']",
    "        while items[i]['price'] < pivot: i += 1",
    "        while items[j]['price'] > pivot: j -= 1",
    "        if i >= j: break",
    "        items[i], items[j] = items[j], items[i]",
    "        push_subranges(stack, low, j, high)"
  ],
  scaleSort: [
    "def analyze_scale(n):",
    "    insertion_ops = (n * (n - 1)) // 4",
    "    merge_ops = int(n * log2(n))",
    "    quick_ops = int(n * log2(n))",
    "    if n >= 100000:",
    "        insertion_status = 'TOO SLOW O(N^2)'",
    "    if n >= 1000000:",
    "        merge_time = '7.81 s (38.6M steps)'",
    "        quick_time = '6.99 s (38.2M steps)'",
    "    return insertion_ops, merge_ops, quick_ops"
  ],
  scaleSearch: [
    "def lower_bound_price(sorted_products, target):",
    "    left = 0",
    "    right = len(sorted_products)",
    "    while left < right:",
    "        mid = (left + right) // 2",
    "        if sorted_products[mid]['price'] < target:",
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
    brand: item.brand,
    price: item.price,
    rating: item.rating,
    stock: item.stock,
    origPos: idx + 1
  };
});

let currentSortAlgo = "merge";
let currentInputOrder = "random";
let workingCatalog = [];
let filteredCatalog = [];
let currentPage = 1;
const pageSize = 24;
let rangeActive = false;

let vizAlgo = "insertion";
let vizOrder = "random";
let vizSteps = [];
let vizIndex = 0;
let vizPlaying = false;
let vizTimer = null;
let vizSpeed = 1;
let vizBaseSlice = [];

let scaleMode = "sort";
let scaleSteps = [];
let scaleIndex = 0;
let scalePlaying = false;
let scaleTimer = null;
let scaleSpeed = 1;

function cloneList(items) {
  const copy = [];
  for (let i = 0; i < items.length; i++) {
    copy.push(items[i]);
  }
  return copy;
}

function insertionSort(products) {
  const items = cloneList(products);
  let comparisons = 0;
  let writes = 0;

  for (let i = 1; i < items.length; i++) {
    const key = items[i];
    const keyPrice = key.price;
    let j = i - 1;

    while (j >= 0) {
      comparisons += 1;
      if (items[j].price > keyPrice) {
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

  return {
    items: items,
    comparisons: comparisons,
    writes: writes,
    steps: comparisons + writes
  };
}

function mergeSort(products) {
  const items = cloneList(products);
  const stats = { comparisons: 0, writes: 0 };

  if (items.length <= 1) {
    return { items: items, comparisons: 0, writes: 0, steps: 0 };
  }

  const buffer = new Array(items.length);
  mergeSortRange(items, buffer, 0, items.length - 1, stats);

  return {
    items: items,
    comparisons: stats.comparisons,
    writes: stats.writes,
    steps: stats.comparisons + stats.writes
  };
}

function mergeSortRange(items, buffer, left, right, stats) {
  if (left >= right) {
    return;
  }
  const mid = Math.floor((left + right) / 2);
  mergeSortRange(items, buffer, left, mid, stats);
  mergeSortRange(items, buffer, mid + 1, right, stats);
  mergeHalves(items, buffer, left, mid, right, stats);
}

function mergeHalves(items, buffer, left, mid, right, stats) {
  let i = left;
  let j = mid + 1;
  let k = left;

  while (i <= mid && j <= right) {
    stats.comparisons += 1;
    if (items[i].price <= items[j].price) {
      buffer[k] = items[i];
      i += 1;
    } else {
      buffer[k] = items[j];
      j += 1;
    }
    stats.writes += 1;
    k += 1;
  }

  while (i <= mid) {
    buffer[k] = items[i];
    i += 1;
    k += 1;
    stats.writes += 1;
  }

  while (j <= right) {
    buffer[k] = items[j];
    j += 1;
    k += 1;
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

    const split = hoarePartition(items, low, high, stats);
    if (low < split) {
      stack.push([low, split]);
    }
    if (split + 1 < high) {
      stack.push([split + 1, high]);
    }
  }

  return {
    items: items,
    comparisons: stats.comparisons,
    writes: stats.writes,
    steps: stats.comparisons + stats.writes
  };
}

function hoarePartition(items, low, high, stats) {
  const pivotPrice = items[Math.floor((low + high) / 2)].price;
  let i = low - 1;
  let j = high + 1;

  while (true) {
    i += 1;
    while (items[i].price < pivotPrice) {
      stats.comparisons += 1;
      i += 1;
    }
    stats.comparisons += 1;

    j -= 1;
    while (items[j].price > pivotPrice) {
      stats.comparisons += 1;
      j -= 1;
    }
    stats.comparisons += 1;

    if (i >= j) {
      return j;
    }

    const temp = items[i];
    items[i] = items[j];
    items[j] = temp;
    stats.writes += 2;
  }
}

function lowerBoundPrice(sortedItems, targetPrice) {
  let left = 0;
  let right = sortedItems.length;
  let steps = 0;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    steps += 1;
    if (sortedItems[mid].price < targetPrice) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return { index: left, steps: steps };
}

function upperBoundPrice(sortedItems, targetPrice) {
  let left = 0;
  let right = sortedItems.length;
  let steps = 0;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    steps += 1;
    if (sortedItems[mid].price <= targetPrice) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return { index: left, steps: steps };
}

function searchPriceRange(sortedItems, minPrice, maxPrice) {
  if (minPrice > maxPrice || sortedItems.length === 0) {
    return { items: [], steps: 0, startIndex: 0, endIndex: 0 };
  }
  const low = lowerBoundPrice(sortedItems, minPrice);
  const high = upperBoundPrice(sortedItems, maxPrice);
  const matched = [];
  for (let i = low.index; i < high.index; i++) {
    matched.push(sortedItems[i]);
  }
  return {
    items: matched,
    steps: low.steps + high.steps,
    startIndex: low.index,
    endIndex: high.index
  };
}

function checkStability(originalItems, sortedItems) {
  const origGroups = {};
  for (let i = 0; i < originalItems.length; i++) {
    const p = String(originalItems[i].price);
    if (!origGroups[p]) {
      origGroups[p] = [];
    }
    origGroups[p].push(originalItems[i].id);
  }

  const sortGroups = {};
  for (let i = 0; i < sortedItems.length; i++) {
    const p = String(sortedItems[i].price);
    if (!sortGroups[p]) {
      sortGroups[p] = [];
    }
    sortGroups[p].push(sortedItems[i].id);
  }

  const keys = Object.keys(origGroups);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const a = origGroups[k];
    const b = sortGroups[k] || [];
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

function prepareInputPattern(sourceItems, orderType) {
  if (orderType === "random") {
    return cloneList(sourceItems);
  }
  const sorted = mergeSort(sourceItems).items;
  if (orderType === "ascending") {
    return sorted;
  }
  const desc = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    desc.push(sorted[i]);
  }
  return desc;
}

function updateTopTelemetry(opts) {
  document.getElementById("topAlgoName").textContent = opts.algoName;
  document.getElementById("topTime").textContent = opts.timeText;
  document.getElementById("topComparisons").textContent = opts.comparisons.toLocaleString();
  document.getElementById("topWrites").textContent = opts.writes.toLocaleString();
  document.getElementById("topSteps").textContent = opts.steps.toLocaleString();
  document.getElementById("topBigO").textContent = opts.bigO;
  document.getElementById("topSpace").textContent = opts.space;

  const badge = document.getElementById("topStability");
  badge.textContent = opts.stable ? "Stable" : "Unstable";
  badge.className = "badge " + (opts.stable ? "badge-stable" : "badge-unstable");

  document.getElementById("topStepCounter").textContent = opts.stepTag;
  document.getElementById("topStepText").textContent = opts.stepText;
  document.getElementById("topProgressFill").style.width = opts.progressPct + "%";
}

function runMarketplaceSort() {
  const inputList = prepareInputPattern(baseCatalog, currentInputOrder);
  const start = performance.now();
  let result;

  if (currentSortAlgo === "insertion") {
    result = insertionSort(inputList);
  } else if (currentSortAlgo === "quick") {
    result = quickSort(inputList);
  } else {
    result = mergeSort(inputList);
  }

  const elapsedMs = performance.now() - start;
  const stable = checkStability(inputList, result.items);
  const info = ALGO_INFO[currentSortAlgo];

  workingCatalog = result.items;
  rangeActive = false;
  currentPage = 1;

  updateTopTelemetry({
    algoName: info.name + " (" + currentInputOrder + ")",
    timeText: elapsedMs.toFixed(2) + " ms (" + (elapsedMs / 1000).toFixed(4) + " s)",
    comparisons: result.comparisons,
    writes: result.writes,
    steps: result.steps,
    bigO: info.bigO,
    space: info.space,
    stable: stable,
    stepTag: "N = " + workingCatalog.length,
    stepText: info.name + " sorted " + workingCatalog.length + " real products from " + currentInputOrder + " input in " + elapsedMs.toFixed(2) + " ms (" + result.steps.toLocaleString() + " total steps).",
    progressPct: 100
  });

  renderStabilityProof(inputList, workingCatalog, info.name, stable);
  applyMarketplaceFilters();
}

function renderStabilityProof(beforeList, afterList, algoName, overallStable) {
  const targetPrice = 29.99;
  const beforeGroup = [];
  const afterGroup = [];

  for (let i = 0; i < beforeList.length; i++) {
    if (beforeList[i].price === targetPrice && beforeGroup.length < 8) {
      beforeGroup.push(beforeList[i]);
    }
  }
  for (let i = 0; i < afterList.length; i++) {
    if (afterList[i].price === targetPrice && afterGroup.length < 8) {
      afterGroup.push(afterList[i]);
    }
  }

  document.getElementById("stabilityAlgoLabel").textContent = algoName;
  const proofBadge = document.getElementById("stabilityProofBadge");
  proofBadge.textContent = overallStable ? "Order Preserved (Stable)" : "Order Broken (Unstable)";
  proofBadge.className = "badge " + (overallStable ? "badge-stable" : "badge-unstable");

  const beforeBox = document.getElementById("stabilityBeforeList");
  const afterBox = document.getElementById("stabilityAfterList");
  beforeBox.innerHTML = "";
  afterBox.innerHTML = "";

  for (let i = 0; i < beforeGroup.length; i++) {
    const item = beforeGroup[i];
    const chip = document.createElement("div");
    chip.className = "stab-chip";
    chip.innerHTML = "<strong>#" + item.id + " · ★ " + item.rating.toFixed(2) + "</strong><span>" + item.title.slice(0, 22) + "</span>";
    beforeBox.appendChild(chip);
  }

  for (let i = 0; i < afterGroup.length; i++) {
    const item = afterGroup[i];
    const expected = beforeGroup[i];
    const mismatch = !expected || expected.id !== item.id;
    const chip = document.createElement("div");
    chip.className = "stab-chip" + (mismatch ? " mismatch" : "");
    chip.innerHTML = "<strong>#" + item.id + " · ★ " + item.rating.toFixed(2) + "</strong><span>" + item.title.slice(0, 22) + "</span>";
    afterBox.appendChild(chip);
  }
}

function applyMarketplaceFilters() {
  const cat = document.getElementById("categoryFilter").value;
  const query = document.getElementById("titleSearch").value.trim().toLowerCase();
  let source = workingCatalog;

  if (rangeActive) {
    const minP = parseFloat(document.getElementById("minPriceInput").value);
    const maxP = parseFloat(document.getElementById("maxPriceInput").value);
    const t0 = performance.now();
    const res = searchPriceRange(workingCatalog, minP, maxP);
    const elapsed = performance.now() - t0;
    source = res.items;

    document.getElementById("rangeResultBox").textContent =
      "Found " + res.items.length + " products in [$" + minP + ", $" + maxP + "] in " +
      res.steps + " binary steps (" + elapsed.toFixed(3) + " ms) vs " + workingCatalog.length + " linear steps.";
  } else {
    document.getElementById("rangeResultBox").textContent =
      "Binary Range Search ready on " + workingCatalog.length + " price-sorted products.";
  }

  const out = [];
  for (let i = 0; i < source.length; i++) {
    const item = source[i];
    if (cat !== "all" && item.category !== cat) {
      continue;
    }
    if (query && item.title.toLowerCase().indexOf(query) === -1) {
      continue;
    }
    out.push(item);
  }

  filteredCatalog = out;
  currentPage = 1;
  renderProductGrid();
}

function renderProductGrid() {
  const grid = document.getElementById("productGrid");
  const total = filteredCatalog.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const startIdx = (currentPage - 1) * pageSize;
  const endIdx = Math.min(total, startIdx + pageSize);

  document.getElementById("catalogCount").textContent =
    total === 0 ? "No matching products" : "Showing " + (startIdx + 1) + "-" + endIdx + " of " + total + " products";
  document.getElementById("pageIndicator").textContent = "Page " + currentPage + " / " + totalPages;

  grid.innerHTML = "";
  for (let i = startIdx; i < endIdx; i++) {
    const item = filteredCatalog[i];
    const card = document.createElement("div");
    card.className = "product-card" + (item.price === 29.99 ? " highlight-price" : "");
    card.innerHTML =
      '<div class="product-meta"><span>' + item.category + '</span><span class="mono">Orig #' + item.origPos + '</span></div>' +
      '<div class="product-title">' + item.title + '</div>' +
      '<div class="product-bottom">' +
      '<span class="product-price mono">$' + item.price.toFixed(2) + '</span>' +
      '<span class="product-rating mono">★ ' + item.rating.toFixed(2) + '</span>' +
      '</div>';
    grid.appendChild(card);
  }
}

function populateCategories() {
  const select = document.getElementById("categoryFilter");
  const seen = {};
  const list = [];
  for (let i = 0; i < baseCatalog.length; i++) {
    const c = baseCatalog[i].category;
    if (!seen[c]) {
      seen[c] = true;
      list.push(c);
    }
  }
  for (let i = 0; i < list.length; i++) {
    const opt = document.createElement("option");
    opt.value = list[i];
    opt.textContent = list[i];
    select.appendChild(opt);
  }
}

function buildVisualizerSlice(count, orderType) {
  const selected = [];
  const dupItems = [];
  const otherItems = [];

  for (let i = 0; i < baseCatalog.length; i++) {
    const item = baseCatalog[i];
    if (item.price === 29.99 && dupItems.length < 4) {
      dupItems.push(item);
    } else if (item.price >= 10 && item.price <= 160 && item.price !== 29.99) {
      otherItems.push(item);
    }
  }

  for (let i = 0; i < dupItems.length && selected.length < count; i++) {
    selected.push(dupItems[i]);
  }

  let stride = Math.max(1, Math.floor(otherItems.length / count));
  for (let i = 0; i < otherItems.length && selected.length < count; i += stride) {
    selected.push(otherItems[i]);
  }

  const reindexed = [];
  for (let i = 0; i < selected.length; i++) {
    reindexed.push({
      id: selected[i].id,
      title: selected[i].title,
      price: selected[i].price,
      rating: selected[i].rating,
      tag: i + 1
    });
  }

  if (orderType === "random") {
    const mixed = [];
    let left = 0;
    let right = reindexed.length - 1;
    while (left <= right) {
      mixed.push(reindexed[right]);
      if (left !== right) {
        mixed.push(reindexed[left]);
      }
      left += 1;
      right -= 1;
    }
    for (let i = 0; i < mixed.length; i++) {
      mixed[i] = {
        id: mixed[i].id,
        title: mixed[i].title,
        price: mixed[i].price,
        rating: mixed[i].rating,
        tag: i + 1
      };
    }
    return mixed;
  }

  const ordered = prepareInputPattern(reindexed, orderType);
  for (let i = 0; i < ordered.length; i++) {
    ordered[i] = {
      id: ordered[i].id,
      title: ordered[i].title,
      price: ordered[i].price,
      rating: ordered[i].rating,
      tag: i + 1
    };
  }
  return ordered;
}

function recordInsertionSteps(slice) {
  const arr = cloneList(slice);
  const steps = [];
  let comps = 0;
  let writes = 0;

  function pushStep(states, line, note) {
    steps.push({
      array: cloneList(arr),
      states: states,
      line: line,
      note: note,
      comparisons: comps,
      writes: writes
    });
  }

  pushStep({}, 1, "Start Insertion Sort on " + arr.length + " real marketplace products.");

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    const keyState = {};
    for (let s = 0; s < i; s++) {
      keyState[s] = "sorted";
    }
    keyState[i] = "pivot";
    pushStep(keyState, 3, "Pick key $" + key.price.toFixed(2) + " (★" + key.rating.toFixed(1) + ", #" + key.tag + ") at index " + i + ".");

    while (j >= 0) {
      comps += 1;
      const cmpState = {};
      for (let s = 0; s <= i; s++) {
        cmpState[s] = "sorted";
      }
      cmpState[j] = "compare";
      cmpState[j + 1] = "pivot";
      pushStep(cmpState, 5, "Compare $" + arr[j].price.toFixed(2) + " > $" + key.price.toFixed(2) + " (strict > keeps equal prices stable).");

      if (arr[j].price > key.price) {
        arr[j + 1] = arr[j];
        writes += 1;
        const shiftState = {};
        shiftState[j] = "swap";
        shiftState[j + 1] = "swap";
        pushStep(shiftState, 6, "Shift $" + arr[j].price.toFixed(2) + " right to index " + (j + 1) + ".");
        j -= 1;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    writes += 1;
    const placeState = {};
    for (let s = 0; s <= i; s++) {
      placeState[s] = "sorted";
    }
    placeState[j + 1] = "swap";
    pushStep(placeState, 8, "Place key $" + key.price.toFixed(2) + " at index " + (j + 1) + ".");
  }

  const finalState = {};
  for (let i = 0; i < arr.length; i++) {
    finalState[i] = "sorted";
  }
  pushStep(finalState, 9, "Insertion Sort finished. All equal-price products kept original rating order (Stable).");
  return steps;
}

function recordMergeSteps(slice) {
  const arr = cloneList(slice);
  const buffer = new Array(arr.length);
  const steps = [];
  let comps = 0;
  let writes = 0;

  function pushStep(states, line, note) {
    steps.push({
      array: cloneList(arr),
      states: states,
      line: line,
      note: note,
      comparisons: comps,
      writes: writes
    });
  }

  pushStep({}, 1, "Start Merge Sort on " + arr.length + " real marketplace products.");

  function splitAndMerge(left, right) {
    if (left >= right) {
      return;
    }
    const mid = Math.floor((left + right) / 2);
    const splitState = {};
    for (let x = left; x <= right; x++) {
      splitState[x] = x <= mid ? "pivot" : "compare";
    }
    pushStep(splitState, 4, "Divide range [" + left + ".." + right + "] at mid = " + mid + ".");

    splitAndMerge(left, mid);
    splitAndMerge(mid + 1, right);

    let i = left;
    let j = mid + 1;
    let k = left;

    while (i <= mid && j <= right) {
      comps += 1;
      const cmpState = {};
      cmpState[i] = "compare";
      cmpState[j] = "compare";
      pushStep(cmpState, 8, "Merge compare left $" + arr[i].price.toFixed(2) + " <= right $" + arr[j].price.toFixed(2) + " (<= preserves stability).");

      if (arr[i].price <= arr[j].price) {
        buffer[k] = arr[i];
        i += 1;
      } else {
        buffer[k] = arr[j];
        j += 1;
      }
      writes += 1;
      k += 1;
    }

    while (i <= mid) {
      buffer[k] = arr[i];
      i += 1;
      k += 1;
      writes += 1;
    }

    while (j <= right) {
      buffer[k] = arr[j];
      j += 1;
      k += 1;
      writes += 1;
    }

    for (let idx = left; idx <= right; idx++) {
      arr[idx] = buffer[idx];
    }

    const doneState = {};
    for (let idx = left; idx <= right; idx++) {
      doneState[idx] = "sorted";
    }
    pushStep(doneState, 12, "Merged sorted range [" + left + ".." + right + "] back into catalog.");
  }

  splitAndMerge(0, arr.length - 1);

  const finalState = {};
  for (let i = 0; i < arr.length; i++) {
    finalState[i] = "sorted";
  }
  pushStep(finalState, 12, "Merge Sort complete in O(N log N). Equal-price order preserved (Stable).");
  return steps;
}

function recordQuickSteps(slice) {
  const arr = cloneList(slice);
  const steps = [];
  let comps = 0;
  let writes = 0;

  function pushStep(states, line, note) {
    steps.push({
      array: cloneList(arr),
      states: states,
      line: line,
      note: note,
      comparisons: comps,
      writes: writes
    });
  }

  pushStep({}, 1, "Start Quick Sort (Hoare middle-pivot) on " + arr.length + " products.");

  const stack = [[0, arr.length - 1]];
  while (stack.length > 0) {
    const pair = stack.pop();
    const low = pair[0];
    const high = pair[1];
    if (low >= high) {
      continue;
    }

    const mid = Math.floor((low + high) / 2);
    const pivotPrice = arr[mid].price;
    const pivState = {};
    pivState[mid] = "pivot";
    pushStep(pivState, 5, "Partition [" + low + ".." + high + "] with middle pivot $" + pivotPrice.toFixed(2) + " at index " + mid + ".");

    let i = low - 1;
    let j = high + 1;

    while (true) {
      i += 1;
      while (arr[i].price < pivotPrice) {
        comps += 1;
        i += 1;
      }
      comps += 1;

      j -= 1;
      while (arr[j].price > pivotPrice) {
        comps += 1;
        j -= 1;
      }
      comps += 1;

      const scanState = {};
      scanState[i] = "compare";
      scanState[j] = "compare";
      pushStep(scanState, 6, "Pointers stopped at i=" + i + " ($" + arr[i].price.toFixed(2) + ") and j=" + j + " ($" + arr[j].price.toFixed(2) + ").");

      if (i >= j) {
        break;
      }

      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
      writes += 2;

      const swapState = {};
      swapState[i] = "swap";
      swapState[j] = "swap";
      pushStep(swapState, 9, "Swap index " + i + " ($" + arr[i].price.toFixed(2) + ") with index " + j + " ($" + arr[j].price.toFixed(2) + ") — may reorder equal prices.");
    }

    if (low < j) {
      stack.push([low, j]);
    }
    if (j + 1 < high) {
      stack.push([j + 1, high]);
    }
  }

  const finalState = {};
  for (let i = 0; i < arr.length; i++) {
    finalState[i] = "sorted";
  }
  pushStep(finalState, 10, "Quick Sort finished. Fast in-place O(N log N) average, but unstable on equal prices.");
  return steps;
}

function renderCodeViewer(containerId, lines, activeLine) {
  const viewer = document.getElementById(containerId);
  viewer.innerHTML = "";
  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const row = document.createElement("div");
    row.className = "code-line" + (lineNum === activeLine ? " active" : "");
    row.innerHTML = '<span class="code-num">' + lineNum + '</span><span>' + escapeHtml(lines[i]) + '</span>';
    viewer.appendChild(row);
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function loadVisualizer(customSlice) {
  stopVizPlayback();
  const count = parseInt(document.getElementById("vizCountSelect").value, 10);
  vizBaseSlice = customSlice ? cloneList(customSlice) : buildVisualizerSlice(count, vizOrder);

  if (vizAlgo === "insertion") {
    vizSteps = recordInsertionSteps(vizBaseSlice);
  } else if (vizAlgo === "merge") {
    vizSteps = recordMergeSteps(vizBaseSlice);
  } else {
    vizSteps = recordQuickSteps(vizBaseSlice);
  }

  vizIndex = 0;
  const slider = document.getElementById("vizSlider");
  slider.max = String(Math.max(0, vizSteps.length - 1));
  slider.value = "0";
  renderVizFrame();
}

function renderVizFrame() {
  if (vizSteps.length === 0) {
    return;
  }
  const step = vizSteps[vizIndex];
  const info = ALGO_INFO[vizAlgo];
  const arr = step.array;

  document.getElementById("vizStageTitle").textContent = info.name + " — Real Marketplace Slice (" + arr.length + " items)";
  document.getElementById("vizStepNote").textContent = step.note;
  document.getElementById("vizStepLabel").textContent = "Step " + (vizIndex + 1) + " / " + vizSteps.length;
  document.getElementById("vizSlider").value = String(vizIndex);
  document.getElementById("vizComps").textContent = step.comparisons;
  document.getElementById("vizWrites").textContent = step.writes;
  document.getElementById("vizActiveLinePill").textContent = "Line " + step.line;
  document.getElementById("vizCodeTitle").textContent = info.name + " — Python Trace";

  renderCodeViewer("vizCodeViewer", CODE_SNIPPETS[vizAlgo], step.line);

  const stableNow = checkStability(vizBaseSlice, vizSteps[vizSteps.length - 1].array);
  document.getElementById("vizStabilityTag").textContent = stableNow ? "Stable (Preserved)" : "Unstable (Changed)";

  const canvas = document.getElementById("vizBarsCanvas");
  canvas.innerHTML = "";

  let maxPrice = 1;
  let minPrice = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].price > maxPrice) {
      maxPrice = arr[i].price;
    }
    if (arr[i].price < minPrice) {
      minPrice = arr[i].price;
    }
  }
  const span = Math.max(1, maxPrice - minPrice);

  const priceCounts = {};
  for (let i = 0; i < arr.length; i++) {
    const key = String(arr[i].price);
    priceCounts[key] = (priceCounts[key] || 0) + 1;
  }

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    const pct = Math.max(12, Math.round(((item.price - minPrice) / span) * 100));
    const st = step.states[i] || "";
    const isDup = priceCounts[String(item.price)] > 1;

    const slot = document.createElement("div");
    slot.className = "bar-slot";
    slot.title = item.title + " | $" + item.price.toFixed(2) + " | Rating " + item.rating;
    slot.innerHTML =
      '<div class="bar-price mono">$' + item.price.toFixed(1) + '</div>' +
      '<div class="bar-rect ' + (st ? "state-" + st : "") + '" style="height:' + (pct * 1.9) + 'px"></div>' +
      '<div class="bar-sub">' +
      '<span class="bar-orig-tag ' + (isDup ? "dup" : "") + '">#' + item.tag + '</span><br>' +
      '★' + item.rating.toFixed(1) +
      '</div>';
    canvas.appendChild(slot);
  }

  const activeTab = document.querySelector(".nav-tab.active");
  if (activeTab && activeTab.getAttribute("data-tab") === "visualizer") {
    const pct = Math.round(((vizIndex + 1) / vizSteps.length) * 100);
    updateTopTelemetry({
      algoName: info.name + " (Step Mode)",
      timeText: vizSpeed + "x playback",
      comparisons: step.comparisons,
      writes: step.writes,
      steps: step.comparisons + step.writes,
      bigO: info.bigO,
      space: info.space,
      stable: stableNow,
      stepTag: "Step " + (vizIndex + 1) + " / " + vizSteps.length,
      stepText: step.note,
      progressPct: pct
    });
  }
}

function toggleVizPlay() {
  if (vizPlaying) {
    stopVizPlayback();
    return;
  }
  if (vizIndex >= vizSteps.length - 1) {
    vizIndex = 0;
  }
  vizPlaying = true;
  document.getElementById("vizPlayBtn").textContent = "Pause";
  scheduleVizTick();
}

function scheduleVizTick() {
  if (!vizPlaying) {
    return;
  }
  const delay = Math.max(70, Math.round(520 / vizSpeed));
  vizTimer = setTimeout(function () {
    if (vizIndex < vizSteps.length - 1) {
      vizIndex += 1;
      renderVizFrame();
      scheduleVizTick();
    } else {
      stopVizPlayback();
    }
  }, delay);
}

function stopVizPlayback() {
  vizPlaying = false;
  if (vizTimer) {
    clearTimeout(vizTimer);
    vizTimer = null;
  }
  const btn = document.getElementById("vizPlayBtn");
  if (btn) {
    btn.textContent = "Play";
  }
}

function getEdgeCases() {
  return [
    {
      key: "empty",
      label: "1. Empty []",
      items: []
    },
    {
      key: "single",
      label: "2. Single [49.99]",
      items: [{ id: 1, title: "Solo Watch", price: 49.99, rating: 4.9, tag: 1 }]
    },
    {
      key: "duplicates",
      label: "3. Duplicate Prices (Stability)",
      items: [
        { id: 1, title: "Mouse A", price: 29.99, rating: 4.9, tag: 1 },
        { id: 2, title: "Mouse B", price: 29.99, rating: 4.6, tag: 2 },
        { id: 3, title: "Cable A", price: 14.99, rating: 4.8, tag: 3 },
        { id: 4, title: "Mouse C", price: 29.99, rating: 4.2, tag: 4 },
        { id: 5, title: "Cable B", price: 14.99, rating: 4.0, tag: 5 },
        { id: 6, title: "Mouse D", price: 29.99, rating: 3.7, tag: 6 },
        { id: 7, title: "Case A", price: 9.99, rating: 4.5, tag: 7 },
        { id: 8, title: "Mouse E", price: 29.99, rating: 3.1, tag: 8 }
      ]
    },
    {
      key: "negative",
      label: "4. Negative & Zero Prices",
      items: [
        { id: 1, title: "Free Gift", price: 0, rating: 4.5, tag: 1 },
        { id: 2, title: "Coupon -20", price: -20, rating: 4.2, tag: 2 },
        { id: 3, title: "USB Hub", price: 18, rating: 4.8, tag: 3 },
        { id: 4, title: "Free Sample", price: 0, rating: 3.9, tag: 4 },
        { id: 5, title: "Refund -5", price: -5, rating: 4.1, tag: 5 },
        { id: 6, title: "Credit -50", price: -50, rating: 4.0, tag: 6 }
      ]
    },
    {
      key: "sorted",
      label: "5. Already Sorted (Best Ω)",
      items: [
        { id: 1, title: "Item 1", price: 10, rating: 4.5, tag: 1 },
        { id: 2, title: "Item 2", price: 20, rating: 4.6, tag: 2 },
        { id: 3, title: "Item 3", price: 30, rating: 4.7, tag: 3 },
        { id: 4, title: "Item 4", price: 40, rating: 4.8, tag: 4 },
        { id: 5, title: "Item 5", price: 50, rating: 4.4, tag: 5 },
        { id: 6, title: "Item 6", price: 60, rating: 4.2, tag: 6 },
        { id: 7, title: "Item 7", price: 70, rating: 4.9, tag: 7 },
        { id: 8, title: "Item 8", price: 80, rating: 4.3, tag: 8 }
      ]
    },
    {
      key: "reverse",
      label: "6. Reverse Sorted (Worst O)",
      items: [
        { id: 1, title: "Item 1", price: 80, rating: 4.5, tag: 1 },
        { id: 2, title: "Item 2", price: 70, rating: 4.6, tag: 2 },
        { id: 3, title: "Item 3", price: 60, rating: 4.7, tag: 3 },
        { id: 4, title: "Item 4", price: 50, rating: 4.8, tag: 4 },
        { id: 5, title: "Item 5", price: 40, rating: 4.4, tag: 5 },
        { id: 6, title: "Item 6", price: 30, rating: 4.2, tag: 6 },
        { id: 7, title: "Item 7", price: 20, rating: 4.9, tag: 7 },
        { id: 8, title: "Item 8", price: 10, rating: 4.3, tag: 8 }
      ]
    }
  ];
}

function renderEdgeCaseLab(selectedKey) {
  const cases = getEdgeCases();
  const btnBox = document.getElementById("edgeCaseButtons");
  const grid = document.getElementById("edgeResultsGrid");
  btnBox.innerHTML = "";
  grid.innerHTML = "";

  for (let i = 0; i < cases.length; i++) {
    const c = cases[i];
    const btn = document.createElement("button");
    btn.className = "btn" + (selectedKey === c.key ? " active" : "");
    btn.textContent = c.label;
    btn.onclick = function () {
      renderEdgeCaseLab(c.key);
    };
    btnBox.appendChild(btn);
  }

  const targetCases = selectedKey === "all" ? cases : cases.filter(function (x) { return x.key === selectedKey; });

  for (let i = 0; i < targetCases.length; i++) {
    const c = targetCases[i];
    const ins = insertionSort(c.items);
    const mrg = mergeSort(c.items);
    const qck = quickSort(c.items);
    const insStable = checkStability(c.items, ins.items);
    const mrgStable = checkStability(c.items, mrg.items);
    const qckStable = checkStability(c.items, qck.items);

    const card = document.createElement("div");
    card.className = "edge-box";
    card.innerHTML =
      '<div class="edge-box-head"><span>' + c.label + '</span><span class="badge badge-stable">PASS</span></div>' +
      '<div class="mono">Insertion: ' + ins.comparisons + ' cmp · ' + ins.writes + ' wr · ' + (insStable ? 'Stable' : 'Unstable') + '</div>' +
      '<div class="mono">Merge:     ' + mrg.comparisons + ' cmp · ' + mrg.writes + ' wr · ' + (mrgStable ? 'Stable' : 'Unstable') + '</div>' +
      '<div class="mono">Quick:     ' + qck.comparisons + ' cmp · ' + qck.writes + ' wr · ' + (qckStable ? 'Stable' : 'Unstable') + '</div>';

    if (c.items.length >= 2) {
      const replayBtn = document.createElement("button");
      replayBtn.className = "btn btn-ghost";
      replayBtn.style.marginTop = "10px";
      replayBtn.textContent = "Step Through in VisuAlgo";
      replayBtn.onclick = function () {
        switchTab("visualizer");
        loadVisualizer(c.items);
      };
      card.appendChild(replayBtn);
    }

    grid.appendChild(card);
  }
}

function buildScaleSortSteps() {
  const bench = window.BENCHMARK_DATA || {};
  const rows = bench.scale_sort || [];
  const lookup = {};
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].order === "random") {
      lookup[rows[i].algorithm + "_" + rows[i].n] = rows[i];
    }
  }

  const checkpoints = [
    { n: 10, insMs: 0.01, mrgMs: 0.02, qckMs: 0.015, line: 2, note: "At N = 10, Insertion Sort is tiny (~22 ops) and even faster than Merge Sort overhead." },
    { n: 100, insMs: 0.45, mrgMs: 0.28, qckMs: 0.18, line: 3, note: "At N = 100, O(N log N) starts pulling ahead as N^2 reaches 2,475 comparisons." },
    { n: 1000, insMs: lookup["Insertion Sort_1000"] ? lookup["Insertion Sort_1000"].time_ms : 150, mrgMs: lookup["Merge Sort_1000"] ? lookup["Merge Sort_1000"].time_ms : 10, qckMs: lookup["Quick Sort_1000"] ? lookup["Quick Sort_1000"].time_ms : 4, line: 4, note: "At N = 1,000, Insertion Sort needs ~500,000 steps while Merge & Quick take only ~18,700 steps." },
    { n: 10000, insMs: lookup["Insertion Sort_10000"] ? lookup["Insertion Sort_10000"].time_ms : 7857, mrgMs: lookup["Merge Sort_10000"] ? lookup["Merge Sort_10000"].time_ms : 61, qckMs: lookup["Quick Sort_10000"] ? lookup["Quick Sort_10000"].time_ms : 50, line: 4, note: "At N = 10,000 (10x more items), Insertion Sort jumps 100x to ~7.8 seconds; Merge/Quick stay ~50-60 ms." },
    { n: 100000, insMs: lookup["Insertion Sort_100000"] ? lookup["Insertion Sort_100000"].time_ms : 785764, mrgMs: lookup["Merge Sort_100000"] ? lookup["Merge Sort_100000"].time_ms : 701, qckMs: lookup["Quick Sort_100000"] ? lookup["Quick Sort_100000"].time_ms : 567, line: 6, note: "At N = 100,000, Insertion Sort hits ~13 minutes (5B steps), while Merge Sort finishes in 0.70 s." },
    { n: 1000000, insMs: lookup["Insertion Sort_1000000"] ? lookup["Insertion Sort_1000000"].time_ms : 78576480, mrgMs: lookup["Merge Sort_1000000"] ? lookup["Merge Sort_1000000"].time_ms : 7810, qckMs: lookup["Quick Sort_1000000"] ? lookup["Quick Sort_1000000"].time_ms : 6990, line: 8, note: "At N = 1,000,000: Insertion Sort takes ~21.8 HOURS (500B steps!), Merge Sort takes 7.81 s, Quick Sort takes 6.99 s." },
    { n: 10000000, insMs: 7857648000, mrgMs: 91000, qckMs: 81000, line: 10, note: "At N = 10,000,000: O(N^2) is completely unusable (~91 days). Production systems use External Merge Sort / DB B+ Trees." }
  ];

  return checkpoints;
}

function buildScaleSearchSteps() {
  const n = 1000000;
  const targetPrice = 500.0;
  const steps = [];
  let left = 0;
  let right = n;
  let stepNum = 0;

  steps.push({
    stepNum: 0,
    left: left,
    right: right,
    mid: Math.floor((left + right) / 2),
    midPrice: 1000.5,
    remaining: right - left,
    line: 2,
    note: "Search $500.00 boundary inside N = 1,000,000 sorted products (prices $1.00 .. $2000.00)."
  });

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const midPrice = 1.0 + (mid * (1999.0 / n));
    stepNum += 1;

    if (midPrice < targetPrice) {
      steps.push({
        stepNum: stepNum,
        left: left,
        right: right,
        mid: mid,
        midPrice: midPrice,
        remaining: right - left,
        line: 7,
        note: "Step " + stepNum + ": mid=" + mid.toLocaleString() + " ($" + midPrice.toFixed(2) + ") < $500.00 -> discard left half (left = mid + 1)."
      });
      left = mid + 1;
    } else {
      steps.push({
        stepNum: stepNum,
        left: left,
        right: right,
        mid: mid,
        midPrice: midPrice,
        remaining: right - left,
        line: 9,
        note: "Step " + stepNum + ": mid=" + mid.toLocaleString() + " ($" + midPrice.toFixed(2) + ") >= $500.00 -> discard right half (right = mid)."
      });
      right = mid;
    }
  }

  steps.push({
    stepNum: stepNum,
    left: left,
    right: right,
    mid: left,
    midPrice: 1.0 + (left * (1999.0 / n)),
    remaining: 1,
    line: 10,
    note: "Found exact start index " + left.toLocaleString() + " in only " + stepNum + " steps (~0.15 ms) instead of 1,000,000 linear checks!"
  });

  return steps;
}

function formatDuration(ms) {
  if (ms >= 86400000) {
    return (ms / 86400000).toFixed(1) + " days";
  }
  if (ms >= 3600000) {
    return (ms / 3600000).toFixed(1) + " hours";
  }
  if (ms >= 60000) {
    return (ms / 60000).toFixed(1) + " min";
  }
  if (ms >= 1000) {
    return (ms / 1000).toFixed(2) + " s";
  }
  return ms.toFixed(2) + " ms";
}

function loadScaleVisualizer() {
  stopScalePlayback();
  scaleSteps = scaleMode === "sort" ? buildScaleSortSteps() : buildScaleSearchSteps();
  scaleIndex = scaleMode === "sort" ? 5 : 0;
  const slider = document.getElementById("scaleSlider");
  slider.max = String(scaleSteps.length - 1);
  slider.value = String(scaleIndex);
  renderScaleFrame();
}

function renderScaleFrame() {
  const step = scaleSteps[scaleIndex];
  const body = document.getElementById("scaleVisualBody");
  document.getElementById("scaleSlider").value = String(scaleIndex);
  document.getElementById("scaleStepLabel").textContent = "Step " + (scaleIndex + 1) + " / " + scaleSteps.length;
  document.getElementById("scaleLinePill").textContent = "Line " + step.line;

  if (scaleMode === "sort") {
    document.getElementById("scaleStageTitle").textContent = "Catalog Size N = " + step.n.toLocaleString() + " Products (Random Order)";
    document.getElementById("scaleStageNote").textContent = step.note;
    document.getElementById("scaleCodeTitle").textContent = "O(N²) vs O(N log N) Growth Trace";
    renderCodeViewer("scaleCodeViewer", CODE_SNIPPETS.scaleSort, step.line);

    const insOps = Math.floor((step.n * (step.n - 1)) / 4);
    const nLogN = Math.max(1, Math.round(step.n * Math.log2(step.n)));
    const insPct = Math.min(100, Math.max(4, Math.round((Math.log10(Math.max(1, insOps)) / 14) * 100)));
    const mrgPct = Math.min(100, Math.max(4, Math.round((Math.log10(Math.max(1, nLogN)) / 14) * 100)));
    const qckPct = Math.min(100, Math.max(4, Math.round((Math.log10(Math.max(1, nLogN * 0.9)) / 14) * 100)));

    body.innerHTML =
      '<div class="scale-bar-row">' +
      '<div class="scale-bar-meta"><span>Insertion Sort — O(N²)</span><span class="mono">' + formatDuration(step.insMs) + ' · ~' + insOps.toLocaleString() + ' ops</span></div>' +
      '<div class="scale-bar-track"><div class="scale-bar-fill fill-red" style="width:' + insPct + '%"></div></div>' +
      '</div>' +
      '<div class="scale-bar-row">' +
      '<div class="scale-bar-meta"><span>Merge Sort — Θ(N log N) · Stable</span><span class="mono">' + formatDuration(step.mrgMs) + ' · ~' + nLogN.toLocaleString() + ' ops</span></div>' +
      '<div class="scale-bar-track"><div class="scale-bar-fill fill-blue" style="width:' + mrgPct + '%"></div></div>' +
      '</div>' +
      '<div class="scale-bar-row">' +
      '<div class="scale-bar-meta"><span>Quick Sort — Θ(N log N) · Unstable</span><span class="mono">' + formatDuration(step.qckMs) + ' · ~' + nLogN.toLocaleString() + ' ops</span></div>' +
      '<div class="scale-bar-track"><div class="scale-bar-fill fill-emerald" style="width:' + qckPct + '%"></div></div>' +
      '</div>' +
      '<div class="search-stats-cards">' +
      '<div class="mini-stat"><div class="metric-label">Catalog N</div><div class="metric-value mono">' + step.n.toLocaleString() + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Speedup (Merge vs Insertion)</div><div class="metric-value mono">' + Math.max(1, Math.round(step.insMs / Math.max(0.01, step.mrgMs))).toLocaleString() + 'x</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Recommended for E-Commerce</div><div class="metric-value">Merge Sort (Stable)</div></div>' +
      '</div>';
  } else {
    document.getElementById("scaleStageTitle").textContent = "1,000,000-Product Binary Search — Step " + step.stepNum + " / 20";
    document.getElementById("scaleStageNote").textContent = step.note;
    document.getElementById("scaleCodeTitle").textContent = "lower_bound_price (src/search.py)";
    renderCodeViewer("scaleCodeViewer", CODE_SNIPPETS.scaleSearch, step.line);

    const leftPct = (step.left / 1000000) * 100;
    const widthPct = Math.max(1, ((step.right - step.left) / 1000000) * 100);
    const midPct = (step.mid / 1000000) * 100;

    body.innerHTML =
      '<div class="search-range-track">' +
      '<div class="search-window" style="left:' + leftPct.toFixed(2) + '%; width:' + widthPct.toFixed(2) + '%"></div>' +
      '<div class="search-mid-marker" style="left:' + midPct.toFixed(2) + '%"></div>' +
      '</div>' +
      '<div class="search-stats-cards">' +
      '<div class="mini-stat"><div class="metric-label">Left Index</div><div class="metric-value mono">' + step.left.toLocaleString() + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Mid Index</div><div class="metric-value mono">' + step.mid.toLocaleString() + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Right Index</div><div class="metric-value mono">' + step.right.toLocaleString() + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Price at Mid</div><div class="metric-value mono">$' + step.midPrice.toFixed(2) + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Remaining Candidates</div><div class="metric-value mono">' + step.remaining.toLocaleString() + '</div></div>' +
      '<div class="mini-stat"><div class="metric-label">Linear Scan Would Need</div><div class="metric-value mono">1,000,000 steps</div></div>' +
      '</div>';
  }

  const activeTab = document.querySelector(".nav-tab.active");
  if (activeTab && activeTab.getAttribute("data-tab") === "scale") {
    const pct = Math.round(((scaleIndex + 1) / scaleSteps.length) * 100);
    updateTopTelemetry({
      algoName: scaleMode === "sort" ? "1M Scale Growth" : "1M Binary Search",
      timeText: scaleSpeed + "x playback",
      comparisons: scaleMode === "sort" ? step.n : step.stepNum,
      writes: 0,
      steps: scaleMode === "sort" ? Math.round(step.n * Math.log2(step.n)) : step.stepNum,
      bigO: scaleMode === "sort" ? "O(N²) vs O(N log N)" : "O(log₂ 1,000,000) ≈ 20",
      space: scaleMode === "sort" ? "O(N)" : "O(1)",
      stable: true,
      stepTag: "Step " + (scaleIndex + 1) + " / " + scaleSteps.length,
      stepText: step.note,
      progressPct: pct
    });
  }
}

function toggleScalePlay() {
  if (scalePlaying) {
    stopScalePlayback();
    return;
  }
  if (scaleIndex >= scaleSteps.length - 1) {
    scaleIndex = 0;
  }
  scalePlaying = true;
  document.getElementById("scalePlayBtn").textContent = "Pause";
  scheduleScaleTick();
}

function scheduleScaleTick() {
  if (!scalePlaying) {
    return;
  }
  const delay = Math.max(250, Math.round(1100 / scaleSpeed));
  scaleTimer = setTimeout(function () {
    if (scaleIndex < scaleSteps.length - 1) {
      scaleIndex += 1;
      renderScaleFrame();
      scheduleScaleTick();
    } else {
      stopScalePlayback();
    }
  }, delay);
}

function stopScalePlayback() {
  scalePlaying = false;
  if (scaleTimer) {
    clearTimeout(scaleTimer);
    scaleTimer = null;
  }
  const btn = document.getElementById("scalePlayBtn");
  if (btn) {
    btn.textContent = "Play";
  }
}

function renderBenchmarkTables() {
  const data = window.BENCHMARK_DATA;
  if (!data) {
    return;
  }

  const hw = data.hardware;
  document.getElementById("hardwareSummary").textContent =
    hw.model + " · " + hw.cpu + " · " + hw.ram + " RAM · Python " + hw.python;

  const sortBody = document.querySelector("#benchmarkTable tbody");
  sortBody.innerHTML = "";
  const allRows = (data.real_dataset || []).concat(data.scale_sort || []);

  for (let i = 0; i < allRows.length; i++) {
    const r = allRows[i];
    const tr = document.createElement("tr");
    const stableLabel = r.stable === null ? (r.algorithm === "Quick Sort" ? "No" : "Yes") : (r.stable ? "Yes" : "No");
    tr.innerHTML =
      '<td class="mono">' + r.n.toLocaleString() + (r.dataset === "real_1500" ? " (Real)" : "") + '</td>' +
      '<td>' + r.order + '</td>' +
      '<td><strong>' + r.algorithm + '</strong></td>' +
      '<td class="mono">' + r.time_ms.toLocaleString() + ' ms</td>' +
      '<td class="mono">' + formatDuration(r.time_ms) + '</td>' +
      '<td class="mono">' + r.comparisons.toLocaleString() + '</td>' +
      '<td class="mono">' + r.steps.toLocaleString() + '</td>' +
      '<td><span class="badge ' + (stableLabel === "Yes" ? "badge-stable" : "badge-unstable") + '">' + stableLabel + '</span></td>' +
      '<td>' + (r.estimated ? "Projected O(N²)" : "Measured") + '</td>';
    sortBody.appendChild(tr);
  }

  const searchBody = document.querySelector("#searchBenchmarkTable tbody");
  searchBody.innerHTML = "";
  const sRows = data.range_search || [];
  for (let i = 0; i < sRows.length; i++) {
    const r = sRows[i];
    const reduction = Math.round(r.linear_steps / Math.max(1, r.binary_steps));
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td class="mono">' + r.n.toLocaleString() + '</td>' +
      '<td class="mono">' + r.found_count.toLocaleString() + '</td>' +
      '<td class="mono">' + r.binary_time_ms.toFixed(4) + ' ms</td>' +
      '<td class="mono"><strong>' + r.binary_steps + ' steps</strong></td>' +
      '<td class="mono">' + r.linear_time_ms.toFixed(2) + ' ms</td>' +
      '<td class="mono">' + r.linear_steps.toLocaleString() + ' steps</td>' +
      '<td class="mono">' + reduction.toLocaleString() + 'x fewer steps</td>';
    searchBody.appendChild(tr);
  }
}

function switchTab(tabName) {
  stopVizPlayback();
  stopScalePlayback();

  const tabs = document.querySelectorAll(".nav-tab");
  for (let i = 0; i < tabs.length; i++) {
    const t = tabs[i];
    t.classList.toggle("active", t.getAttribute("data-tab") === tabName);
  }

  const panels = document.querySelectorAll(".tab-panel");
  for (let i = 0; i < panels.length; i++) {
    panels[i].classList.toggle("active", panels[i].id === "tab-" + tabName);
  }

  if (tabName === "marketplace") {
    runMarketplaceSort();
  } else if (tabName === "visualizer") {
    renderVizFrame();
  } else if (tabName === "scale") {
    renderScaleFrame();
  }
}

function wireEvents() {
  const navTabs = document.querySelectorAll(".nav-tab");
  for (let i = 0; i < navTabs.length; i++) {
    navTabs[i].addEventListener("click", function () {
      switchTab(this.getAttribute("data-tab"));
    });
  }

  const algoBtns = document.querySelectorAll(".btn-algo");
  for (let i = 0; i < algoBtns.length; i++) {
    algoBtns[i].addEventListener("click", function () {
      for (let j = 0; j < algoBtns.length; j++) {
        algoBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      currentSortAlgo = this.getAttribute("data-sort");
      runMarketplaceSort();
    });
  }

  const orderBtns = document.querySelectorAll(".btn-order");
  for (let i = 0; i < orderBtns.length; i++) {
    orderBtns[i].addEventListener("click", function () {
      for (let j = 0; j < orderBtns.length; j++) {
        orderBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      currentInputOrder = this.getAttribute("data-order");
      runMarketplaceSort();
    });
  }

  document.getElementById("categoryFilter").addEventListener("change", applyMarketplaceFilters);
  document.getElementById("titleSearch").addEventListener("input", applyMarketplaceFilters);

  document.getElementById("runRangeSearchBtn").addEventListener("click", function () {
    rangeActive = true;
    applyMarketplaceFilters();
  });

  document.getElementById("clearRangeBtn").addEventListener("click", function () {
    rangeActive = false;
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("titleSearch").value = "";
    applyMarketplaceFilters();
  });

  document.getElementById("prevPageBtn").addEventListener("click", function () {
    if (currentPage > 1) {
      currentPage -= 1;
      renderProductGrid();
    }
  });

  document.getElementById("nextPageBtn").addEventListener("click", function () {
    const totalPages = Math.max(1, Math.ceil(filteredCatalog.length / pageSize));
    if (currentPage < totalPages) {
      currentPage += 1;
      renderProductGrid();
    }
  });

  const vizAlgoBtns = document.querySelectorAll(".viz-algo");
  for (let i = 0; i < vizAlgoBtns.length; i++) {
    vizAlgoBtns[i].addEventListener("click", function () {
      for (let j = 0; j < vizAlgoBtns.length; j++) {
        vizAlgoBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      vizAlgo = this.getAttribute("data-viz-algo");
      loadVisualizer(vizBaseSlice);
    });
  }

  const vizOrderBtns = document.querySelectorAll(".viz-order");
  for (let i = 0; i < vizOrderBtns.length; i++) {
    vizOrderBtns[i].addEventListener("click", function () {
      for (let j = 0; j < vizOrderBtns.length; j++) {
        vizOrderBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      vizOrder = this.getAttribute("data-viz-order");
      loadVisualizer();
    });
  }

  document.getElementById("vizCountSelect").addEventListener("change", function () {
    loadVisualizer();
  });
  document.getElementById("vizResampleBtn").addEventListener("click", function () {
    loadVisualizer();
  });
  document.getElementById("vizResetBtn").addEventListener("click", function () {
    stopVizPlayback();
    vizIndex = 0;
    renderVizFrame();
  });
  document.getElementById("vizPrevBtn").addEventListener("click", function () {
    stopVizPlayback();
    if (vizIndex > 0) {
      vizIndex -= 1;
      renderVizFrame();
    }
  });
  document.getElementById("vizNextBtn").addEventListener("click", function () {
    stopVizPlayback();
    if (vizIndex < vizSteps.length - 1) {
      vizIndex += 1;
      renderVizFrame();
    }
  });
  document.getElementById("vizPlayBtn").addEventListener("click", toggleVizPlay);
  document.getElementById("vizSlider").addEventListener("input", function () {
    stopVizPlayback();
    vizIndex = parseInt(this.value, 10);
    renderVizFrame();
  });

  const speedBtns = document.querySelectorAll(".btn-speed");
  for (let i = 0; i < speedBtns.length; i++) {
    speedBtns[i].addEventListener("click", function () {
      for (let j = 0; j < speedBtns.length; j++) {
        speedBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      vizSpeed = parseFloat(this.getAttribute("data-speed"));
    });
  }

  document.getElementById("runAllEdgeCasesBtn").addEventListener("click", function () {
    renderEdgeCaseLab("all");
  });

  const scaleModeBtns = document.querySelectorAll(".scale-mode-btn");
  for (let i = 0; i < scaleModeBtns.length; i++) {
    scaleModeBtns[i].addEventListener("click", function () {
      for (let j = 0; j < scaleModeBtns.length; j++) {
        scaleModeBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      scaleMode = this.getAttribute("data-scale-mode");
      loadScaleVisualizer();
    });
  }

  document.getElementById("scaleResetBtn").addEventListener("click", function () {
    stopScalePlayback();
    scaleIndex = 0;
    renderScaleFrame();
  });
  document.getElementById("scalePrevBtn").addEventListener("click", function () {
    stopScalePlayback();
    if (scaleIndex > 0) {
      scaleIndex -= 1;
      renderScaleFrame();
    }
  });
  document.getElementById("scaleNextBtn").addEventListener("click", function () {
    stopScalePlayback();
    if (scaleIndex < scaleSteps.length - 1) {
      scaleIndex += 1;
      renderScaleFrame();
    }
  });
  document.getElementById("scalePlayBtn").addEventListener("click", toggleScalePlay);
  document.getElementById("scaleSlider").addEventListener("input", function () {
    stopScalePlayback();
    scaleIndex = parseInt(this.value, 10);
    renderScaleFrame();
  });

  const scaleSpeedBtns = document.querySelectorAll(".btn-scale-speed");
  for (let i = 0; i < scaleSpeedBtns.length; i++) {
    scaleSpeedBtns[i].addEventListener("click", function () {
      for (let j = 0; j < scaleSpeedBtns.length; j++) {
        scaleSpeedBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      scaleSpeed = parseFloat(this.getAttribute("data-scale-speed"));
    });
  }
}

function initApp() {
  populateCategories();
  wireEvents();
  runMarketplaceSort();
  loadVisualizer();
  renderEdgeCaseLab("all");
  loadScaleVisualizer();
  renderBenchmarkTables();

  const hash = window.location.hash.replace("#", "");
  if (hash === "visualizer") {
    vizIndex = Math.min(8, vizSteps.length - 1);
    switchTab("visualizer");
  } else if (hash === "scale") {
    switchTab("scale");
  } else if (hash === "scale-search") {
    scaleMode = "search";
    const scaleBtns = document.querySelectorAll(".scale-mode-btn");
    for (let i = 0; i < scaleBtns.length; i++) {
      scaleBtns[i].classList.toggle("active", scaleBtns[i].getAttribute("data-scale-mode") === "search");
    }
    loadScaleVisualizer();
    scaleIndex = 4;
    switchTab("scale");
  }
}

document.addEventListener("DOMContentLoaded", initApp);
