import { motion } from 'framer-motion';
import { Shield, TrendingUp, Users, Award, Clock, HeadphonesIcon } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: Shield,
            title: 'Trusted & Secure',
            description: 'All transactions are secure and verified. Your trust is our priority.',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: TrendingUp,
            title: 'Best Market Prices',
            description: 'Get competitive pricing and the best deals in the real estate market.',
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            icon: Users,
            title: 'Expert Agents',
            description: 'Work with experienced professionals who understand your needs.',
            gradient: 'from-indigo-500 to-purple-500',
        },
        {
            icon: Award,
            title: 'Award Winning',
            description: 'Recognized for excellence in real estate services and customer satisfaction.',
            gradient: 'from-teal-500 to-green-500',
        },
        {
            icon: Clock,
            title: 'Quick Process',
            description: 'Streamlined procedures to help you buy or sell property faster.',
            gradient: 'from-orange-500 to-red-500',
        },
        {
            icon: HeadphonesIcon,
            title: '24/7 Support',
            description: 'Round-the-clock customer support to assist you at every step.',
            gradient: 'from-pink-500 to-rose-500',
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
                    <h2 className="section-title gradient-text">Why Choose Kawizo?</h2>
                    <p className="section-subtitle">
                        We provide exceptional service and expertise to make your real estate journey seamless
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="card card-hover p-8 text-center h-full">
                                    {/* Icon */}
                                    <div className="mb-6 flex justify-center">
                                        <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                                            <Icon className="w-10 h-10 text-white" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
