# 🏠 Kawizo Real Estate Website

A modern, dynamic, and fully responsive real estate website built with React, Tailwind CSS, and Framer Motion.

## ✨ Dynamic Features

### 🔐 **User Authentication**
- **Sign In / Sign Up** - Fully functional authentication system
- **User Session Management** - Persistent login with localStorage
- **User Profile Menu** - Dropdown with profile, favorites, and sign out options
- **Protected Routes** - Dynamic UI based on authentication state

### ❤️ **Favorites System**
- **Toggle Favorites** - Click heart icon to save/unsave properties
- **Persistent Storage** - Favorites saved to localStorage
- **Favorites Page** - View all saved properties (route: `/favorites`)
- **Real-time Updates** - Instant UI updates when favoriting

### 🔍 **Advanced Search & Filtering**
- **Dynamic Search** - Search by location, property type, and price range
- **Real-time Filtering** - Instant results as you adjust filters
- **Filter Persistence** - Filters maintained across navigation
- **Search Results Page** - Dedicated page with filter panel
- **Empty States** - Helpful messages when no results found

### 🔔 **Notifications System**
- **Notification Center** - Dropdown with property alerts
- **Unread Count Badge** - Dynamic badge showing unread notifications
- **Mark as Read** - Click to mark notifications as read
- **Real-time Updates** - Notifications update in real-time

### 🏘️ **Property Management**
- **Property Details Page** - Full details for each property
- **Dynamic Pricing** - Formatted currency display
- **Property Stats** - Beds, baths, sqft, parking
- **Amenities List** - Dynamic amenities display
- **Contact Forms** - Request information forms
- **Share Functionality** - Share property links

### 🎨 **Interactive UI**
- **Smooth Animations** - Framer Motion animations throughout
- **Hover Effects** - Interactive cards with zoom effects
- **Loading States** - Smooth transitions between states
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Sticky Navbar** - Backdrop blur effect on scroll

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Dynamic navbar with auth & notifications
│   ├── Footer.jsx              # Footer with newsletter signup
│   └── home/
│       ├── Hero.jsx            # Search bar with functional filters
│       ├── FeaturedProperties.jsx  # Dynamic property cards
│       ├── WhyChooseUs.jsx
│       ├── Neighborhoods.jsx
│       ├── Testimonials.jsx
│       ├── MeetAgents.jsx
│       └── CTASection.jsx
├── pages/
│   ├── Home.jsx
│   ├── Blog.jsx
│   ├── Projects.jsx
│   ├── SignIn.jsx              # Functional authentication
│   ├── SignUp.jsx              # Functional registration
│   ├── SearchResults.jsx       # Dynamic search results
│   └── PropertyDetails.jsx     # Full property details
├── context/
│   └── AppContext.jsx          # Global state management
├── data/
│   └── mockData.js             # Mock API data & utilities
├── App.jsx                     # Router with AppProvider
├── main.jsx
└── index.css                   # Custom styles & animations
```

## 🚀 Dynamic Features in Detail

### **Global State Management (AppContext)**
- User authentication state
- Favorites management
- Search filters
- Notifications
- Helper functions

### **Mock Data System**
- 8 properties with full details
- 6 blog posts
- 4 real estate agents
- Utility functions for formatting and filtering

### **Routing**
- `/` - Home page
- `/blog` - Blog articles
- `/projects` - Development projects
- `/signin` - Sign in page
- `/signup` - Sign up page
- `/search` - Search results with filters
- `/property/:id` - Property details
- `/favorites` - Saved properties (planned)

## 🎯 Key Interactions

1. **Search Properties**
   - Use hero search bar
   - Select location, type, and price range
   - View filtered results on `/search`

2. **Save Favorites**
   - Click heart icon on any property
   - View in navbar favorites menu
   - Access from property cards or details page

3. **View Property Details**
   - Click any property card
   - See full details, amenities, contact form
   - Share or favorite from details page

4. **User Authentication**
   - Sign up with email/password
   - Sign in to access account
   - User menu shows in navbar when logged in
   - Sign out from dropdown menu

5. **Notifications**
   - Click bell icon in navbar
   - View property alerts
   - Mark as read by clicking

## 🛠️ Technologies

- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## 📱 Responsive Design

- **Mobile** - Hamburger menu, stacked layout
- **Tablet** - 2-column grid
- **Desktop** - 3-4 column grid, full features

## 🎨 Design System

- **Gradients** - Blue → Purple, Indigo → Cyan, Teal → Blue
- **Fonts** - Inter, Poppins, Urbanist
- **Shadows** - Soft shadows for depth
- **Animations** - Fade-in, slide-up, scale effects
- **Cards** - Rounded corners, hover effects

## 🔄 State Persistence

- **User Session** - localStorage
- **Favorites** - localStorage
- **Filters** - Context (session only)
- **Notifications** - Context (session only)

## 🚀 Getting Started

1. Enable PowerShell scripts:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open browser:
```
http://localhost:5173
```

## 🎉 Features Summary

✅ User authentication with sign in/sign up
✅ Favorites system with localStorage
✅ Advanced search and filtering
✅ Notifications center
✅ Property details pages
✅ Dynamic search results
✅ Responsive design
✅ Smooth animations
✅ Global state management
✅ Mock API data
✅ Form validation
✅ Interactive UI elements

---

**Built with ❤️ using React and Tailwind CSS**
