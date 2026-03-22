import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Homeowner',
            image: 'https://randomuser.me/api/portraits/women/44.jpg',
            rating: 5,
            text: 'Kawizo made finding my dream home effortless. The team was professional, responsive, and truly understood what I was looking for. Highly recommended!',
        },
        {
            name: 'Michael Chen',
            role: 'Property Investor',
            image: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            text: 'As an investor, I need reliable data and quick service. Kawizo delivered on both fronts. Their market insights helped me make informed decisions.',
        },
        {
            name: 'Emily Rodriguez',
            role: 'First-time Buyer',
            image: 'https://randomuser.me/api/portraits/women/68.jpg',
            rating: 5,
            text: 'Being a first-time buyer was overwhelming, but Kawizo guided me through every step. Their patience and expertise made all the difference.',
        },
        {
            name: 'David Thompson',
            role: 'Seller',
            image: 'https://randomuser.me/api/portraits/men/46.jpg',
            rating: 5,
            text: 'I sold my property in record time thanks to Kawizo\'s marketing strategy and network. The entire process was smooth and stress-free.',
        },
        {
            name: 'Jessica Williams',
            role: 'Homeowner',
            image: 'https://randomuser.me/api/portraits/women/55.jpg',
            rating: 5,
            text: 'The attention to detail and personalized service from Kawizo exceeded my expectations. They truly care about their clients.',
        },
        {
            name: 'Robert Martinez',
            role: 'Investor',
            image: 'https://randomuser.me/api/portraits/men/22.jpg',
            rating: 5,
            text: 'Kawizo\'s platform is intuitive and their team is knowledgeable. They helped me build a diverse real estate portfolio efficiently.',
        },
    ];

    return (
        <section className="section bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title gradient-text">What Our Clients Say</h2>
                    <p className="section-subtitle">
                        Don't just take our word for it - hear from our satisfied clients
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="card card-hover p-8 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 opacity-10">
                                <Quote className="w-16 h-16 text-indigo-600" />
                            </div>

                            {/* Rating */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                                "{testimonial.text}"
                            </p>

                            {/* Client Info */}
                            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover ring-4 ring-indigo-100"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
