import { ArrowLeft, Compass, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page Not Found')

  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-16 text-center sm:py-24">
      <p className="font-display text-[clamp(5rem,16vw,10rem)] leading-none text-walnut/10">
        404
      </p>
      <div className="-mt-6 sm:-mt-10">
        <p className="flex items-center justify-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Page not found
        </p>
        <h1 className="mt-4 max-w-lg text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.08] text-ink">
          This room does not exist — yet.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
          The page you are looking for may have moved, or the link might be
          slightly off. Let us help you find your way back.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/">
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button to="/shop" variant="secondary">
            Browse the collection
          </Button>
        </div>
        <Link
          to="/contact"
          className="mt-7 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-walnut"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          Still lost? Talk to our team
        </Link>
      </div>
    </div>
  )
}
