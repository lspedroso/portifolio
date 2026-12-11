import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiArrowUp, FiShield } from 'react-icons/fi';

const navLinks = [
  { label: 'Início', href: '#inicio', id: 'inicio' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Sobre', href: '#sobre', id: 'sobre' },
  { label: 'Certificados', href: '#certificados', id: 'certificados' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;

    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionId) => {
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('inicio');
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      scrollToSection(item.id);
      return;
    }

    navigate('/');
    setTimeout(() => scrollToSection(item.id), 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div className="navbar-inner">
          <nav className={`navbar-links ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={isHome && activeSection === item.id ? 'active' : ''}
                onClick={(event) => handleNavClick(event, item)}
              >
                {item.label}
              </a>
            ))}

            <Link
              to="/projetos"
              className={`nav-cta ${location.pathname === '/projetos' ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Projetos
            </Link>

            <Link
              to="/admin"
              className={`nav-admin-pill ${location.pathname === '/admin' ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
              title="Painel Administrativo"
            >
              <FiShield size={14} />
              <span>ADM</span>
            </Link>
          </nav>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </header>

      <button
        type="button"
        className={`back-to-top ${scrolled ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Voltar ao topo"
        title="Voltar ao topo"
      >
        <FiArrowUp size={20} />
      </button>
    </>
  );
}
