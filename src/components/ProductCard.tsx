import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation to product page
        addToCart(product);
    };

    return (
        <Link to={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                {/* Quick Add Button */}
                <button
                    onClick={handleAddToCart}
                    className="absolute bottom-4 right-4 p-3 bg-white text-secondary rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white"
                    title="Add to Cart"
                >
                    <ShoppingBag size={20} />
                </button>
            </div>
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-lg font-medium text-secondary group-hover:text-primary transition-colors">
                        {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                </div>
                <p className="text-lg font-medium text-secondary">
                    ₦{product.price.toLocaleString()}
                </p>
            </div>
        </Link>
    );
};

export default ProductCard;
