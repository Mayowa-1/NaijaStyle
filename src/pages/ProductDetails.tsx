import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';

import { useCart } from '../context/CartContext';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find((p) => p.id === id);
    const { addToCart } = useCart();

    if (!product) {
        return (
            <div className="pt-32 pb-12 text-center">
                <h2 className="text-2xl font-bold text-secondary">Product not found</h2>
                <Link to="/gallery" className="text-primary hover:underline mt-4 inline-block">
                    Return to Gallery
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-20 min-h-screen bg-neutral">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link
                    to="/gallery"
                    className="inline-flex items-center text-gray-500 hover:text-primary mb-8 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Gallery
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {/* Product Image */}
                    <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden shadow-lg">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover object-center"
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-center">
                        <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                            {product.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">
                            {product.name}
                        </h1>
                        <p className="text-2xl font-medium text-secondary mb-6">
                            ₦{product.price.toLocaleString()}
                        </p>

                        <div className="prose prose-lg text-gray-600 mb-8">
                            <p>{product.description}</p>
                        </div>

                        <div className="space-y-4 mb-8">
                            <button
                                onClick={() => addToCart(product)}
                                className="w-full bg-secondary text-white py-4 px-8 rounded-none hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 text-lg font-medium"
                            >
                                <ShoppingBag size={24} />
                                <span>Add to Cart</span>
                            </button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200">
                            <div className="flex items-start space-x-3">
                                <Truck className="text-primary flex-shrink-0" size={24} />
                                <div>
                                    <h4 className="font-medium text-secondary">Free Delivery</h4>
                                    <p className="text-sm text-gray-500">On orders over ₦100,000</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <ShieldCheck className="text-primary flex-shrink-0" size={24} />
                                <div>
                                    <h4 className="font-medium text-secondary">Authentic Quality</h4>
                                    <p className="text-sm text-gray-500">Guaranteed premium materials</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
