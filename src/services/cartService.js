import api from './api'

/**
 * Cart service skeleton for the Laravel API.
 * The storefront currently keeps the cart in React state + localStorage so it
 * works without a backend. These methods are ready for server-side carts later.
 */
export const cartService = {
  getCart: () => api.get('/cart'),
  addItem: (productId, quantity = 1) =>
    api.post('/cart/items', { product_id: productId, quantity }),
  updateItem: (itemId, quantity) =>
    api.patch(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
  clear: () => api.delete('/cart'),
}

export default cartService
