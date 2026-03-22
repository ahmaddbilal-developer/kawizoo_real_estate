import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Building2, Bell, Menu, X, User, LogOut, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
    // State
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    // Refs for click‑outside handling
    const dropdownRef = useRef(null);
    const bellRef = useRef(null);

    const location = useLocation();
    const { isAuthenticated, user, signOut, notifications, unreadCount, markNotificationRead } = useApp();

    // Scroll effect – add shadow when scrolled
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Click‑outside handling for the notification dropdown
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                showNotifications &&
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target) &&
                bellRef.current &&
                !bellRef.current.contains(e.target)
            ) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showNotifications]);

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Blog', path: '/blog', icon: BookOpen },
        { name: 'Projects', path: '/projects', icon: Building2 },
    ];

    const isActive = (path) => location.pathname === path;

    const handleSignOut = () => {
        signOut();
        setShowUserMenu(false);
    };

    const getTimeAgo = (date) => {
        const now = new Date();
        const notifDate = new Date(date);
        const diffMs = now - notifDate;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffHours / 24);
        if (diffHours < 1) return 'Just now';
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        return notifDate.toLocaleDateString();
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-soft py-3' : 'bg-white/95 backdrop-blur-sm py-4'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 bg-gradient-blue-purple rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                            <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold gradient-text">Kawizo</span>
                    </Link>

                    {/* Desktop navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center space-x-2 font-medium transition-all duration-300 ${isActive(link.path) ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right side actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* Notification bell */}
                        <div className="relative">
                            <button
                                ref={bellRef}
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="p-2 text-gray-700 hover:text-indigo-600 transition-colors duration-300"
                            >
                                <Bell className="w-5 h-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {showNotifications && (
                                <div
                                    ref={dropdownRef}
                                    className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-soft-lg border border-gray-100 py-2 animate-slide-up"
                                >
                                    <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                                        <h3 className="font-bold text-gray-900">Notifications</h3>
                                        {unreadCount > 0 && (
                                            <span className="text-xs text-indigo-600 font-semibold">{unreadCount} new</span>
                                        )}
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.length > 0 ? (
                                            notifications.map((notif) => (
                                                <div
                                                    key={notif.id}
                                                    onClick={() => markNotificationRead(notif.id)}
                                                    className={`px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 ${!notif.read ? 'bg-indigo-50/50' : ''
                                                        }`}
                                                >
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h4 className="font-semibold text-gray-900 text-sm">{notif.title}</h4>
                                                        {!notif.read && <span className="w-2 h-2 bg-indigo-600 rounded-full mt-1" />}
                                                    </div>
                                                    <p className="text-sm text-gray-700 mb-2">{notif.message}</p>
                                                    {notif.property && (
                                                        <div className="text-xs text-gray-600 mb-1">
                                                            <span className="font-medium">{notif.property}</span>
                                                            {notif.location && <span> • {notif.location}</span>}
                                                        </div>
                                                    )}
                                                    {notif.price && (
                                                        <div className="text-xs font-semibold text-indigo-600 mb-1">
                                                            {notif.price}
                                                            {notif.oldPrice && (
                                                                <span className="text-gray-400 line-through ml-2">{notif.oldPrice}</span>
                                                            )}
                                                        </div>
                                                    )}
                                                    {notif.time && (
                                                        <div className="text-xs text-gray-500 mb-1">📅 {notif.time}</div>
                                                    )}
                                                    <p className="text-xs text-gray-500 mt-2">{getTimeAgo(notif.date)}</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="px-4 py-8 text-center text-gray-500">
                                                <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                                                <p>No notifications</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {isAuthenticated ? (
                            <>
                                {/* Favorites link */}
                                <Link
                                    to="/favorites"
                                    className="p-2 text-gray-700 hover:text-indigo-600 transition-colors duration-300"
                                >
                                    <Heart className="w-5 h-5" />
                                </Link>

                                {/* User menu */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="w-8 h-8 bg-gradient-blue-purple rounded-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="font-medium text-gray-700">{user?.name || 'User'}</span>
                                    </button>

                                    {showUserMenu && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-soft-lg border border-gray-100 py-2 animate-slide-up">
                                            <Link
                                                to="/profile"
                                                className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition-colors"
                                                onClick={() => setShowUserMenu(false)}
                                            >
                                                <User className="w-4 h-4" />
                                                <span>Profile</span>
                                            </Link>
                                            <Link
                                                to="/favorites"
                                                className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition-colors"
                                                onClick={() => setShowUserMenu(false)}
                                            >
                                                <Heart className="w-4 h-4" />
                                                <span>Favorites</span>
                                            </Link>
                                            <button
                                                onClick={handleSignOut}
                                                className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-50 text-red-600 transition-colors"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/signin"
                                    className="px-5 py-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors duration-300"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/signup"
                                    className="px-6 py-2 bg-gradient-blue-purple text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-gray-700 hover:text-indigo-600 transition-colors duration-300"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 animate-slide-up">
                        <div className="flex flex-col space-y-3">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive(link.path) ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="font-medium">{link.name}</span>
                                    </Link>
                                );
                            })}

                            <div className="pt-3 border-t border-gray-200 space-y-2">
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            to="/favorites"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block w-full px-4 py-3 text-center text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors duration-300"
                                        >
                                            Favorites
                                        </Link>
                                        <button
                                            onClick={() => {
                                                handleSignOut();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="block w-full px-4 py-3 text-center text-red-600 font-semibold rounded-xl hover:bg-red-50 transition-colors duration-300"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/signin"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block w-full px-4 py-3 text-center text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors duration-300"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            to="/signup"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block w-full px-4 py-3 text-center bg-gradient-blue-purple text-white font-semibold rounded-xl shadow-md"
                                        >
                                            Sign Up
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
