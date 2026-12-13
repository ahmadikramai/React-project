export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest arrivals' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
]

export const PRICE_PRESETS = [
  { label: 'Under Rs. 100,000', min: 0, max: 100000 },
  { label: 'Rs. 100,000 – 200,000', min: 100000, max: 200000 },
  { label: 'Rs. 200,000 – 300,000', min: 200000, max: 300000 },
  { label: 'Over Rs. 300,000', min: 300000, max: null },
]

export function filterAndSortProducts(products, filters = {}) {
  const {
    category,
    search = '',
    minPrice = null,
    maxPrice = null,
    sort = 'featured',
  } = filters

  const query = search.trim().toLowerCase()

  let result = products.filter((product) => {
    if (category && product.category !== category) return false
    if (minPrice !== null && minPrice !== '' && product.price < Number(minPrice)) {
      return false
    }
    if (maxPrice !== null && maxPrice !== '' && product.price > Number(maxPrice)) {
      return false
    }
    if (query) {
      const haystack = `${product.name} ${product.category} ${product.material} ${product.description}`.toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })

  result = [...result]

  switch (sort) {
    case 'price-low':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      result.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      )
      break
    case 'rating':
      result.sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      )
      break
    case 'featured':
    default:
      result.sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) {
          return Number(b.featured) - Number(a.featured)
        }
        return b.rating - a.rating
      })
      break
  }

  return result
}

export function getRelatedProducts(products, product, limit = 4) {
  if (!product) return []
  return products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, limit)
}

export function getPriceBounds(products) {
  if (!products.length) return { min: 0, max: 400000 }
  const prices = products.map((product) => product.price)
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}
