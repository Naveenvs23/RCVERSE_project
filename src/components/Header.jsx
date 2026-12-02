import React from 'react'

import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Heart, User, Search } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <Link to="/" className="logo">
          RC<span>VERSE</span>
        </Link>

        {/* Navigation */}
        <nav className="navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
        </nav>

        {/* Search */}
        <div className="header-search">
          <Search size={18} />
          <input type="text" placeholder="Search RC cars..." />
        </div>

        {/* Actions */}
        <div className="header-actions">
          <Link to="/wishlist" aria-label="Wishlist">
            <Heart size={21} />
          </Link>

          <Link to="/cart" aria-label="Cart">
            <ShoppingCart size={21} />
          </Link>

          <Link to="/login" aria-label="Account">
            <User size={21} />
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;
