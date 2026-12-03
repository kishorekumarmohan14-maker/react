function ProductCard({ name, price, category, imageUrl }) {
  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} className="product-image" />
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3>{name}</h3>
        <p className="product-price">{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;