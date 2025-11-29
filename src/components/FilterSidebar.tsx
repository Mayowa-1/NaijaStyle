import React from 'react';
import type { Category } from '../types';

interface FilterSidebarProps {
    selectedCategory: Category;
    onSelectCategory: (category: Category) => void;
}

const categories: Category[] = ['All', 'Men', 'Women', 'Accessories'];

const FilterSidebar: React.FC<FilterSidebarProps> = ({ selectedCategory, onSelectCategory }) => {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-serif font-bold text-secondary mb-4">Categories</h3>
                <div className="space-y-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => onSelectCategory(category)}
                            className={`block w-full text-left px-2 py-1.5 rounded-md transition-colors ${selectedCategory === category
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-secondary'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;
