import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h2>RCVERSE</h2>
          <p>
            Explore the world of remote-controlled
            automotive performance.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <p className="copyright">
          © 2026 RCVERSE. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
export default Footer;
