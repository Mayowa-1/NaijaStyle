import React, { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { products } from '../data/products';
import type { Category } from '../types';

const Gallery: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<Category>('All');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'All') return products;
        return products.filter((product) => product.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div className="pt-20 min-h-screen bg-neutral">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Mobile Filter Button */}
                    <div className="md:hidden flex justify-between items-center mb-4">
                        <h1 className="text-3xl font-serif font-bold text-secondary">Collection</h1>
                        <button
                            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                            className="flex items-center space-x-2 text-secondary hover:text-primary"
                        >
                            <Filter size={20} />
                            <span>Filter</span>
                        </button>
                    </div>

                    {/* Sidebar - Desktop */}
                    <div className="hidden md:block w-64 flex-shrink-0">
                        <FilterSidebar
                            selectedCategory={selectedCategory}
                            onSelectCategory={setSelectedCategory}
                        />
                    </div>

                    {/* Sidebar - Mobile */}
                    {isMobileFilterOpen && (
                        <div className="md:hidden mb-6">
                            <FilterSidebar
                                selectedCategory={selectedCategory}
                                onSelectCategory={(category) => {
                                    setSelectedCategory(category);
                                    setIsMobileFilterOpen(false);
                                }}
                            />
                        </div>
                    )}

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="mb-6 hidden md:block">
                            <h1 className="text-4xl font-serif font-bold text-secondary">
                                {selectedCategory === 'All' ? 'All Products' : `${selectedCategory}'s Collection`}
                            </h1>
                            <p className="text-gray-500 mt-2">
                                Showing {filteredProducts.length} result{filteredProducts.length !== 1 && 's'}
                            </p>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-gray-500 text-lg">No products found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Gallery;
