export interface Product {
    id: string;
    name: string;
    price: number;
    category: Category;
    image: string;
    description: string;
}

export type Category = 'All' | 'Men' | 'Women' | 'Unisex' | 'Accessories';

export interface CartItem extends Product {
    quantity: number;
}

export interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    cartTotal: number;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
    cartCount: number;
}
