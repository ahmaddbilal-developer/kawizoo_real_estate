import Hero from '../components/home/Hero';
import FeaturedProperties from '../components/home/FeaturedProperties';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Neighborhoods from '../components/home/Neighborhoods';
import Testimonials from '../components/home/Testimonials';
import MeetAgents from '../components/home/MeetAgents';
import CTASection from '../components/home/CTASection';

const Home = () => {
    return (
        <div className="pt-16">
            <Hero />
            <FeaturedProperties />
            <WhyChooseUs />
            <Neighborhoods />
            <Testimonials />
            <MeetAgents />
            <CTASection />
        </div>
    );
};

export default Home;
