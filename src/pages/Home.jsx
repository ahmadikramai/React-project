import BestSellers from '../components/home/BestSellers'
import CategoryShowcase from '../components/home/CategoryShowcase'
import Hero from '../components/home/Hero'
import NewArrivals from '../components/home/NewArrivals'
import NewsletterSection from '../components/home/NewsletterSection'
import PromoBanner from '../components/home/PromoBanner'
import ShopByRoom from '../components/home/ShopByRoom'
import Testimonials from '../components/home/Testimonials'
import WhyChooseUs from '../components/home/WhyChooseUs'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <CategoryShowcase />
      <BestSellers />
      <PromoBanner />
      <NewArrivals />
      <ShopByRoom />
      <WhyChooseUs />
      <Testimonials />
      <NewsletterSection />
    </>
  )
}
