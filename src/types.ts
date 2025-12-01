export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    popular?: boolean;
}

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface CartContextType {
    cart: CartItem[];
    addToCart: (item: MenuItem) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, delta: number) => void;
    total: number;
    itemCount: number;
    clearCart: () => void;
}
