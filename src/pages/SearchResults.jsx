import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Heart, SlidersHorizontal, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { propertyService } from '../services/api';
import { formatPrice, filterProperties } from '../data/mockData';

const SearchResults = () => {
    const { filters, updateFilters, resetFilters, toggleFavorite, isFavorite } = useApp();
    const [showFilters, setShowFilters] = useState(false);
    const [properties, setProperties] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const data = await propertyService.getAll();
                setProperties(data);
                setFilteredResults(data);
            } catch (error) {
                console.error('Failed to fetch properties:', error);
                // Fallback to empty or handle error
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    useEffect(() => {
        if (properties.length > 0) {
            const results = filterProperties(properties, filters);
            setFilteredResults(results);
        }
    }, [filters, properties]);

    return (
        <div className="pt-14 min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
                        Search Results
                    </h1>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <p className="text-lg text-gray-600">
                            Found <span className="font-bold text-indigo-600">{filteredResults.length}</span> properties
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-xl hover:border-indigo-500 transition-colors"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                Filters
                            </button>
                            <button
                                onClick={resetFilters}
                                className="px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-semibold"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Filters Panel */}
                {showFilters && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="card p-6 mb-8"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">Filters</h3>
                            <button onClick={() => setShowFilters(false)}>
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Location Filter */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter location"
                                    value={filters.location}
                                    onChange={(e) => updateFilters({ location: e.target.value })}
                                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            {/* Property Type Filter */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Property Type
                                </label>
                                <select
                                    value={filters.type}
                                    onChange={(e) => updateFilters({ type: e.target.value })}
                                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                >
                                    <option value="all">All Types</option>
                                    <option value="House">House</option>
                                    <option value="Apartment">Apartment</option>
                                    <option value="Villa">Villa</option>
                                    <option value="Penthouse">Penthouse</option>
                                    <option value="Townhouse">Townhouse</option>
                                </select>
                            </div>

                            {/* Bedrooms Filter */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Min Bedrooms
                                </label>
                                <select
                                    value={filters.beds || ''}
                                    onChange={(e) => updateFilters({ beds: e.target.value ? parseInt(e.target.value) : null })}
                                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                >
                                    <option value="">Any</option>
                                    <option value="1">1+</option>
                                    <option value="2">2+</option>
                                    <option value="3">3+</option>
                                    <option value="4">4+</option>
                                    <option value="5">5+</option>
                                </select>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Results Grid */}
                {filteredResults.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredResults.map((property, index) => (
                            <motion.div
                                key={property.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="card card-hover group"
                            >
                                <Link to={`/property/${property.id}`}>
                                    {/* Image */}
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={property.image}
                                            alt={property.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />

                                        {/* Status Badge */}
                                        <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-blue-purple text-white text-sm font-bold rounded-lg shadow-lg">
                                            {property.status}
                                        </div>

                                        {/* Favorite Button */}
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleFavorite(property.id);
                                            }}
                                            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
                                        >
                                            <Heart
                                                className={`w-5 h-5 transition-colors ${isFavorite(property.id)
                                                    ? 'fill-red-500 text-red-500'
                                                    : 'text-gray-700 hover:text-red-500'
                                                    }`}
                                            />
                                        </button>

                                        {/* Price Tag */}
                                        <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg">
                                            <span className="text-2xl font-bold text-indigo-600">
                                                {formatPrice(property.price)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                                            {property.title}
                                        </h3>
                                        <div className="flex items-center text-gray-600 mb-4">
                                            <MapPin className="w-4 h-4 mr-1" />
                                            <span className="text-sm">{property.location}</span>
                                        </div>

                                        {/* Property Details */}
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                            <div className="flex items-center space-x-1 text-gray-700">
                                                <Bed className="w-4 h-4" />
                                                <span className="text-sm font-medium">{property.beds}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-gray-700">
                                                <Bath className="w-4 h-4" />
                                                <span className="text-sm font-medium">{property.baths}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-gray-700">
                                                <Square className="w-4 h-4" />
                                                <span className="text-sm font-medium">{property.sqft.toLocaleString()} sqft</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-4">🏠</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No properties found</h3>
                        <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
                        <button
                            onClick={resetFilters}
                            className="btn-gradient px-8 py-3"
                        >
                            Reset Filters
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default SearchResults;
