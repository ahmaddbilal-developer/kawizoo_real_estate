import { motion } from 'framer-motion';
import { MapPin, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Neighborhoods = () => {
    const neighborhoods = [
        {
            name: 'Beverly Hills',
            city: 'Los Angeles, CA',
            properties: 245,
            avgPrice: '$2.5M',
            image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&q=80',
            trend: '+12%',
        },
        {
            name: 'Manhattan',
            city: 'New York, NY',
            properties: 389,
            avgPrice: '$3.2M',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
            trend: '+8%',
        },
        {
            name: 'Malibu Beach',
            city: 'Malibu, CA',
            properties: 156,
            avgPrice: '$4.8M',
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
            trend: '+15%',
        },
        {
            name: 'Downtown Miami',
            city: 'Miami, FL',
            properties: 298,
            avgPrice: '$1.8M',
            image: 'https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?w=800&q=80',
            trend: '+10%',
        },
    ];

    return (
        <section className="section bg-gradient-to-b from-white to-gray-50">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title gradient-text">Explore Neighborhoods</h2>
                    <p className="section-subtitle">
                        Discover vibrant communities and find the perfect neighborhood for your lifestyle
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {neighborhoods.map((neighborhood, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="card card-hover group cursor-pointer overflow-hidden"
                        >
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={neighborhood.image}
                                    alt={neighborhood.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                                {/* Trend Badge */}
                                <div className="absolute top-4 right-4 px-3 py-1 bg-green-500 text-white text-sm font-bold rounded-lg shadow-lg flex items-center gap-1">
                                    <TrendingUp className="w-4 h-4" />
                                    {neighborhood.trend}
                                </div>

                                {/* Location Info */}
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {neighborhood.name}
                                    </h3>
                                    <div className="flex items-center text-white/90 text-sm">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {neighborhood.city}
                                    </div>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="p-5 bg-gradient-to-br from-gray-50 to-white">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <div className="text-sm text-gray-600 mb-1">Properties</div>
                                        <div className="text-lg font-bold text-gray-900">{neighborhood.properties}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm text-gray-600 mb-1">Avg Price</div>
                                        <div className="text-lg font-bold text-indigo-600">{neighborhood.avgPrice}</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Explore More Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link to="/neighborhoods" className="btn-secondary px-10 py-4 text-lg inline-block">
                        Explore All Neighborhoods
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Neighborhoods;
