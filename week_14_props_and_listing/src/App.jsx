import { useState } from 'react'
import './App.css'
import Button from './Components/Button.jsx'
import TestimonialCard from './Components/TestimonialCard.jsx'
import ProductList from './Components/ProductList.jsx'
import { products } from './data/products.js'

const categories = ['all', 'input', 'display', 'accessory']
const buttonVariations = [
  { variant: 'primary', size: 'sm', children: 'Save', icon: '✓' },
  { variant: 'primary', size: 'md', children: 'Continue', icon: '→' },
  { variant: 'primary', size: 'lg', children: 'Create account' },
  { variant: 'secondary', size: 'sm', children: 'Details' },
  { variant: 'secondary', size: 'md', children: 'Preview', icon: '◉' },
  { variant: 'secondary', size: 'lg', children: 'View collection' },
  { variant: 'danger', size: 'md', children: 'Delete', icon: '×' },
  { variant: 'danger', size: 'lg', children: 'Remove account', disabled: true },
]

const testimonials = [
  { id: 1, quote: 'The component patterns made my interface much easier to reason about.', name: 'Mina Khan', role: 'Frontend student' },
  { id: 2, quote: 'Props let me reuse one card for an entire collection.', name: 'Adeel Raza', role: 'React learner' },
  { id: 3, quote: 'The category filter is simple, clear, and instantly useful.', name: 'Sara Ali', role: 'UI designer' },
  { id: 4, quote: 'Mapping an array removed a surprising amount of repetition.', name: 'Hamza Noor', role: 'Web development student' },
  { id: 5, quote: 'Stable keys now make complete sense after seeing the result.', name: 'Zara Ahmed', role: 'Computer science student' },
  { id: 6, quote: 'A compact homework project that taught the core React model.', name: 'Omar Farooq', role: 'Bootcamp learner' },
]

export default function App() {
  const [category, setCategory] = useState('all')
  const [cartCount, setCartCount] = useState(0)
  const [notice, setNotice] = useState('')
  const [testimonialFilter, setTestimonialFilter] = useState('all')

  const visibleProducts =
    category === 'all'
      ? products
      : products.filter((product) => product.category === category)

  function handleAddToCart(id, title) {
    setCartCount((count) => count + 1)
    setNotice(`${title} added to your cart`)
  }

  const visibleTestimonials =
    testimonialFilter === 'all'
      ? testimonials
      : testimonials.filter((testimonial) => testimonial.role === testimonialFilter)

  return (
    <main className="shop-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Parts and Pieces home">
          <span className="brand-symbol" aria-hidden="true">P<span>/</span>P</span>
          <span>PARTS &amp; PIECES</span>
        </a>
        <nav className="header-actions" aria-label="Shop actions">
          <a href="#catalog">Catalog</a>
          <a href="#homework">Homework</a>
          <button type="button" className="cart-button" aria-label={`${cartCount} items in cart`}>
            Cart <span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow"><span /> Week 14 / React fundamentals</p>
        <h1>Good things,<br /><em>component by component.</em></h1>
        <p className="hero-copy">
          A small product collection built with props, reusable components,
          mapped lists, and conditional rendering.
        </p>
        <a className="hero-link" href="#catalog">Explore the collection <span aria-hidden="true">↓</span></a>
      </section>

      <section className="catalog" id="catalog" aria-labelledby="catalog-title">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">Current collection</p>
            <h2 id="catalog-title">Desktop essentials</h2>
          </div>
          <div className="filters" aria-label="Filter products">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? 'filter is-active' : 'filter'}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      </section>

      <section className="homework-section" id="homework" aria-labelledby="homework-title">
        <div className="homework-heading">
          <div>
            <p className="eyebrow">Homework tasks</p>
            <h2 id="homework-title">Components &amp; lists</h2>
          </div>
        </div>

        <article className="homework-card" aria-labelledby="button-task-title">
          <div className="homework-card-heading">
            <span>01</span>
            <div>
              <p>Reusable component</p>
              <h3 id="button-task-title">Button variations</h3>
            </div>
          </div>
          <div className="button-grid">
            {buttonVariations.map((variation, index) => (
              <Button
                key={`${variation.variant}-${variation.size}-${index}`}
                {...variation}
              />
            ))}
          </div>
        </article>

        <article className="homework-card" aria-labelledby="testimonial-task-title">
          <div className="homework-card-heading testimonial-heading">
            <div>
              <span>02</span>
              <div>
                <p>Mapped collection</p>
                <h3 id="testimonial-task-title">Testimonials</h3>
              </div>
            </div>
            <label className="testimonial-filter">
              <span>Filter by role</span>
              <select
                value={testimonialFilter}
                onChange={(event) => setTestimonialFilter(event.target.value)}
              >
                <option value="all">All testimonials</option>
                <option value="Frontend student">Frontend student</option>
                <option value="React learner">React learner</option>
                <option value="UI designer">UI designer</option>
              </select>
            </label>
          </div>
          {visibleTestimonials.length === 0 ? (
            <p className="testimonial-empty">No testimonials match this role.</p>
          ) : (
            <div className="testimonial-grid">
              {visibleTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} {...testimonial} />
              ))}
            </div>
          )}
        </article>
      </section>

      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <span aria-hidden="true">✓</span>
          <p>{notice}</p>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">×</button>
        </div>
      )}

      <footer className="site-footer">
        <span>Props down. Events up.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  )
}
