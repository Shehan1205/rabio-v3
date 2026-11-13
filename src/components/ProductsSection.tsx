import { products } from '../site-data'
import ProductCarousel from './ProductCarousel'

export default function ProductsSection({ reduced }: { reduced: boolean }) {
  return <section className="products-section section-space" id="products" aria-labelledby="products-title" tabIndex={-1}>
    <div className="page-width">
      <div className="section-top technical" data-reveal><span>02 / MADE AT RABIO</span><span>IDEAS TAKING SHAPE.</span></div>
      <div className="products-heading" data-reveal><h2 id="products-title">Our <em className="serif">Products.</em></h2><p>Software for the way businesses work.<br />Explore the ideas we’re shaping.</p></div>
      <div data-reveal><ProductCarousel items={products} reduced={reduced} /></div>
    </div>
  </section>
}
