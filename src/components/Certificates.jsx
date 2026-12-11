import { useEffect, useMemo, useState } from 'react';
import {
  FiArrowUpRight,
  FiExternalLink,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { getAllCertificates } from '../data/certificates';
import { useReveal } from '../hooks/useReveal';
import { trackCertificateView } from '../services/analytics';

export default function Certificates() {
  const [sectionRef, isVisible] = useReveal();
  const [certificates, setCertificates] = useState(() => getAllCertificates());
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const syncCertificates = () => setCertificates(getAllCertificates());
    window.addEventListener('storage', syncCertificates);
    window.addEventListener('certificates-updated', syncCertificates);
    return () => {
      window.removeEventListener('storage', syncCertificates);
      window.removeEventListener('certificates-updated', syncCertificates);
    };
  }, []);

  useEffect(() => {
    if (!activeCert) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificates.map((c) => c.categoria)));
    return ['Todos', ...unique];
  }, [certificates]);

  const filteredCertificates = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return certificates.filter((cert) => {
      const matchesCategory =
        selectedCategory === 'Todos' || cert.categoria === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        cert.titulo.toLowerCase().includes(query) ||
        cert.instituicao.toLowerCase().includes(query) ||
        cert.descricao.toLowerCase().includes(query) ||
        (cert.habilidades || []).some((h) => h.toLowerCase().includes(query))
      );
    });
  }, [certificates, selectedCategory, searchTerm]);

  const handleOpenCert = (cert) => {
    setActiveCert(cert);
    trackCertificateView(cert.titulo);
  };

  const getStatusDotClass = (status) => {
    if (status === 'Concluído') return 'dot-done';
    if (status === 'Em finalização') return 'dot-finishing';
    return 'dot-progress';
  };

  return (
    <section
      className={`certificados reveal ${isVisible ? 'reveal-visible' : ''}`}
      id="certificados"
      ref={sectionRef}
    >
      <div className="certificados-container">
        <div className="certificados-header">
          <div className="certificados-titulo">
            <span>CERTIFICADOS</span>
            <h2>Formação & Certificações.</h2>
          </div>
        </div>

        <div className="certificados-toolbar">
          <div
            className="certificados-tabs"
            role="tablist"
            aria-label="Filtrar certificados por categoria"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`cert-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="certificados-search">
            <FiSearch size={15} aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar certificado"
            />
          </label>
        </div>

        {filteredCertificates.length === 0 ? (
          <div className="certificados-empty">
            <p>Nenhum certificado encontrado para &ldquo;{searchTerm}&rdquo;.</p>
            <button
              type="button"
              className="btn-reset-filter"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchTerm('');
              }}
            >
              Limpar filtro
            </button>
          </div>
        ) : (
          <ul className="certificados-list">
            {filteredCertificates.map((cert) => (
              <li key={cert.id}>
                <button
                  type="button"
                  className="cert-row"
                  onClick={() => handleOpenCert(cert)}
                >
                  <div className="cert-row-main">
                    <span className="cert-row-meta">
                      {cert.categoria} · {cert.ano}
                    </span>
                    <h3 className="cert-row-title">{cert.titulo}</h3>
                    <span className="cert-row-institution">{cert.instituicao}</span>
                  </div>

                  <div className="cert-row-right">
                    <span className="cert-row-status">
                      <span
                        className={`cert-status-dot ${getStatusDotClass(cert.status)}`}
                        aria-hidden="true"
                      />
                      {cert.status}
                    </span>
                    <span className="cert-row-arrow" aria-hidden="true">
                      <FiArrowUpRight size={18} />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div className="modal-panel modal-panel-clean" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveCert(null)}
              aria-label="Fechar detalhes do certificado"
            >
              <FiX size={18} />
            </button>

            <div className="modal-clean-meta">
              <span>{activeCert.categoria}</span>
              <span>·</span>
              <span>{activeCert.ano}</span>
              <span>·</span>
              <span className="cert-row-status">
                <span
                  className={`cert-status-dot ${getStatusDotClass(activeCert.status)}`}
                  aria-hidden="true"
                />
                {activeCert.status}
              </span>
            </div>

            <h3 id="cert-modal-title" className="modal-title">
              {activeCert.titulo}
            </h3>
            <p className="modal-subtitle">
              {activeCert.instituicao}
              {activeCert.cargaHoraria ? ` — ${activeCert.cargaHoraria}` : ''}
            </p>

            <p className="modal-description">{activeCert.descricao}</p>

            {activeCert.habilidades && activeCert.habilidades.length > 0 && (
              <div className="modal-clean-skills">
                {activeCert.habilidades.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            )}

            {activeCert.linkCredencial && (
              <div className="modal-actions">
                <a
                  href={activeCert.linkCredencial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-button"
                >
                  <span>Ver credencial</span>
                  <FiExternalLink size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
