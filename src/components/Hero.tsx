import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    const categories = [
        {
            name: 'ANKARA STYLES',
            image: 'https://i.pinimg.com/1200x/d6/e8/02/d6e802226b1742eb42b5e816f3d173e2.jpg',
            link: '/gallery?category=Women'
        },
        {
            name: 'ASO OKE',
            image: 'https://i.pinimg.com/736x/59/b8/e9/59b8e9dd71f6f44478d487f40f5442e7.jpg',
            link: '/gallery?category=Unisex'
        },
        {
            name: 'IRO AND BUBA',
            image: 'https://i.pinimg.com/736x/ef/69/87/ef6987843eb6afec90c4e2e3ad29285c.jpg',
            link: '/gallery?category=Women'
        },
        {
            name: 'SENATOR',
            image: 'https://i.pinimg.com/1200x/66/c8/07/66c807c66cb025ecaa40ae86b132d6b7.jpg',
            link: '/gallery?category=Women'
        }
    ];

    return (
        <div className="h-screen w-full bg-white pt-20 px-2 pb-2">
            <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                {categories.map((category) => (
                    <Link
                        key={category.name}
                        to={category.link}
                        className="relative group h-full w-full overflow-hidden"
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                        <div className="absolute bottom-8 right-8 bg-white px-4 py-2 shadow-sm">
                            <span className="text-sm font-bold tracking-widest text-black uppercase">
                                {category.name}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Hero;
