// Mock API for properties data
// Static properties data
const staticProperties = [
    {
        id: 1,
        title: 'Modern Luxury Villa',
        location: 'Beverly Hills, CA',
        price: 2450000,
        beds: 5,
        baths: 4,
        sqft: 4500,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        featured: true,
        type: 'Villa',
        status: 'For Sale',
        description: 'Stunning modern villa with panoramic views and luxury amenities.',
        yearBuilt: 2022,
        parking: 3,
        amenities: ['Pool', 'Gym', 'Garden', 'Smart Home'],
    },
    {
        id: 2,
        title: 'Downtown Penthouse',
        location: 'Manhattan, NY',
        price: 3200000,
        beds: 3,
        baths: 3,
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
        featured: true,
        type: 'Penthouse',
        status: 'For Sale',
        description: 'Luxurious penthouse in the heart of Manhattan with skyline views.',
        yearBuilt: 2021,
        parking: 2,
        amenities: ['Concierge', 'Rooftop', 'Gym', 'Security'],
    },
    {
        id: 3,
        title: 'Beachfront Paradise',
        location: 'Malibu, CA',
        price: 4800000,
        beds: 6,
        baths: 5,
        sqft: 5800,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
        featured: false,
        type: 'House',
        status: 'For Sale',
        description: 'Exclusive beachfront property with direct ocean access.',
        yearBuilt: 2023,
        parking: 4,
        amenities: ['Beach Access', 'Pool', 'Spa', 'Wine Cellar'],
    },
    {
        id: 4,
        title: 'Contemporary Townhouse',
        location: 'San Francisco, CA',
        price: 1850000,
        beds: 4,
        baths: 3,
        sqft: 3000,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        featured: false,
        type: 'Townhouse',
        status: 'For Sale',
        description: 'Modern townhouse in prime San Francisco location.',
        yearBuilt: 2020,
        parking: 2,
        amenities: ['Rooftop Deck', 'Smart Home', 'Storage'],
    },
    {
        id: 5,
        title: 'Mountain View Estate',
        location: 'Aspen, CO',
        price: 5500000,
        beds: 7,
        baths: 6,
        sqft: 6500,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        featured: true,
        type: 'Estate',
        status: 'For Sale',
        description: 'Magnificent mountain estate with breathtaking views.',
        yearBuilt: 2022,
        parking: 5,
        amenities: ['Ski Access', 'Hot Tub', 'Theater', 'Wine Room'],
    },
    {
        id: 6,
        title: 'Urban Loft Apartment',
        location: 'Chicago, IL',
        price: 950000,
        beds: 2,
        baths: 2,
        sqft: 1800,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        featured: false,
        type: 'Apartment',
        status: 'For Sale',
        description: 'Stylish loft in vibrant Chicago neighborhood.',
        yearBuilt: 2019,
        parking: 1,
        amenities: ['Gym', 'Doorman', 'Storage'],
    },
    {
        id: 7,
        title: 'Lakefront Cottage',
        location: 'Lake Tahoe, NV',
        price: 1200000,
        beds: 3,
        baths: 2,
        sqft: 2200,
        image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
        featured: false,
        type: 'Cottage',
        status: 'For Rent',
        description: 'Charming lakefront cottage with private dock.',
        yearBuilt: 2018,
        parking: 2,
        amenities: ['Lake Access', 'Fireplace', 'Deck'],
    },
    {
        id: 8,
        title: 'Desert Modern Home',
        location: 'Scottsdale, AZ',
        price: 2100000,
        beds: 4,
        baths: 3,
        sqft: 3500,
        image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
        featured: false,
        type: 'House',
        status: 'For Sale',
        description: 'Contemporary desert home with mountain views.',
        yearBuilt: 2021,
        parking: 3,
        amenities: ['Pool', 'Outdoor Kitchen', 'Solar Panels'],
    },
];

// Load dynamic properties from JSON files in ./properties directory
const dynamicPropertiesModules = import.meta.glob('./properties/*.json', { eager: true });
const dynamicProperties = Object.values(dynamicPropertiesModules).map(module => module.default || module);

// Combine static and dynamic properties
export const properties = [...staticProperties, ...dynamicProperties];

// Mock API for blog posts with full content
export const blogPosts = [
    {
        id: 1,
        title: '10 Tips for First-Time Home Buyers',
        excerpt: 'Navigate the home buying process with confidence using these essential tips from our expert agents.',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
        author: 'Sarah Johnson',
        authorImage: 'https://randomuser.me/api/portraits/women/44.jpg',
        date: '2025-11-20',
        readTime: '5 min read',
        category: 'Buying Guide',
        tags: ['First-Time Buyers', 'Home Purchase', 'Real Estate Tips'],
        content: `<p>Buying your first home is an exciting milestone, but it can also feel overwhelming. With so many steps involved and important decisions to make, having a clear roadmap can make all the difference. Here are 10 essential tips to help you navigate the home buying process with confidence.</p>

<h2>1. Get Your Finances in Order</h2>
<p>Before you start house hunting, take a close look at your financial situation. Check your credit score, review your savings, and calculate how much you can afford for a down payment and monthly mortgage payments. Most lenders recommend that your housing costs don't exceed 28% of your gross monthly income.</p>

<h2>2. Get Pre-Approved for a Mortgage</h2>
<p>A pre-approval letter from a lender shows sellers that you're a serious buyer and can afford their property. This gives you a competitive edge in hot markets and helps you understand exactly how much you can borrow.</p>

<h2>3. Choose the Right Real Estate Agent</h2>
<p>An experienced buyer's agent can be invaluable, especially for first-time buyers. They'll help you find properties, negotiate offers, and navigate the complex paperwork involved in a real estate transaction.</p>

<h2>4. Make a List of Must-Haves vs. Nice-to-Haves</h2>
<p>Be realistic about what you need versus what you want. This will help you stay focused during your search and make decisions more easily when you find a property that meets most of your criteria.</p>

<h2>5. Research Neighborhoods Thoroughly</h2>
<p>Visit potential neighborhoods at different times of day and on weekends. Check out local amenities, schools, commute times, and future development plans that might affect property values.</p>

<h2>6. Don't Skip the Home Inspection</h2>
<p>A professional home inspection can reveal hidden problems that might cost you thousands down the road. Never waive this contingency, even in a competitive market.</p>

<h2>7. Budget for Closing Costs</h2>
<p>Beyond your down payment, you'll need to budget for closing costs, which typically range from 2-5% of the purchase price. These include appraisal fees, title insurance, and attorney fees.</p>

<h2>8. Consider Future Resale Value</h2>
<p>Even if you plan to stay in your home for many years, it's wise to consider its resale potential. Look for properties in good school districts and desirable locations.</p>

<h2>9. Don't Rush the Process</h2>
<p>Take your time to find the right property. It's better to wait for the right home than to rush into a purchase you might regret.</p>

<h2>10. Plan for Ongoing Costs</h2>
<p>Remember that homeownership comes with ongoing costs beyond your mortgage payment, including property taxes, insurance, maintenance, and utilities. Budget accordingly to avoid financial stress.</p>

<p><strong>Final Thoughts:</strong> Buying your first home is a major decision, but with proper preparation and the right guidance, it can be a smooth and rewarding experience. Take these tips to heart, and you'll be well on your way to finding your dream home!</p>`,
    },
    {
        id: 2,
        title: 'Real Estate Market Trends 2025',
        excerpt: 'Stay ahead of the curve with our comprehensive analysis of the latest real estate market trends.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        author: 'Michael Chen',
        authorImage: 'https://randomuser.me/api/portraits/men/32.jpg',
        date: '2025-11-18',
        readTime: '8 min read',
        category: 'Market Analysis',
        tags: ['Market Trends', 'Real Estate', 'Investment'],
        content: `<p>The real estate market in 2025 is experiencing significant shifts driven by economic factors, technological advances, and changing buyer preferences. Understanding these trends is crucial for both buyers and sellers looking to make informed decisions.</p>

<h2>Rising Interest in Suburban and Rural Areas</h2>
<p>The remote work revolution continues to influence where people choose to live. Many buyers are moving away from expensive urban centers to suburban and rural areas where they can get more space for their money. This trend has led to increased property values in previously overlooked markets.</p>

<h2>Sustainable and Smart Homes</h2>
<p>Energy efficiency and smart home technology are no longer just nice-to-haves—they're becoming standard expectations. Homes with solar panels, smart thermostats, and energy-efficient appliances are commanding premium prices and selling faster than traditional properties.</p>

<h2>Inventory Challenges Continue</h2>
<p>The housing shortage that began in previous years persists in 2025. Limited inventory in desirable areas means buyers face stiff competition, often leading to bidding wars and above-asking-price offers.</p>

<h2>Mortgage Rate Fluctuations</h2>
<p>Interest rates have stabilized compared to the volatility of recent years, but they remain higher than the historic lows of the early 2020s. Buyers need to factor these rates into their affordability calculations and consider adjustable-rate mortgages as an alternative.</p>

<h2>The Rise of Build-to-Rent Communities</h2>
<p>Institutional investors are increasingly developing entire communities designed for rental rather than ownership. These professionally managed neighborhoods offer amenities and flexibility that appeal to many renters.</p>

<h2>Technology-Driven Transactions</h2>
<p>Virtual tours, digital closings, and AI-powered property valuations are becoming mainstream. The entire home buying and selling process is becoming more streamlined and accessible through technology.</p>

<h2>Multigenerational Living</h2>
<p>More families are choosing to live together across generations, driving demand for homes with separate living spaces, additional bedrooms, and flexible floor plans.</p>

<h2>What This Means for You</h2>
<p>Whether you're buying or selling, understanding these trends can help you make strategic decisions. Buyers should be prepared to act quickly in competitive markets, while sellers should focus on highlighting sustainable features and smart home technology.</p>

<p><strong>Looking Ahead:</strong> The real estate market will continue to evolve, but one thing remains constant—location, condition, and pricing will always be the fundamental factors driving property values.</p>`,
    },
    {
        id: 3,
        title: 'How to Stage Your Home for a Quick Sale',
        excerpt: 'Learn professional staging techniques that can help you sell your property faster and for more money.',
        image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
        author: 'Emily Rodriguez',
        authorImage: 'https://randomuser.me/api/portraits/women/68.jpg',
        date: '2025-11-15',
        readTime: '6 min read',
        category: 'Selling Tips',
        tags: ['Home Staging', 'Selling', 'Interior Design'],
        content: `<p>Home staging is one of the most effective ways to sell your property quickly and for top dollar. Professional staging can increase your home's value by 5-15% and reduce time on market significantly. Here's how to stage your home like a pro.</p>

<h2>Start with Deep Cleaning</h2>
<p>Before anything else, give your home a thorough deep clean. Clean windows, scrub grout, polish fixtures, and ensure every surface sparkles. A clean home signals to buyers that the property has been well-maintained.</p>

<h2>Declutter and Depersonalize</h2>
<p>Remove personal items like family photos, collections, and excess furniture. Buyers need to envision themselves in the space, which is difficult when it's filled with your personal belongings. Aim for a minimalist, hotel-like aesthetic.</p>

<h2>Neutralize Your Color Palette</h2>
<p>If your walls are painted in bold or unusual colors, consider repainting in neutral tones like soft grays, beiges, or whites. Neutral colors appeal to a broader range of buyers and make spaces feel larger and brighter.</p>

<h2>Maximize Natural Light</h2>
<p>Open curtains and blinds to let in natural light. Replace heavy drapes with sheer curtains. Add mirrors strategically to reflect light and make rooms feel more spacious. Ensure all light fixtures have working bulbs.</p>

<h2>Focus on Curb Appeal</h2>
<p>First impressions matter! Maintain your lawn, trim bushes, plant flowers, and ensure your entrance is welcoming. A fresh coat of paint on the front door, new house numbers, and a clean walkway can make a huge difference.</p>

<h2>Rearrange Furniture for Flow</h2>
<p>Create clear pathways through each room. Remove oversized furniture that makes spaces feel cramped. Arrange furniture to highlight the room's best features and create conversation areas.</p>

<h2>Stage Key Rooms First</h2>
<p>Focus your efforts on the rooms that matter most: living room, kitchen, master bedroom, and bathrooms. These are the spaces that sell homes.</p>

<h2>Add Fresh Touches</h2>
<p>Place fresh flowers in key areas, add new throw pillows, display fresh fruit in the kitchen, and ensure the home smells fresh (but not overly perfumed).</p>

<h2>Create Lifestyle Vignettes</h2>
<p>Set the dining table, place a book and reading glasses on a side table, or arrange towels spa-style in the bathroom. These touches help buyers imagine living in the space.</p>

<h2>Professional Photography is Essential</h2>
<p>Once your home is staged, hire a professional photographer. High-quality photos are crucial for online listings and can significantly increase showing requests.</p>

<p><strong>Remember:</strong> Staging is an investment that typically pays for itself many times over through a quicker sale and higher selling price. Consider hiring a professional stager for the best results.</p>`,
    },
];

// Mock API for agents
export const agents = [
    {
        id: 1,
        name: 'Amanda Foster',
        role: 'Senior Real Estate Agent',
        specialization: 'Luxury Properties',
        image: 'https://randomuser.me/api/portraits/women/65.jpg',
        email: 'amanda.foster@kawizo.com',
        phone: '+1 (555) 123-4567',
        properties: 127,
        rating: 4.9,
        bio: 'With over 15 years of experience in luxury real estate, Amanda specializes in high-end properties.',
    },
    {
        id: 2,
        name: 'James Mitchell',
        role: 'Real Estate Consultant',
        specialization: 'Commercial Real Estate',
        image: 'https://randomuser.me/api/portraits/men/75.jpg',
        email: 'james.mitchell@kawizo.com',
        phone: '+1 (555) 234-5678',
        properties: 98,
        rating: 4.8,
        bio: 'James brings expertise in commercial real estate with a focus on investment properties.',
    },
    {
        id: 3,
        name: 'Sophia Anderson',
        role: 'Property Specialist',
        specialization: 'Residential Homes',
        image: 'https://randomuser.me/api/portraits/women/90.jpg',
        email: 'sophia.anderson@kawizo.com',
        phone: '+1 (555) 345-6789',
        properties: 156,
        rating: 5.0,
        bio: 'Sophia is passionate about helping families find their perfect home.',
    },
    {
        id: 4,
        name: 'Daniel Brooks',
        role: 'Investment Advisor',
        specialization: 'Investment Properties',
        image: 'https://randomuser.me/api/portraits/men/54.jpg',
        email: 'daniel.brooks@kawizo.com',
        phone: '+1 (555) 456-7890',
        properties: 89,
        rating: 4.7,
        bio: 'Daniel helps investors build profitable real estate portfolios.',
    },
];

// Utility functions
export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(price);
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

export const filterProperties = (properties, filters) => {
    return properties.filter((property) => {
        if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
            return false;
        }
        if (filters.type && filters.type !== 'all' && property.type !== filters.type) {
            return false;
        }
        if (filters.minPrice && property.price < filters.minPrice) {
            return false;
        }
        if (filters.maxPrice && property.price > filters.maxPrice) {
            return false;
        }
        if (filters.beds && property.beds < filters.beds) {
            return false;
        }
        if (filters.status && filters.status !== 'all' && property.status !== filters.status) {
            return false;
        }
        return true;
    });
};

export const searchProperties = (properties, query) => {
    if (!query) return properties;

    const lowercaseQuery = query.toLowerCase();
    return properties.filter((property) => {
        return (
            property.title.toLowerCase().includes(lowercaseQuery) ||
            property.location.toLowerCase().includes(lowercaseQuery) ||
            property.description.toLowerCase().includes(lowercaseQuery) ||
            property.type.toLowerCase().includes(lowercaseQuery)
        );
    });
};
