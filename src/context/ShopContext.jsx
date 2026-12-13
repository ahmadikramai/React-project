/* eslint-disable react-refresh/only-export-components -- the provider and its hook intentionally share this module */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { toast } from 'sonner'
import {
  calculateShipping,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../utils/format'
import { readStorage, writeStorage } from '../utils/storage'
import { useCatalog } from './CatalogContext'

const CART_KEY = 'woodora.cart.v1'
const WISHLIST_KEY = 'woodora.wishlist.v1'
const MAX_QUANTITY = 10

const ShopContext = createContext(null)

function loadCart() {
  const stored = readStorage(CART_KEY, [])
  if (!Array.isArray(stored)) return []
  return stored
    .filter(
      (item) =>
        item &&
        Number.isFinite(Number(item.id)) &&
        Number.isFinite(Number(item.quantity)),
    )
    .map((item) => ({
      id: Number(item.id),
      quantity: Math.min(
        Math.max(Math.round(Number(item.quantity)) || 1, 1),
        MAX_QUANTITY,
      ),
    }))
}

function loadWishlist() {
  const stored = readStorage(WISHLIST_KEY, [])
  if (!Array.isArray(stored)) return []
  return [...new Set(stored.map(Number).filter(Number.isFinite))]
}

export function ShopProvider({ children }) {
  const { products } = useCatalog()
  const [cart, setCart] = useState(loadCart)
  const [wishlist, setWishlist] = useState(loadWishlist)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [quickViewId, setQuickViewId] = useState(null)

  useEffect(() => {
    writeStorage(CART_KEY, cart)
  }, [cart])

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlist)
  }, [wishlist])

  const closeOverlays = useCallback(() => {
    setCartOpen(false)
    setSearchOpen(false)
    setAccountOpen(false)
    setQuickViewId(null)
  }, [])

  const openCart = useCallback(() => {
    setSearchOpen(false)
    setAccountOpen(false)
    setQuickViewId(null)
    setCartOpen(true)
  }, [])

  const openSearch = useCallback(() => {
    setCartOpen(false)
    setAccountOpen(false)
    setQuickViewId(null)
    setSearchOpen(true)
  }, [])

  const openAccount = useCallback(() => {
    setCartOpen(false)
    setSearchOpen(false)
    setQuickViewId(null)
    setAccountOpen(true)
  }, [])

  const openQuickView = useCallback((product) => {
    const id = typeof product === 'object' ? product?.id : product
    if (!id) return
    setCartOpen(false)
    setSearchOpen(false)
    setAccountOpen(false)
    setQuickViewId(id)
  }, [])

  const closeQuickView = useCallback(() => setQuickViewId(null), [])

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const item = typeof product === 'object' ? product : null
      const id = item?.id ?? Number(product)
      const amount = Math.min(
        Math.max(Math.round(Number(quantity)) || 1, 1),
        MAX_QUANTITY,
      )

      if (!id) return

      if (item?.stock === 'out-of-stock') {
        toast.error('This piece is currently unavailable', {
          description: 'Join the waitlist by contacting our team.',
        })
        return
      }

      setCart((previous) => {
        const existing = previous.find((line) => line.id === id)
        if (existing) {
          return previous.map((line) =>
            line.id === id
              ? {
                  ...line,
                  quantity: Math.min(line.quantity + amount, MAX_QUANTITY),
                }
              : line,
          )
        }
        return [...previous, { id, quantity: amount }]
      })

      toast.success(`${item?.name || 'Your piece'} added to the bag`, {
        description:
          amount > 1 ? `${amount} pieces reserved for you.` : undefined,
      })
    },
    [],
  )

  const updateQuantity = useCallback((id, quantity) => {
    const nextQuantity = Math.min(
      Math.max(Math.round(Number(quantity)) || 0, 0),
      MAX_QUANTITY,
    )
    setCart((previous) =>
      nextQuantity <= 0
        ? previous.filter((line) => line.id !== id)
        : previous.map((line) =>
            line.id === id ? { ...line, quantity: nextQuantity } : line,
          ),
    )
  }, [])

  const removeFromCart = useCallback((id) => {
    setCart((previous) => previous.filter((line) => line.id !== id))
    toast('Removed from your bag')
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const toggleWishlist = useCallback(
    (product) => {
      const id = typeof product === 'object' ? product?.id : Number(product)
      if (!id) return
      setWishlist((previous) => {
        const exists = previous.includes(id)
        if (exists) {
          toast('Removed from your wishlist')
          return previous.filter((item) => item !== id)
        }
        toast.success(`${product?.name || 'This piece'} saved to your wishlist`)
        return [...previous, id]
      })
    },
    [],
  )

  const removeFromWishlist = useCallback((id) => {
    setWishlist((previous) => previous.filter((item) => item !== id))
    toast('Removed from your wishlist')
  }, [])

  const clearWishlist = useCallback(() => {
    setWishlist([])
    toast('Your wishlist has been cleared')
  }, [])

  const isWishlisted = useCallback(
    (id) => wishlist.includes(Number(id)),
    [wishlist],
  )

  const cartItems = useMemo(
    () =>
      cart
        .map((line) => {
          const product = products.find((item) => item.id === line.id)
          if (!product) return null
          return {
            product,
            quantity: line.quantity,
            lineTotal: product.price * line.quantity,
          }
        })
        .filter(Boolean),
    [cart, products],
  )

  const cartCount = useMemo(
    () => cart.reduce((total, line) => total + line.quantity, 0),
    [cart],
  )

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.lineTotal, 0),
    [cartItems],
  )

  const shipping = calculateShipping(subtotal)
  const total = subtotal + shipping

  const wishlistProducts = useMemo(
    () =>
      wishlist
        .map((id) => products.find((product) => product.id === id))
        .filter(Boolean),
    [wishlist, products],
  )

  const quickViewProduct = useMemo(
    () => products.find((product) => product.id === quickViewId) || null,
    [products, quickViewId],
  )

  const value = useMemo(
    () => ({
      cart,
      cartItems,
      cartCount,
      subtotal,
      shipping,
      total,
      wishlist,
      wishlistProducts,
      wishlistCount: wishlist.length,
      quickViewProduct,
      quickViewId,
      cartOpen,
      searchOpen,
      accountOpen,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      standardShippingFee: STANDARD_SHIPPING_FEE,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      isWishlisted,
      openCart,
      closeCart: () => setCartOpen(false),
      openSearch,
      closeSearch: () => setSearchOpen(false),
      openAccount,
      closeAccount: () => setAccountOpen(false),
      openQuickView,
      closeQuickView,
      closeOverlays,
    }),
    [
      cart,
      cartItems,
      cartCount,
      subtotal,
      shipping,
      total,
      wishlist,
      wishlistProducts,
      quickViewProduct,
      quickViewId,
      cartOpen,
      searchOpen,
      accountOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      isWishlisted,
      openCart,
      openSearch,
      openAccount,
      openQuickView,
      closeQuickView,
      closeOverlays,
    ],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) {
    throw new Error('useShop must be used inside a ShopProvider')
  }
  return context
}

export default ShopContext
