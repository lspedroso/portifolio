import { useEffect } from 'react';
import './index.css';

import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import About from './components/About';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import Projetos from './components/Projetos';
import Admin from './components/Admin';
import { trackPortfolioVisit } from './services/analytics';

function AppController() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    trackPortfolioVisit(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        navigate('/admin');
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [navigate]);

  return null;
}

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <About />
      <Certificates />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/portifolio">
      <AppController />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
