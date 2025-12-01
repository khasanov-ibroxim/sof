// @ts-ignore
import React, { createContext, useContext, useState, ReactNode, MouseEvent } from 'react';
import { CartItem, MenuItem, CartContextType } from '../types';

// --- Router Context & Types ---
interface Location {
  pathname: string;
}

interface RouterContextType {
  location: Location;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a CartProvider');
  }
  return context;
};

export const useLocation = () => {
  return useRouter().location;
};

export const Link: React.FC<{ to: string; children: ReactNode; className?: string; onClick?: () => void }> = ({
                                                                                                                to,
                                                                                                                children,
                                                                                                                className,
                                                                                                                onClick
                                                                                                              }) => {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick();
    navigate(to);
  };

  return (
      <a href={to} onClick={handleClick} className={className}>
        {children}
      </a>
  );
};

export const Routes: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { location } = useRouter();
  let found: ReactNode = null;

  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && !found) {
      const { path } = child.props as { path: string };
      if (path === location.pathname) {
        found = child;
      }
    }
  });

  return <>{found}</>;
};

export const Route: React.FC<{ path: string; element: ReactNode }> = ({ element }) => {
  return <>{element}</>;
};

// --- Cart Context ---
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Router State - Using purely in-memory state to avoid SecurityError in sandboxed iframes
  const [path, setPath] = useState('/');

  const navigate = (to: string) => {
    // We do not use window.history.pushState here to avoid SecurityError in restricted environments
    setPath(to);
    window.scrollTo(0, 0);
  };

  const routerValue = {
    location: { pathname: path },
    navigate
  };

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      // @ts-ignore
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        }).filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
      <RouterContext.Provider value={routerValue}>
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, updateQuantity, total, itemCount, clearCart }}
        >
          {children}
        </CartContext.Provider>
      </RouterContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};