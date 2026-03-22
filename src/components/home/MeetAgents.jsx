import { motion } from 'framer-motion';
import { Mail, Phone, Award } from 'lucide-react';

const MeetAgents = () => {
    const agents = [
        {
            name: 'Amanda Foster',
            role: 'Senior Real Estate Agent',
            specialization: 'Luxury Properties',
            image: 'https://randomuser.me/api/portraits/women/65.jpg',
            email: 'amanda.foster@kawizo.com',
            phone: '+1 (555) 123-4567',
            properties: 127,
        },
        {
            name: 'James Mitchell',
            role: 'Real Estate Consultant',
            specialization: 'Commercial Real Estate',
            image: 'https://randomuser.me/api/portraits/men/75.jpg',
            email: 'james.mitchell@kawizo.com',
            phone: '+1 (555) 234-5678',
            properties: 98,
        },
        {
            name: 'Sophia Anderson',
            role: 'Property Specialist',
            specialization: 'Residential Homes',
            image: 'https://randomuser.me/api/portraits/women/90.jpg',
            email: 'sophia.anderson@kawizo.com',
            phone: '+1 (555) 345-6789',
            properties: 156,
        },
        {
            name: 'Daniel Brooks',
            role: 'Investment Advisor',
            specialization: 'Investment Properties',
            image: 'https://randomuser.me/api/portraits/men/54.jpg',
            email: 'daniel.brooks@kawizo.com',
            phone: '+1 (555) 456-7890',
            properties: 89,
        },
    ];

    return (
        <section className="section bg-white">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title gradient-text">Meet Our Expert Agents</h2>
                    <p className="section-subtitle">
                        Work with experienced professionals dedicated to finding your perfect property
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {agents.map((agent, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="card card-hover group overflow-hidden"
                        >
                            {/* Image */}
                            <div className="relative h-72 overflow-hidden">
                                <img
                                    src={agent.image}
                                    alt={agent.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Contact Buttons - Show on Hover */}
                                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <a
                                        href={`mailto:${agent.email}`}
                                        className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                                    >
                                        <Mail className="w-4 h-4 text-indigo-600" />
                                    </a>
                                    <a
                                        href={`tel:${agent.phone}`}
                                        className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                                    >
                                        <Phone className="w-4 h-4 text-indigo-600" />
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                                    {agent.name}
                                </h3>
                                <p className="text-sm text-indigo-600 font-medium mb-2">{agent.role}</p>
                                <p className="text-sm text-gray-600 mb-4">{agent.specialization}</p>

                                {/* Stats */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <Award className="w-4 h-4 text-yellow-500" />
                                        <span className="text-sm font-medium">{agent.properties} Properties</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Agents Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <button className="btn-secondary px-10 py-4 text-lg">
                        View All Agents
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default MeetAgents;
