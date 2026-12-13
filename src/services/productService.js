import { products } from '../data/products'

/**
 * Product service — currently backed by local catalogue data.
 * Replace the bodies of these functions with `api.get(...)` calls when the
 * Laravel API is ready. The component layer only depends on this interface.
 */

const simulateLatency = (duration = 160) =>
  new Promise((resolve) => {
    setTimeout(resolve, duration)
  })

export async function listProducts() {
  await simulateLatency()
  return products.map((product) => ({ ...product }))
}

export async function getProductBySlug(slug) {
  await simulateLatency(120)
  const product = products.find((item) => item.slug === slug)
  return product ? { ...product } : null
}

export async function getFeaturedProducts(limit = 8) {
  await simulateLatency()
  return products
    .filter((product) => product.featured)
    .slice(0, limit)
    .map((product) => ({ ...product }))
}

export async function getNewArrivals(limit = 4) {
  await simulateLatency()
  return products
    .filter((product) => product.newArrival)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit)
    .map((product) => ({ ...product }))
}

export async function getRelatedProducts(slug, limit = 4) {
  await simulateLatency(120)
  const current = products.find((item) => item.slug === slug)
  if (!current) return []
  return products
    .filter(
      (item) => item.id !== current.id && item.category === current.category,
    )
    .slice(0, limit)
    .map((product) => ({ ...product }))
}

export async function searchProducts(query, limit = 8) {
  await simulateLatency(100)
  const term = query.trim().toLowerCase()
  if (!term) return []
  return products
    .filter((product) =>
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(term),
    )
    .slice(0, limit)
    .map((product) => ({ ...product }))
}

const productService = {
  list: listProducts,
  getBySlug: getProductBySlug,
  getFeatured: getFeaturedProducts,
  getNewArrivals,
  getRelated: getRelatedProducts,
  search: searchProducts,
}

export default productService
