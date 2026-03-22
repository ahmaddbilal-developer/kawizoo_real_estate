import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    MapPin,
    Bed,
    Bath,
    Square,
    Heart,
    Share2,
    Calendar,
    Car,
    ArrowLeft,
    CheckCircle,
    Mail,
    Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { properties, formatPrice } from '../data/mockData';

const PropertyDetails = () => {
    const { id } = useParams();
    const { toggleFavorite, isFavorite } = useApp();

    const property = properties.find((p) => p.id === parseInt(id));

    if (!property) {
        return (
            <div className="pt-24 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Not Found</h2>
                    <Link to="/search" className="btn-gradient px-8 py-3 inline-block">
                        Browse Properties
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-14 min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom py-12">
                {/* Back Button */}
                <Link
                    to="/search"
                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Search
                </Link>

                {/* Main Image */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden mb-8"
                >
                    <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                    {/* Action Buttons */}
                    <div className="absolute top-6 right-6 flex gap-3">
                        <button
                            onClick={() => toggleFavorite(property.id)}
                            className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
                        >
                            <Heart
                                className={`w-6 h-6 transition-colors ${isFavorite(property.id)
                                    ? 'fill-red-500 text-red-500'
                                    : 'text-gray-700'
                                    }`}
                            />
                        </button>
                        <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110">
                            <Share2 className="w-6 h-6 text-gray-700" />
                        </button>
                    </div>

                    {/* Price & Status */}
                    <div className="absolute bottom-6 left-6">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-4 py-2 bg-gradient-blue-purple text-white font-bold rounded-lg">
                                {property.status}
                            </span>
                            {property.featured && (
                                <span className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-lg">
                                    Featured
                                </span>
                            )}
                        </div>
                        <div className="text-5xl font-bold text-white">
                            {formatPrice(property.price)}
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            {/* Title & Location */}
                            <h1 className="text-4xl font-bold text-gray-900 mb-3">
                                {property.title}
                            </h1>
                            <div className="flex items-center text-gray-600 mb-6">
                                <MapPin className="w-5 h-5 mr-2" />
                                <span className="text-lg">{property.location}</span>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                <div className="card p-4 text-center">
                                    <Bed className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-gray-900">{property.beds}</div>
                                    <div className="text-sm text-gray-600">Bedrooms</div>
                                </div>
                                <div className="card p-4 text-center">
                                    <Bath className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-gray-900">{property.baths}</div>
                                    <div className="text-sm text-gray-600">Bathrooms</div>
                                </div>
                                <div className="card p-4 text-center">
                                    <Square className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-gray-900">{property.sqft.toLocaleString()}</div>
                                    <div className="text-sm text-gray-600">Sq Ft</div>
                                </div>
                                <div className="card p-4 text-center">
                                    <Car className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-gray-900">{property.parking}</div>
                                    <div className="text-sm text-gray-600">Parking</div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="card p-6 mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    {property.description}
                                </p>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                    <div>
                                        <span className="text-sm text-gray-600">Property Type</span>
                                        <p className="font-semibold text-gray-900">{property.type}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Year Built</span>
                                        <p className="font-semibold text-gray-900">{property.yearBuilt}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Amenities */}
                            <div className="card p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {property.amenities.map((amenity, index) => (
                                        <div key={index} className="flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                            <span className="text-gray-700">{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="sticky top-24"
                        >
                            {/* Contact Form */}
                            <div className="card p-6 mb-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    Interested in this property?
                                </h3>
                                <form className="space-y-4">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Your Email"
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            placeholder="Your Phone"
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <textarea
                                            rows="4"
                                            placeholder="Message"
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none resize-none"
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="w-full btn-gradient py-3">
                                        Request Information
                                    </button>
                                </form>
                            </div>

                            {/* Agent Contact */}
                            <div className="card p-6 bg-gradient-to-br from-indigo-50 to-purple-50">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                    Contact Agent
                                </h3>
                                <div className="space-y-3">
                                    <a
                                        href="tel:+15551234567"
                                        className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:shadow-md transition-shadow"
                                    >
                                        <Phone className="w-5 h-5 text-indigo-600" />
                                        <span className="font-medium text-gray-900">+1 (555) 123-4567</span>
                                    </a>
                                    <a
                                        href="mailto:agent@kawizo.com"
                                        className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl hover:shadow-md transition-shadow"
                                    >
                                        <Mail className="w-5 h-5 text-indigo-600" />
                                        <span className="font-medium text-gray-900">agent@kawizo.com</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
