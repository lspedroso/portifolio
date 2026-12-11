import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiChevronDown } from 'react-icons/fi';
import foto from '../assets/foto1.png';

const GREETINGS = [
  'Hello, world!',
  'Bem-vindo(a)!',
];

export default function Hero() {
  const heroRef = useRef(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('Hello, world!');
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStartedCycle, setHasStartedCycle] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Efeito real de digitação em JS respeitando prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText('Hello, world!');
      return undefined;
    }

    if (!hasStartedCycle) {
      const initialPause = setTimeout(() => {
        setHasStartedCycle(true);
        setIsDeleting(true);
      }, 2400);
      return () => clearTimeout(initialPause);
    }

    const currentPhrase = GREETINGS[phraseIndex];
    let timeoutId;

    if (!isDeleting && displayText === currentPhrase) {
      timeoutId = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % GREETINGS.length);
    } else {
      const speed = isDeleting ? 48 : 88;
      timeoutId = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, isDeleting, phraseIndex, hasStartedCycle]);

  const handlePointerMove = (event) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleAvatarMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -relY * 14, y: relX * 14 });
  };

  const resetAvatarTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <main
      className="hero"
      id="inicio"
      ref={heroRef}
      onMouseMove={handlePointerMove}
    >
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-content">
        <div
          className="hero-foto-wrapper"
          onMouseMove={handleAvatarMove}
          onMouseLeave={resetAvatarTilt}
          style={{
            transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="hero-foto">
            <img src={foto} alt="Foto de Letícia Pedroso" />
          </div>
        </div>

        <div className="hero-text">
          <p className="hero-greeting" aria-live="polite">
            {displayText}
            <span className="typing-cursor" aria-hidden="true">|</span>
          </p>

          <h1 className="hero-name">Eu sou a Letícia</h1>

          <h2 className="hero-role">Software Engineering Student</h2>

          <p className="hero-description">
            Desenvolvedora em formação, apaixonada por tecnologia,
            desenvolvimento web e por transformar ideias em projetos reais.
          </p>

          <div className="hero-actions">
            <Link to="/projetos" className="hero-button">
              <span>Ver meus projetos</span>
              <FiArrowRight size={18} />
            </Link>

            <a href="#certificados" className="hero-button-secondary">
              <FiAward size={18} />
              <span>Meus certificados</span>
            </a>
          </div>
        </div>
      </div>

      <a href="#skills" className="hero-scroll-hint" aria-label="Rolar para habilidades">
        <FiChevronDown size={22} />
      </a>
    </main>
  );
}
