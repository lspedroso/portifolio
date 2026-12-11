import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiExternalLink, FiMaximize2, FiX } from 'react-icons/fi';
import cronosVideo from '../assets/cronosVideo.mp4';
import huiosVideo from '../assets/huiosVideo.mp4';
import portifolioVideo from '../assets/portifolioVideo.mp4';
import Navbar from './Navbar';
import Footer from './Footer';
import { trackProjectClick, trackProjectsPageView } from '../services/analytics';

const projetos = [
  {
    nome: 'Projeto Cronos',
    descricao:
      'Sistema desenvolvido para gerenciamento e organização de horários e atividades.',
    tecnologias: ['HTML', 'CSS', 'PHP'],
    video: cronosVideo,
    link: 'https://github.com/lspedroso/projeto-cronos',
    status: 'Concluído',
  },
  {
    nome: 'Projeto Huiós',
    descricao:
      'Site desenvolvido para inscrições de um retiro, com uma interface moderna e interativa.',
    tecnologias: ['React', 'Vite', 'CSS'],
    video: huiosVideo,
    link: 'https://github.com/lspedroso/huios',
    status: 'Concluído',
  },
  {
    nome: 'Meu Portfólio',
    descricao:
      'Meu portfólio pessoal desenvolvido para apresentar minhas habilidades, projetos, certificados e trajetória na área de tecnologia.',
    tecnologias: ['React', 'Vite', 'JavaScript', 'CSS'],
    video: portifolioVideo,
    link: 'https://github.com/lspedroso/portifolio',
    status: 'Ativo',
  },
  {
    nome: 'Novo Projeto',
    descricao:
      'Em breve você poderá encontrar aqui mais um dos meus projetos.',
    tecnologias: ['Em breve'],
    link: '',
    status: 'Em breve',
  },
];

function Projetos() {
  const [selectedTech, setSelectedTech] = useState('Todos');
  const [previewProject, setPreviewProject] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackProjectsPageView();
  }, []);

  useEffect(() => {
    if (!previewProject) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [previewProject]);

  const techOptions = useMemo(() => {
    const set = new Set();
    projetos.forEach((p) =>
      p.tecnologias.forEach((t) => {
        if (t !== 'Em breve') set.add(t);
      })
    );
    return ['Todos', ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'Todos') return projetos;
    return projetos.filter((p) => p.tecnologias.includes(selectedTech));
  }, [selectedTech]);

  const handleCardMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
  };

  return (
    <>
      <Navbar />
      <main className="projetos">
        <div className="projetos-container">
          <div className="projetos-topbar">
            <Link to="/" className="projetos-back-link">
              <FiArrowLeft size={18} />
              <span>Voltar ao início</span>
            </Link>
          </div>

          <div className="projetos-titulo">
            <span>PORTFÓLIO</span>
            <h1>Meus Projetos</h1>
            <p>
              Alguns dos projetos que desenvolvi durante minha jornada na
              programação. Filtre por tecnologia ou clique para ampliar a prévia.
            </p>
          </div>

          <div className="projetos-filters" role="tablist" aria-label="Filtrar projetos por tecnologia">
            {techOptions.map((tech) => (
              <button
                key={tech}
                type="button"
                role="tab"
                aria-selected={selectedTech === tech}
                className={`filter-pill ${selectedTech === tech ? 'active' : ''}`}
                onClick={() => setSelectedTech(tech)}
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="projetos-grid">
            {filteredProjects.map((projeto, index) => (
              <article
                className="projeto-card"
                key={projeto.nome}
                onMouseMove={handleCardMove}
              >
                <div className="projeto-imagem">
                  {projeto.video ? (
                    <>
                      <video
                        src={projeto.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                      <button
                        type="button"
                        className="projeto-expand-btn"
                        onClick={() => setPreviewProject(projeto)}
                        aria-label={`Ampliar demonstração de ${projeto.nome}`}
                      >
                        <FiMaximize2 size={15} />
                        <span>Ampliar</span>
                      </button>
                    </>
                  ) : (
                    <span>PROJETO {String(index + 1).padStart(2, '0')}</span>
                  )}
                </div>

                <div className="projeto-conteudo">
                  <div className="projeto-conteudo-top">
                    <h2>{projeto.nome}</h2>
                    <span className="projeto-status-badge">{projeto.status}</span>
                  </div>

                  <p>{projeto.descricao}</p>

                  <div className="projeto-tecnologias">
                    {projeto.tecnologias.map((tecnologia) => (
                      <span key={tecnologia}>{tecnologia}</span>
                    ))}
                  </div>

                  <div className="projeto-acoes">
                    {projeto.link ? (
                      <a
                        href={projeto.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projeto-botao"
                        onClick={() => trackProjectClick(projeto.nome)}
                      >
                        <span>Ver no GitHub</span>
                        <FiExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="projeto-botao projeto-botao-disabled">
                        Em desenvolvimento
                      </span>
                    )}

                    {projeto.video && (
                      <button
                        type="button"
                        className="projeto-botao-ghost"
                        onClick={() => setPreviewProject(projeto)}
                      >
                        Ver prévia
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {previewProject && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setPreviewProject(null)}
          >
            <div className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                onClick={() => setPreviewProject(null)}
                aria-label="Fechar prévia do projeto"
              >
                <FiX size={20} />
              </button>

              <h3 id="project-modal-title" className="modal-title">
                {previewProject.nome}
              </h3>
              <p className="modal-subtitle">{previewProject.descricao}</p>

              {previewProject.video && (
                <div className="project-preview-video-wrap">
                  <video
                    src={previewProject.video}
                    controls
                    autoPlay
                    loop
                    playsInline
                  />
                </div>
              )}

              <div className="modal-actions">
                <div className="projeto-tecnologias" style={{ marginBottom: 0 }}>
                  {previewProject.tecnologias.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {previewProject.link && (
                  <a
                    href={previewProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-button"
                    onClick={() => trackProjectClick(previewProject.nome)}
                  >
                    <span>Abrir repositório</span>
                    <FiExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Projetos;
