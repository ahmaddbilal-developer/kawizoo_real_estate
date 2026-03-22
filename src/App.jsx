import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import About from './pages/About';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Projects from './pages/Projects';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import PropertyDetails from './pages/PropertyDetails';
import SearchResults from './pages/SearchResults';
import Neighborhoods from './pages/Neighborhoods';

function App() {
    return (
        <AppProvider>
            <Router>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <ScrollToTop />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/blog" element={<Blog />} />
                            <Route path="/blog/:id" element={<BlogArticle />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/neighborhoods" element={<Neighborhoods />} />
                            <Route path="/signin" element={<SignIn />} />
                            <Route path="/signup" element={<SignUp />} />
                            <Route path="/property/:id" element={<PropertyDetails />} />
                            <Route path="/search" element={<SearchResults />} />
                            <Route path="/about" element={<About />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AppProvider>
    );
}

export default App;
