import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Calendar, TrendingUp } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            id: 1,
            name: 'Sunset Residences',
            location: 'Los Angeles, CA',
            type: 'Luxury Apartments',
            units: 45,
            priceRange: '$800K - $2.5M',
            completion: 'Q4 2025',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
            status: 'Under Construction',
            features: ['Pool', 'Gym', 'Parking', 'Security'],
        },
        {
            id: 2,
            name: 'Harbor View Towers',
            location: 'Miami, FL',
            type: 'Condominiums',
            units: 120,
            priceRange: '$500K - $1.8M',
            completion: 'Q2 2026',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
            status: 'Pre-Launch',
            features: ['Ocean View', 'Rooftop', 'Concierge', 'Spa'],
        },
        {
            id: 3,
            name: 'Green Valley Estates',
            location: 'Austin, TX',
            type: 'Residential Villas',
            units: 30,
            priceRange: '$1.2M - $3.5M',
            completion: 'Q1 2026',
            image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
            status: 'Under Construction',
            features: ['Garden', 'Smart Home', 'Solar', 'Private'],
        },
        {
            id: 4,
            name: 'Metropolitan Plaza',
            location: 'New York, NY',
            type: 'Mixed-Use Development',
            units: 200,
            priceRange: '$600K - $4M',
            completion: 'Q3 2026',
            image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80',
            status: 'Planning',
            features: ['Retail', 'Office', 'Residential', 'Transit'],
        },
        {
            id: 5,
            name: 'Lakeside Commons',
            location: 'Seattle, WA',
            type: 'Townhouses',
            units: 60,
            priceRange: '$700K - $1.5M',
            completion: 'Q4 2025',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
            status: 'Under Construction',
            features: ['Lake View', 'Park', 'Community', 'Eco-Friendly'],
        },
        {
            id: 6,
            name: 'Desert Oasis',
            location: 'Phoenix, AZ',
            type: 'Luxury Homes',
            units: 25,
            priceRange: '$1.5M - $4M',
            completion: 'Q2 2026',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            status: 'Pre-Launch',
            features: ['Golf Course', 'Pool', 'Desert View', 'Premium'],
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Under Construction':
                return 'bg-blue-500';
            case 'Pre-Launch':
                return 'bg-purple-500';
            case 'Planning':
                return 'bg-orange-500';
            default:
                return 'bg-gray-500';
        }
    };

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
                        Our Projects
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Explore our portfolio of premium real estate developments across the nation
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="card card-hover group cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                                {/* Status Badge */}
                                <div className={`absolute top-4 right-4 px-3 py-1 ${getStatusColor(project.status)} text-white text-sm font-semibold rounded-lg shadow-lg`}>
                                    {project.status}
                                </div>

                                {/* Project Name */}
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-2xl font-bold text-white mb-1">
                                        {project.name}
                                    </h3>
                                    <div className="flex items-center text-white/90 text-sm">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {project.location}
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm text-gray-600">{project.type}</span>
                                    <span className="text-sm font-semibold text-indigo-600">{project.units} Units</span>
                                </div>

                                <div className="space-y-3 mb-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Price Range</span>
                                        <span className="text-sm font-bold text-gray-900">{project.priceRange}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            Completion
                                        </span>
                                        <span className="text-sm font-semibold text-gray-900">{project.completion}</span>
                                    </div>
                                </div>

                                {/* Features */}
                                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                                    {project.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-lg"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
