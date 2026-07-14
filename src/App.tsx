import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { NewsGenerator } from './components/NewsGenerator';
import Home from './pages/Home';
import Blog from './pages/Blog';
import CorporateClients from './pages/CorporateClients';
import PrivateClients from './pages/PrivateClients';
import Privacy from './pages/Privacy';
import Company from './pages/Company';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans text-primary">
        <Navbar />
        <NewsGenerator />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/corporate-clients" element={<CorporateClients />} />
          <Route path="/private-clients" element={<PrivateClients />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/company" element={<Company />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
