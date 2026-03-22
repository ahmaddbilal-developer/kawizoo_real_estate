import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const About = () => {
    return (
        <motion.section
            className="min-h-screen bg-gradient-to-b from-indigo-100 via-white to-indigo-50 py-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="container-custom px-4 mx-auto">
                {/* Back to Home */}
                <Link
                    to="/"
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors mb-8"
                >
                    <ArrowLeft className="w-5 h-5 mr-1" />
                    Back to Home
                </Link>

                {/* Page Header */}
                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
                    About Kawizo
                </h1>
                <p className="text-xl text-gray-700 max-w-3xl mb-12 leading-relaxed">
                    Kawizo is a premium real‑estate platform that connects buyers, sellers, and agents
                    with cutting‑edge technology and a curated selection of dream properties. Our mission
                    is to make the journey to your perfect home seamless, transparent, and enjoyable.
                </p>

                {/* Core Values */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="p-6 bg-white rounded-xl shadow-soft-lg hover:shadow-2xl transition-shadow">
                        <h3 className="text-2xl font-semibold text-indigo-600 mb-3">Trust & Transparency</h3>
                        <p className="text-gray-600">
                            Every listing is verified, every transaction is secure, and our agents are vetted
                            professionals dedicated to your best interests.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-soft-lg hover:shadow-2xl transition-shadow">
                        <h3 className="text-2xl font-semibold text-indigo-600 mb-3">Innovation</h3>
                        <p className="text-gray-600">
                            From AI‑driven property recommendations to immersive 3D tours, we leverage the
                            latest tech to give you an edge in the market.
                        </p>
                    </div>
                </div>

                {/* Team Section */}
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Team</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Placeholder cards – replace with real data later */}
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-soft-lg hover:shadow-2xl transition-shadow"
                        >
                            <div className="w-24 h-24 bg-gradient-blue-purple rounded-full flex items-center justify-center mb-4">
                                <span className="text-white text-2xl font-bold">{i}</span>
                            </div>
                            <h4 className="font-medium text-gray-800">Team Member {i}</h4>
                            <p className="text-sm text-gray-600">Real‑Estate Specialist</p>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="mt-16 text-center">
                    <Link
                        to="/contact"
                        className="inline-block px-8 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Get in Touch
                    </Link>
                </div>
            </div>
        </motion.section>
    );
};

export default About;
