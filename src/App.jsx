import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Doctor from './pages/Doctor';
import Services from './pages/Services';
import Clinics from './pages/Clinics';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

export default function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/doctor" element={<Doctor />} />
              <Route path="/services" element={<Services />} />
              <Route path="/clinics" element={<Clinics />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </SiteDataProvider>
  );
}
