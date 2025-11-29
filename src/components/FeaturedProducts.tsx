import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const FeaturedProducts: React.FC = () => {
    // Display 12 products as featured
    const featuredProducts = products.slice(0, 12);

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">
                            Featured Collection
                        </h2>
                        <p className="text-gray-600 max-w-xl">
                            Handpicked pieces that define elegance and tradition.
                        </p>
                    </div>
                    <Link
                        to="/gallery"
                        className="hidden md:flex items-center text-primary hover:text-yellow-600 font-medium transition-colors"
                    >
                        View All <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6 xl:gap-x-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link
                        to="/gallery"
                        className="inline-flex items-center text-primary hover:text-yellow-600 font-medium transition-colors"
                    >
                        View All <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
