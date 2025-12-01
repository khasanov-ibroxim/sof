import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import {MENU_ITEMS} from "./context/menu_db.jsx";
import { CartProvider } from './context/CartContext';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

const App = () => {
    return (
        <CartProvider>
            <Router>
                <ScrollToTop />
                <div className="bg-dark-900 min-h-screen text-gray-100 font-sans selection:bg-gold-500 selection:text-black">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home popularDishes={MENU_ITEMS.filter(i => i.popular)} />} />
                        <Route path="/menu" element={<Menu items={MENU_ITEMS} />} />
                        <Route path="/cart" element={<Cart />} />
                    </Routes>
                    <Footer />

                </div>
            </Router>
        </CartProvider>
    );
};

export default App;