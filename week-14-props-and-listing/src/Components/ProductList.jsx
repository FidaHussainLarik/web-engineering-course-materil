import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <span aria-hidden="true">×</span>
        <h3>No products match.</h3>
        <p>Try another category or reset the collection.</p>
      </div>
    )
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}
