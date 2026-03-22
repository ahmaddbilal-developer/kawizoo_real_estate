import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { properties, formatPrice } from '../../data/mockData';

const FeaturedProperties = () => {
    const { toggleFavorite, isFavorite } = useApp();

    // Filter only featured properties
    const featuredProperties = properties.filter(p => p.featured).slice(0, 6);

    return (
        <section className="section bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title gradient-text">Featured Properties</h2>
                    <p className="section-subtitle">
                        Explore our handpicked selection of premium properties in the most sought-after locations
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProperties.map((property, index) => (
                        <motion.div
                            key={property.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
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
                                    {/* Featured Badge */}
                                    {property.featured && (
                                        <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold rounded-lg shadow-lg">
                                            Featured
                                        </div>
                                    )}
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

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link to="/search" className="btn-gradient px-10 py-4 text-lg inline-block">
                        View All Properties
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturedProperties;
