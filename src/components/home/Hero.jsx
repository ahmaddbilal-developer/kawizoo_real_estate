import { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const Hero = () => {
    const navigate = useNavigate();
    const { updateFilters } = useApp();

    const [searchForm, setSearchForm] = useState({
        location: '',
        type: 'all',
        priceRange: 'all',
    });

    const handleSearch = (e) => {
        e.preventDefault();

        // Parse price range
        let minPrice = null;
        let maxPrice = null;

        if (searchForm.priceRange !== 'all') {
            const ranges = {
                '0-200k': { min: 0, max: 200000 },
                '200k-500k': { min: 200000, max: 500000 },
                '500k-1m': { min: 500000, max: 1000000 },
                '1m+': { min: 1000000, max: null },
            };

            const range = ranges[searchForm.priceRange];
            if (range) {
                minPrice = range.min;
                maxPrice = range.max;
            }
        }

        // Update filters in context
        updateFilters({
            location: searchForm.location,
            type: searchForm.type,
            minPrice,
            maxPrice,
        });

        // Navigate to search results
        navigate('/search');
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container-custom relative z-10 py-20">
                <div className="text-center max-w-5xl mx-auto">
                    {/* Hero Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Find Your Dream Home
                            <br />
                            <span className="text-yellow-300">With Kawizo</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
                            Discover premium properties in the most desirable locations. Your perfect home is just a search away.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto"
                    >
                        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {/* Location */}
                            <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl">
                                <MapPin className="w-5 h-5 text-indigo-600" />
                                <input
                                    type="text"
                                    placeholder="Location"
                                    value={searchForm.location}
                                    onChange={(e) => setSearchForm({ ...searchForm, location: e.target.value })}
                                    className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
                                />
                            </div>

                            {/* Property Type */}
                            <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl">
                                <Home className="w-5 h-5 text-indigo-600" />
                                <select
                                    value={searchForm.type}
                                    onChange={(e) => setSearchForm({ ...searchForm, type: e.target.value })}
                                    className="flex-1 bg-transparent outline-none text-gray-700"
                                >
                                    <option value="all">All Types</option>
                                    <option value="House">House</option>
                                    <option value="Apartment">Apartment</option>
                                    <option value="Condo">Condo</option>
                                    <option value="Villa">Villa</option>
                                    <option value="Penthouse">Penthouse</option>
                                    <option value="Townhouse">Townhouse</option>
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl">
                                <DollarSign className="w-5 h-5 text-indigo-600" />
                                <select
                                    value={searchForm.priceRange}
                                    onChange={(e) => setSearchForm({ ...searchForm, priceRange: e.target.value })}
                                    className="flex-1 bg-transparent outline-none text-gray-700"
                                >
                                    <option value="all">All Prices</option>
                                    <option value="0-200k">$0 - $200k</option>
                                    <option value="200k-500k">$200k - $500k</option>
                                    <option value="500k-1m">$500k - $1M</option>
                                    <option value="1m+">$1M+</option>
                                </select>
                            </div>

                            {/* Search Button */}
                            <button
                                type="submit"
                                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                            >
                                <Search className="w-5 h-5" />
                                Search
                            </button>
                        </form>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
                    >
                        {[
                            { number: '10K+', label: 'Properties Listed' },
                            { number: '5K+', label: 'Happy Customers' },
                            { number: '500+', label: 'Expert Agents' },
                            { number: '50+', label: 'Cities Covered' },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-white/80 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-white rounded-full"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
