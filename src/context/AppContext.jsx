import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    // User state
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Favorites state
    const [favorites, setFavorites] = useState([]);

    // Search and filter state
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        location: '',
        type: 'all',
        minPrice: null,
        maxPrice: null,
        beds: null,
        status: 'all',
    });

    // Notifications state
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: 'New Property Match',
            message: 'Modern Luxury Villa in Beverly Hills matches your search criteria',
            property: 'Modern Luxury Villa',
            location: 'Beverly Hills, CA',
            price: '$2,450,000',
            read: false,
            date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            type: 'match'
        },
        {
            id: 2,
            title: 'Price Drop Alert',
            message: 'Downtown Penthouse price reduced by $200,000',
            property: 'Downtown Penthouse',
            location: 'Manhattan, NY',
            price: '$3,000,000',
            oldPrice: '$3,200,000',
            read: false,
            date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
            type: 'price_drop'
        },
        {
            id: 3,
            title: 'Saved Search Update',
            message: '3 new properties in Malibu, CA match your saved search',
            location: 'Malibu, CA',
            count: 3,
            read: false,
            date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
            type: 'saved_search'
        },
        {
            id: 4,
            title: 'Open House Reminder',
            message: 'Open house tomorrow for Beachfront Paradise',
            property: 'Beachfront Paradise',
            location: 'Malibu, CA',
            time: 'Tomorrow, 2:00 PM - 5:00 PM',
            read: true,
            date: new Date(Date.now() - 48 * 60 * 60 * 1000), // 2 days ago
            type: 'reminder'
        },
    ]);

    // Load favorites from localStorage
    useEffect(() => {
        const savedFavorites = localStorage.getItem('kawizo_favorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
    }, []);

    // Save favorites to localStorage
    useEffect(() => {
        localStorage.setItem('kawizo_favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Toggle favorite
    const toggleFavorite = (propertyId) => {
        setFavorites((prev) => {
            if (prev.includes(propertyId)) {
                return prev.filter((id) => id !== propertyId);
            } else {
                return [...prev, propertyId];
            }
        });
    };

    // Check if property is favorited
    const isFavorite = (propertyId) => {
        return favorites.includes(propertyId);
    };

    // Update filters
    const updateFilters = (newFilters) => {
        setFilters((prev) => ({ ...prev, ...newFilters }));
    };

    // Reset filters
    const resetFilters = () => {
        setFilters({
            location: '',
            type: 'all',
            minPrice: null,
            maxPrice: null,
            beds: null,
            status: 'all',
        });
        setSearchQuery('');
    };

    // Mark notification as read
    const markNotificationRead = (notificationId) => {
        setNotifications((prev) =>
            prev.map((notif) =>
                notif.id === notificationId ? { ...notif, read: true } : notif
            )
        );
    };

    // Get unread notification count
    const unreadCount = notifications.filter((n) => !n.read).length;

    // Sign in function
    const signIn = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('kawizo_user', JSON.stringify(userData));
    };

    // Sign out function
    const signOut = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('kawizo_user');
    };

    // Check for existing session
    useEffect(() => {
        const savedUser = localStorage.getItem('kawizo_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsAuthenticated(true);
        }
    }, []);

    const value = {
        // User
        user,
        isAuthenticated,
        signIn,
        signOut,

        // Favorites
        favorites,
        toggleFavorite,
        isFavorite,

        // Search & Filters
        searchQuery,
        setSearchQuery,
        filters,
        updateFilters,
        resetFilters,

        // Notifications
        notifications,
        markNotificationRead,
        unreadCount,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
