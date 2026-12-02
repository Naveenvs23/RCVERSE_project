import {useEffect,useState} from "react"
import {Link} from "react-router-dom"

import {getProducts} from "../services/productService"
import ProductCard from "../components/ProductCard"

function Home(){
    const [products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try{
                const data = await getProducts()
                setProducts(data);
            }
            catch (err) {
                setError("Unable to load products. Please try again.");

            }
            finally {
                setLoading(false)
            }
        }

        fetchProducts();
    },[])

    const featuredProducts= products.filter(
        (products) => products.featured
    )

    const categories = [
    "Off-Road",
    "Monster Truck",
    "On-Road",
    "Crawler",
    "Mini RC"
    ]

return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO RCVERSE</p>

          <h1>
            EXPERIENCE THE
            <span> THRILL OF RC</span>
          </h1>

          <p>
            Discover premium remote-controlled cars
            built for speed, adventure and performance.
          </p>

          <Link to="/products" className="hero-button">
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2>Explore Categories</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              key={category}
              className="category-card"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p>OUR COLLECTION</p>
            <h2>Featured RC Cars</h2>
          </div>

          <Link to="/products">View All →</Link>
        </div>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
            
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      {/* Promotional Banner */}
      <section className="promo-section">
        <h2>READY FOR YOUR NEXT ADVENTURE?</h2>

        <p>
          Find your perfect RC vehicle and take control.
        </p>

        <Link to="/products">Shop Now</Link>
      </section>

    </div>
  );
}

export default Home;