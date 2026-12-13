/* eslint-disable react-refresh/only-export-components -- the provider and its hook intentionally share this module */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import categoryService from '../services/categoryService'
import productService from '../services/productService'

const CatalogContext = createContext(null)

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    Promise.all([productService.list(), categoryService.list()])
      .then(([productList, categoryList]) => {
        if (!active) return
        setProducts(productList)
        setCategories(categoryList)
      })
      .catch((err) => {
        if (!active) return
        setError(err.userMessage || err.message || 'Unable to load the collection.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({
      products,
      categories,
      loading,
      error,
      getProductById: (id) => products.find((product) => product.id === id) || null,
      getProductBySlug: (slug) =>
        products.find((product) => product.slug === slug) || null,
      getCategoryBySlug: (slug) =>
        categories.find((category) => category.slug === slug) || null,
      getCategoryName: (slug) =>
        categories.find((category) => category.slug === slug)?.name || slug,
    }),
    [products, categories, loading, error],
  )

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const context = useContext(CatalogContext)
  if (!context) {
    throw new Error('useCatalog must be used inside a CatalogProvider')
  }
  return context
}

export default CatalogContext
