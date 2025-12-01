// @ts-ignore
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu as MenuIcon, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
// @ts-ignore
import logo from "../assets/logo.png"

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, label }: { to: string; label: string }) => (
    <Link
      to={to}
      onClick={() => setIsOpen(false)}
      className={`relative px-4 py-2 font-serif font-medium transition-colors ${
        isActive(to) ? 'text-gold-400' : 'text-gray-300 hover:text-white'
      }`}
    >
      {label}
      {isActive(to) && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gold-400 rounded-full" />
      )}
    </Link>
  );

  return (
    <nav className="fixed top-0 w-full z-40 bg-dark-900/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <span className="font-serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600">
              <img src={logo} alt="sof" style={{ width: '150px', height: '100px', objectFit: 'cover' }} />
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <NavLink to="/" label="Бош саҳифа" />
              <NavLink to="/menu" label="Меню" />
              <Link to="/cart" className="relative p-2 text-gray-300 hover:text-gold-400 transition-colors">
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-600 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                    {itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative text-gray-300">
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-600 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-900 border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-white hover:text-gold-400"
            >
              Home
            </Link>
            <Link
              to="/menu"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-white hover:text-gold-400"
            >
              Menu
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gold-400"
            >
              View Cart
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;