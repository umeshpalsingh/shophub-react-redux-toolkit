import { useState } from 'react'
import { useSelector } from 'react-redux'
import './Header.css'
import AddToCart from './AddToCart'
import { Link } from 'react-router-dom'

function Header({ cartCount }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className="header">
            <div className="header-container">
                {/* Brand / Logo */}
                <a href="#home" className="header-brand" onClick={closeMenu}>
                    <span className="brand-icon">🛍️</span>
                    <span className="brand-text">ShopHub</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="desktop-nav" aria-label="Main Navigation">
                    <ul className="nav-list">
                        <li><Link to='/'>Home</Link></li>
                    </ul>
                </nav>

                {/* Actions (Shopping Cart + Mobile Hamburger) */}
                <div className="header-actions">
                    {/* Shopping Cart Button */}
                    <Link to='/cart'>
                        <AddToCart />
                    </Link>


                    {/* Mobile Hamburger Toggle */}
                    <button
                        className="mobile-menu-btn"
                        onClick={toggleMenu}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <div className={`mobile-nav-menu ${isMenuOpen ? 'open' : ''}`}>
                <ul className="mobile-nav-list">
                    <li><Link to='/'>Home</Link></li>
                </ul>
            </div>
        </header>
    )
}

export default Header
