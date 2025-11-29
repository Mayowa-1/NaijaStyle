import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-secondary text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-4">
                            Naija<span className="text-primary">Style</span>
                        </h3>
                        <p className="text-gray-300 text-sm mb-4">
                            Your one-stop destination for authentic Nigerian fashion. We offer quality traditional and contemporary African attire.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-primary transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery" className="text-gray-300 hover:text-primary transition-colors">
                                    Shop
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery" className="text-gray-300 hover:text-primary transition-colors">
                                    New Arrivals
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                                    About Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Shop Categories */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Shop Categories</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/gallery?category=Women" className="text-gray-300 hover:text-primary transition-colors">
                                    Ankara Styles
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery?category=Unisex" className="text-gray-300 hover:text-primary transition-colors">
                                    Aso Oke
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery?category=Women" className="text-gray-300 hover:text-primary transition-colors">
                                    Iro and Buba
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery?category=Men" className="text-gray-300 hover:text-primary transition-colors">
                                    Senator Suits
                                </Link>
                            </li>
                            <li>
                                <Link to="/gallery?category=Accessories" className="text-gray-300 hover:text-primary transition-colors">
                                    Accessories
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Contact Info</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start space-x-2">
                                <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-300">+234 (0) 123 456 7890</span>
                            </li>
                            <li className="flex items-start space-x-2">
                                <Mail size={16} className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-300">info@naijastyle.com</span>
                            </li>
                            <li className="flex items-start space-x-2">
                                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-300">123 Fashion Street, Lagos, Nigeria</span>
                            </li>
                        </ul>
                        <div className="mt-4">
                            <p className="text-xs text-gray-400 mb-2">We Accept:</p>
                            <div className="flex items-center space-x-2">
                                <div className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-800">VISA</div>
                                <div className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-800">CARD</div>
                                <div className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-800">STRIPE</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-gray-700">
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                        <p>&copy; {currentYear} NaijaStyle. All rights reserved.</p>
                        <div className="flex space-x-4 mt-4 md:mt-0">
                            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
