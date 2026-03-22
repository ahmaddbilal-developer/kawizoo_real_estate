import { motion } from 'framer-motion';
import { MapPin, TrendingUp, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Neighborhoods = () => {
    const neighborhoods = [
        {
            id: 1,
            name: 'Beverly Hills',
            location: 'Los Angeles, CA',
            image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
            properties: 127,
            avgPrice: '$2,450,000',
            trend: '+12%',
            description: 'Luxury living with world-class amenities and stunning views',
        },
        {
            id: 2,
            name: 'Manhattan',
            location: 'New York, NY',
            image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
            properties: 243,
            avgPrice: '$3,200,000',
            trend: '+8%',
            description: 'Iconic skyline views and vibrant urban lifestyle',
        },
        {
            id: 3,
            name: 'Malibu',
            location: 'California',
            image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
            properties: 89,
            avgPrice: '$4,800,000',
            trend: '+15%',
            description: 'Beachfront paradise with exclusive coastal properties',
        },
        {
            id: 4,
            name: 'San Francisco',
            location: 'California',
            image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
            properties: 156,
            avgPrice: '$1,850,000',
            trend: '+6%',
            description: 'Tech hub with Victorian charm and bay views',
        },
        {
            id: 5,
            name: 'Aspen',
            location: 'Colorado',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
            properties: 67,
            avgPrice: '$5,500,000',
            trend: '+18%',
            description: 'Mountain retreat with world-class skiing and luxury estates',
        },
        {
            id: 6,
            name: 'Chicago',
            location: 'Illinois',
            image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
            properties: 198,
            avgPrice: '$950,000',
            trend: '+5%',
            description: 'Architectural beauty with lakefront living',
        },
        {
            id: 7,
            name: 'Lake Tahoe',
            location: 'Nevada',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
            properties: 54,
            avgPrice: '$1,200,000',
            trend: '+10%',
            description: 'Year-round outdoor recreation and stunning lake views',
        },
        {
            id: 8,
            name: 'Scottsdale',
            location: 'Arizona',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            properties: 112,
            avgPrice: '$2,100,000',
            trend: '+14%',
            description: 'Desert luxury with golf courses and mountain vistas',
        },
    ];

    return (
        <div className="pt-14 min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
                        Explore Neighborhoods
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover the perfect community for your lifestyle. From bustling urban centers to serene coastal retreats.
                    </p>
                </motion.div>

                {/* Neighborhoods Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {neighborhoods.map((neighborhood, index) => (
                        <motion.div
                            key={neighborhood.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link
                                to={`/search?location=${encodeURIComponent(neighborhood.location)}`}
                                className="card card-hover group block"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={neighborhood.image}
                                        alt={neighborhood.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                                    {/* Trend Badge */}
                                    <div className="absolute top-4 right-4 px-3 py-1 bg-green-500 text-white text-sm font-bold rounded-lg flex items-center gap-1">
                                        <TrendingUp className="w-4 h-4" />
                                        {neighborhood.trend}
                                    </div>

                                    {/* Location Info */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-2xl font-bold text-white mb-1">
                                            {neighborhood.name}
                                        </h3>
                                        <div className="flex items-center text-white/90 mb-2">
                                            <MapPin className="w-4 h-4 mr-1" />
                                            <span className="text-sm">{neighborhood.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <p className="text-gray-600 mb-4">
                                        {neighborhood.description}
                                    </p>

                                    {/* Stats */}
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="text-center p-3 bg-indigo-50 rounded-xl">
                                            <div className="flex items-center justify-center gap-1 text-indigo-600 mb-1">
                                                <Home className="w-4 h-4" />
                                            </div>
                                            <div className="text-2xl font-bold text-gray-900">
                                                {neighborhood.properties}
                                            </div>
                                            <div className="text-xs text-gray-600">Properties</div>
                                        </div>
                                        <div className="text-center p-3 bg-purple-50 rounded-xl">
                                            <div className="text-2xl font-bold text-gray-900">
                                                {neighborhood.avgPrice}
                                            </div>
                                            <div className="text-xs text-gray-600">Avg Price</div>
                                        </div>
                                    </div>

                                    {/* View Properties Button */}
                                    <div className="flex items-center justify-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
                                        View Properties
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 text-center card p-12 bg-gradient-to-br from-indigo-50 to-purple-50"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Can't Find Your Perfect Neighborhood?
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Our expert agents can help you discover hidden gems and find the perfect community that matches your lifestyle and budget.
                    </p>
                    <Link
                        to="/search"
                        className="btn-gradient px-8 py-4 text-lg inline-block"
                    >
                        Browse All Properties
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default Neighborhoods;
