import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Contact = () => {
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

                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
                    Contact Us
                </h1>
                <p className="text-xl text-gray-700 max-w-3xl mb-12 leading-relaxed">
                    Have a question or want to start a conversation? Fill out the form below and our team will get back to you shortly.
                </p>

                <form className="grid grid-cols-1 gap-6 max-w-2xl">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <textarea
                        rows={5}
                        placeholder="Your Message"
                        className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                        type="submit"
                        className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </motion.section>
    );
};

export default Contact;
