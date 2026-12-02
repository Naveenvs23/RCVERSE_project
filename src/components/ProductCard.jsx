import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";

const imagePlaceholder = "/images/image-placeholder.svg";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image || imagePlaceholder}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = imagePlaceholder;
          }}
        />

        {product.featured && (
          <span className="featured-badge">Featured</span>
        )}
      </div>

      <div className="product-info">
        <p className="product-brand">{product.brand}</p>

        <h3>{product.name}</h3>

        <p className="product-category">{product.category}</p>

        <h4>₹{product.price.toLocaleString("en-IN")}</h4>

        <div className="product-buttons">
          <Link to={`/products/${product.id}`}>
            View Details
          </Link>
          <button aria-label="Add to wishlist">
            <Heart size={18} />
          </button>

          <button aria-label="Add to cart">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

    </div>
  );
}

export default ProductCard;
