function formatPrice(price) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function ProductCard({
  id,
  title,
  price,
  category,
  inStock,
  image,
  onAddToCart,
}) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={image} alt={title} className="product-image" />
        <span className="category-label">{category}</span>
        {price > 10000 && <span className="delivery-label">Free delivery</span>}
      </div>
      <div className="product-content">
        <div>
          <h3>{title}</h3>
          <p className={inStock ? 'stock in-stock' : 'stock out-stock'}>
            <span aria-hidden="true" />
            {inStock ? 'In stock' : 'Sold out'}
          </p>
        </div>
        <strong className="product-price">{formatPrice(price)}</strong>
        <button
          type="button"
          className="add-button"
          disabled={!inStock}
          onClick={() => onAddToCart(id, title)}
        >
          {inStock ? 'Add to cart' : 'Unavailable'}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
