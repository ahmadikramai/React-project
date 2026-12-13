import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import Layout from './components/layout/Layout'
import About from './pages/About'
import Cart from './pages/Cart'
import Category from './pages/Category'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProductDetails from './pages/ProductDetails'
import Shop from './pages/Shop'
import Wishlist from './pages/Wishlist'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      <Toaster
        position="bottom-right"
        closeButton
        richColors={false}
        toastOptions={{
          duration: 3600,
          style: {
            background: '#ffffff',
            border: '1px solid #e7e1d8',
            color: '#24211e',
            borderRadius: '14px',
            fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
            fontSize: '13px',
            boxShadow: '0 22px 50px -28px rgba(36, 33, 30, 0.4)',
          },
          className: 'woodora-toast',
        }}
      />
    </>
  )
}
