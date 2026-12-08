/* Shop page filters, kept in the address bar so a filtered view can be shared or bookmarked:
     /shop?category=electronics,fashion&vendor=store-one&price=2000-10000&show=new&stock=1&sort=price-asc&q=watch
   Within one filter the choices add up (OR); different filters narrow down (AND). */

export const PRICE_BUCKETS = [
  { id: 'under-2000', label: 'Under ₹2,000', min: 0, max: 2000 },
  { id: '2000-10000', label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { id: '10000-25000', label: '₹10,000 – ₹25,000', min: 10000, max: 25000 },
  { id: 'over-25000', label: 'Above ₹25,000', min: 25000, max: Infinity },
];

export const HIGHLIGHTS = [
  { id: 'new', label: 'New arrivals', test: (p) => p.tags.some((t) => /new/i.test(t)) },
  { id: 'bestseller', label: 'Best sellers', test: (p) => p.tags.some((t) => /bestseller/i.test(t)) },
  { id: 'featured', label: 'Featured', test: (p) => p.featured },
  { id: 'handmade', label: 'Artisan & Handmade', test: (p) => p.tags.some((t) => /handmade|artisan/i.test(t)) },
  { id: 'sale', label: 'On sale', test: (p) => !!p.compareAt },
];

export const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
];

const LIST_KEYS = ['category', 'vendor', 'price', 'show'];

/* URLSearchParams → { category: Set, vendor: Set, price: Set, show: Set, stock, sort, q } */
export function readFilters(params) {
  const f = {};
  LIST_KEYS.forEach((k) => { f[k] = new Set((params.get(k) || '').split(',').map((v) => v.trim()).filter(Boolean)); });
  // Accept legacy ?weave= param if any older links point to it
  (params.get('weave') || '').split(',').map((v) => v.trim()).filter(Boolean).forEach((v) => f.category.add(v));
  f.stock = params.get('stock') === '1';
  f.sort = SORTS.some((s) => s.id === params.get('sort')) ? params.get('sort') : 'featured';
  f.q = (params.get('q') || '').trim();
  return f;
}

export function writeFilters(f) {
  const p = new URLSearchParams();
  LIST_KEYS.forEach((k) => { if (f[k]?.size) p.set(k, [...f[k]].join(',')); });
  if (f.stock) p.set('stock', '1');
  if (f.q) p.set('q', f.q);
  if (f.sort && f.sort !== 'featured') p.set('sort', f.sort);
  return p.toString();
}

export const activeCount = (f) => LIST_KEYS.reduce((n, k) => n + f[k].size, 0) + (f.stock ? 1 : 0) + (f.q ? 1 : 0);

const norm = (s) => String(s || '').toLowerCase();

function passes(p, f, wishlist, skip) {
  if (skip !== 'category' && f.category.size && !p.categories.some((c) => f.category.has(c.handle))) return false;
  if (skip !== 'vendor' && f.vendor.size && !(p.seller && f.vendor.has(p.seller.handle))) return false;
  if (skip !== 'price' && f.price.size && !PRICE_BUCKETS.some((b) => f.price.has(b.id) && p.price >= b.min && p.price < b.max)) return false;
  if (skip !== 'show' && f.show.size && ![...f.show].some((id) => (id === 'wishlist'
    ? wishlist.includes(p.id)
    : HIGHLIGHTS.find((h) => h.id === id)?.test(p)))) return false;
  if (skip !== 'stock' && f.stock && !p.inStock) return false;
  if (f.q) {
    const hay = norm([p.name, p.collection, p.seller?.name, p.description, ...p.categories.map((c) => c.name), ...p.tags].join(' '));
    if (!norm(f.q).split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

const SORTERS = {
  featured: (a, b) => a.rank - b.rank || new Date(b.createdAt) - new Date(a.createdAt),
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
};

export function applyFilters(list, f, wishlist = []) {
  return list.filter((p) => passes(p, f, wishlist)).sort(SORTERS[f.sort] || SORTERS.featured);
}

/* The choices for each filter with how many products each would show. */
export function facetOptions(list, f, wishlist = []) {
  const count = (facet, test) => list.filter((p) => passes(p, f, wishlist, facet) && test(p)).length;

  const categories = new Map();
  const vendors = new Map();
  list.forEach((p) => {
    p.categories.forEach((c) => categories.set(c.handle, c.name));
    if (p.seller) vendors.set(p.seller.handle, p.seller.name);
  });

  return {
    category: [...categories.entries()]
      .sort(([, a], [, b]) => a.localeCompare(b))
      .map(([id, label]) => ({ id, label, count: count('category', (p) => p.categories.some((c) => c.handle === id)) })),
    price: PRICE_BUCKETS
      .map((b) => ({ id: b.id, label: b.label, count: count('price', (p) => p.price >= b.min && p.price < b.max) })),
    vendor: [...vendors.entries()]
      .sort(([, a], [, b]) => a.localeCompare(b))
      .map(([id, label]) => ({ id, label, count: count('vendor', (p) => p.seller?.handle === id) })),
    show: [
      ...HIGHLIGHTS.filter((h) => list.some(h.test)).map((h) => ({ id: h.id, label: h.label, count: count('show', h.test) })),
      ...(wishlist.length || f.show.has('wishlist')
        ? [{ id: 'wishlist', label: 'My wishlist', count: count('show', (p) => wishlist.includes(p.id)) }]
        : []),
    ],
    stock: count('stock', (p) => p.inStock),
  };
}

export function shopHref(target = 'all') {
  if (typeof target === 'string' && target.startsWith('?')) return `/shop${target}`;
  const map = {
    all: '',
    new: '?show=new',
    bestseller: '?show=bestseller',
    sale: '?show=sale',
    featured: '?show=featured',
    wishlist: '?show=wishlist',
  };
  return `/shop${map[target] ?? ''}`;
}
