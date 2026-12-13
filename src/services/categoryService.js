import { categories } from '../data/categories'
import { products } from '../data/products'

/**
 * Category service — mock implementation for now, ready to be replaced with
 * `api.get('/categories')` when the Laravel backend is connected.
 */

const simulateLatency = (duration = 120) =>
  new Promise((resolve) => {
    setTimeout(resolve, duration)
  })

export async function listCategories() {
  await simulateLatency()
  return categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.category === category.slug)
      .length,
  }))
}

export async function getCategoryBySlug(slug) {
  await simulateLatency(80)
  const category = categories.find((item) => item.slug === slug)
  if (!category) return null
  return {
    ...category,
    productCount: products.filter((product) => product.category === category.slug)
      .length,
  }
}

const categoryService = {
  list: listCategories,
  getBySlug: getCategoryBySlug,
}

export default categoryService
