import { Outlet } from 'react-router-dom'
import AccountModal from './AccountModal'
import AnnouncementBar from './AnnouncementBar'
import CartDrawer from './CartDrawer'
import Footer from './Footer'
import Header from './Header'
import ScrollToTop from './ScrollToTop'
import SearchOverlay from './SearchOverlay'
import QuickViewModal from '../products/QuickViewModal'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <ScrollToTop />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AccountModal />
      <QuickViewModal />
    </div>
  )
}
