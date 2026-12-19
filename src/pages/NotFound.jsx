import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <div className="container-page">
      <EmptyState
        icon={Compass}
        title="Page not found"
        message="The page you're looking for doesn't exist or has moved. Let's get you back on track."
      >
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
        <Link to="/products" className="btn-outline">
          Shop All
        </Link>
      </EmptyState>
    </div>
  )
}
