import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import VegetableSeed from './pages/VegetableSeed';
import FlowerSeed from './pages/FlowerSeed';
import GrowingInfo from './pages/GrowingInfo';
import News from './pages/News';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Careers from './pages/Careers';
import CSR from './pages/CSR';
import Profile from './pages/Profile';
import AdminDashboard from './pages/admin/AdminDashboard';
import HeroSlidesAdmin from './pages/admin/HeroSlidesAdmin';
import NewsAdmin from './pages/admin/NewsAdmin';
import VegetableSeedsAdmin from './pages/admin/VegetableSeedsAdmin';
import FlowerSeedsAdmin from './pages/admin/FlowerSeedsAdmin';
import GrowingGuidesAdmin from './pages/admin/GrowingGuidesAdmin';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/vegetable-seed" element={<VegetableSeed />} />
            <Route path="/flower-seed" element={<FlowerSeed />} />
            <Route path="/growing-info" element={<GrowingInfo />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/csr" element={<CSR />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/hero-slides" element={<HeroSlidesAdmin />} />
            <Route path="/admin/news" element={<NewsAdmin />} />
            <Route path="/admin/vegetable-seeds" element={<VegetableSeedsAdmin />} />
            <Route path="/admin/flower-seeds" element={<FlowerSeedsAdmin />} />
            <Route path="/admin/growing-guides" element={<GrowingGuidesAdmin />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
