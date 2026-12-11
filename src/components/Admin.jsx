import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowLeft,
  FiAward,
  FiBarChart2,
  FiCheck,
  FiCloud,
  FiCopy,
  FiDownload,
  FiEye,
  FiEyeOff,
  FiFolder,
  FiKey,
  FiLock,
  FiLogOut,
  FiMonitor,
  FiPlus,
  FiRefreshCw,
  FiShield,
  FiSmartphone,
  FiTablet,
  FiTrash2,
  FiUsers,
  FiWifiOff,
} from 'react-icons/fi';
import Navbar from './Navbar';
import {
  fetchAnalyticsSummary,
  resetLocalAnalytics,
  updateAdminPassword,
  verifyAdminPassword,
} from '../services/analytics';
import {
  getCustomCertificates,
  removeCustomCertificate,
  saveCustomCertificate,
} from '../data/certificates';

const AUTH_SESSION_KEY = 'lp_portfolio_admin_auth_v1';

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 550;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>{display.toLocaleString('pt-BR')}</span>;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_SESSION_KEY) === '1'
  );
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState('analytics');
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // Gestão de certificados
  const [customCerts, setCustomCerts] = useState(() => getCustomCertificates());
  const [copiedJson, setCopiedJson] = useState(false);
  const [certFeedback, setCertFeedback] = useState('');
  const [certForm, setCertForm] = useState({
    titulo: '',
    instituicao: '',
    categoria: 'Desenvolvimento',
    status: 'Concluído',
    ano: '2026',
    cargaHoraria: '',
    habilidades: '',
    linkCredencial: '',
    descricao: '',
  });

  // Alteração de senha
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [generatedHash, setGeneratedHash] = useState('');

  const loadAnalytics = async () => {
    setLoadingStats(true);
    try {
      const summary = await fetchAnalyticsSummary();
      setStats(summary);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadAnalytics();
    }
  }, [isAuthenticated]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthError('');
    setIsCheckingAuth(true);

    try {
      const ok = await verifyAdminPassword(passwordInput.trim());
      if (ok) {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
        setIsAuthenticated(true);
        setPasswordInput('');
      } else {
        setAuthError('Senha incorreta. Tente novamente.');
      }
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    setIsAuthenticated(false);
  };

  const handleExportReport = () => {
    if (!stats) return;
    const blob = new Blob([JSON.stringify(stats, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio-portfolio-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleResetLocal = () => {
    const confirmed = window.confirm(
      'Deseja limpar o histórico local deste navegador? Os contadores globais na nuvem permanecem intactos.'
    );
    if (!confirmed) return;
    resetLocalAnalytics();
    loadAnalytics();
  };

  const handleAddCertificate = (event) => {
    event.preventDefault();
    if (!certForm.titulo.trim() || !certForm.instituicao.trim()) return;

    const newCert = {
      id: `cert-custom-${Date.now()}`,
      titulo: certForm.titulo.trim(),
      instituicao: certForm.instituicao.trim(),
      categoria: certForm.categoria,
      status: certForm.status,
      ano: certForm.ano.trim() || '2026',
      cargaHoraria: certForm.cargaHoraria.trim() || 'Certificação',
      descricao:
        certForm.descricao.trim() ||
        'Certificação adicionada através do painel administrativo do portfólio.',
      habilidades: certForm.habilidades
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      linkCredencial: certForm.linkCredencial.trim(),
      destaque: false,
    };

    const updated = saveCustomCertificate(newCert);
    setCustomCerts(updated);
    window.dispatchEvent(new Event('certificates-updated'));

    setCertForm({
      titulo: '',
      instituicao: '',
      categoria: 'Desenvolvimento',
      status: 'Concluído',
      ano: '2026',
      cargaHoraria: '',
      habilidades: '',
      linkCredencial: '',
      descricao: '',
    });
    setCertFeedback('Certificado salvo e já visível na página inicial!');
    setTimeout(() => setCertFeedback(''), 3500);
  };

  const handleDeleteCertificate = (id) => {
    const updated = removeCustomCertificate(id);
    setCustomCerts(updated);
    window.dispatchEvent(new Event('certificates-updated'));
  };

  const handleCopyCertificatesJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(customCerts, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2500);
    } catch {
      setCertFeedback('Não foi possível copiar automaticamente.');
    }
  };

  const handleUpdatePassword = async (event) => {
    event.preventDefault();
    setPasswordMessage('');
    if (newPassword.length < 6) {
      setPasswordMessage('A nova senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage('As senhas não coincidem.');
      return;
    }
    const nextHash = await updateAdminPassword(newPassword);
    setGeneratedHash(nextHash);
    setNewPassword('');
    setConfirmPassword('');
    setPasswordMessage('Senha atualizada neste navegador!');
  };

  const maxDailyCount = stats
    ? Math.max(1, ...stats.dailySeries.map((item) => item.count))
    : 1;

  const totalDevices = stats
    ? Math.max(
        1,
        (stats.devices.Desktop || 0) +
          (stats.devices.Mobile || 0) +
          (stats.devices.Tablet || 0)
      )
    : 1;

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <div className="admin-container">
          <div className="admin-topbar">
            <Link to="/" className="projetos-back-link">
              <FiArrowLeft size={18} />
              <span>Voltar ao portfólio</span>
            </Link>

            {isAuthenticated && (
              <div className="admin-topbar-actions">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={loadAnalytics}
                  disabled={loadingStats}
                >
                  <FiRefreshCw className={loadingStats ? 'spin' : ''} size={15} />
                  <span>Atualizar</span>
                </button>
                <button
                  type="button"
                  className="admin-btn-danger"
                  onClick={handleLogout}
                >
                  <FiLogOut size={15} />
                  <span>Sair</span>
                </button>
              </div>
            )}
          </div>

          {!isAuthenticated ? (
            <section className="admin-login-wrapper">
              <div className="admin-login-card">
                <div className="admin-login-icon">
                  <FiShield size={28} />
                </div>
                <span className="section-eyebrow">ACESSO RESTRITO</span>
                <h1>Painel Administrativo</h1>
                <p>
                  Acompanhe quantas pessoas visualizaram seu portfólio, gerencie
                  certificados e monitore interações em tempo real.
                </p>

                <form onSubmit={handleLogin} className="admin-login-form">
                  <label htmlFor="admin-password">Senha de acesso</label>
                  <div className="password-input-wrap">
                    <FiLock className="input-prefix-icon" size={16} />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Digite sua senha de ADM"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    >
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>

                  {authError && <p className="admin-error-msg">{authError}</p>}

                  <button
                    type="submit"
                    className="hero-button admin-submit-btn"
                    disabled={isCheckingAuth}
                  >
                    {isCheckingAuth ? 'Verificando...' : 'Entrar no painel'}
                  </button>
                </form>

                <p className="admin-login-hint">
                  Atalho rápido: <code>Ctrl + Shift + A</code> em qualquer página.
                </p>
              </div>
            </section>
          ) : (
            <section className="admin-dashboard">
              <div className="admin-header">
                <div>
                  <span className="section-eyebrow">PAINEL DA LETÍCIA</span>
                  <h1>Métricas & Administração</h1>
                </div>

                {stats && (
                  <div
                    className={`admin-sync-badge ${
                      stats.source === 'cloud' ? 'sync-online' : 'sync-local'
                    }`}
                  >
                    {stats.source === 'cloud' ? (
                      <>
                        <FiCloud size={15} />
                        <span>Contador Global Online</span>
                      </>
                    ) : (
                      <>
                        <FiWifiOff size={15} />
                        <span>Modo Local (Offline)</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="admin-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'analytics'}
                  className={`filter-pill ${activeTab === 'analytics' ? 'active' : ''}`}
                  onClick={() => setActiveTab('analytics')}
                >
                  <FiBarChart2 size={15} />
                  <span>Visualizações</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'certificates'}
                  className={`filter-pill ${activeTab === 'certificates' ? 'active' : ''}`}
                  onClick={() => setActiveTab('certificates')}
                >
                  <FiAward size={15} />
                  <span>Certificados ({customCerts.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'security'}
                  className={`filter-pill ${activeTab === 'security' ? 'active' : ''}`}
                  onClick={() => setActiveTab('security')}
                >
                  <FiKey size={15} />
                  <span>Segurança</span>
                </button>
              </div>

              {activeTab === 'analytics' && (
                <>
                  {loadingStats && !stats ? (
                    <div className="admin-loading">Carregando métricas de visitas...</div>
                  ) : stats ? (
                    <div className="admin-analytics-content">
                      <div className="admin-kpi-grid">
                        <article className="kpi-card kpi-card-primary">
                          <div className="kpi-top">
                            <span>Total de Visualizações</span>
                            <FiEye size={20} />
                          </div>
                          <strong className="kpi-value">
                            <AnimatedNumber value={stats.totalVisits} />
                          </strong>
                          <p className="kpi-caption">
                            {stats.source === 'cloud'
                              ? 'Soma global de todos os acessos'
                              : 'Acessos registrados neste navegador'}
                          </p>
                        </article>

                        <article className="kpi-card">
                          <div className="kpi-top">
                            <span>Visitantes Únicos</span>
                            <FiUsers size={20} />
                          </div>
                          <strong className="kpi-value">
                            <AnimatedNumber value={stats.uniqueVisitors} />
                          </strong>
                          <p className="kpi-caption">Pessoas distintas que visitaram o site</p>
                        </article>

                        <article className="kpi-card">
                          <div className="kpi-top">
                            <span>Visitas em Projetos</span>
                            <FiFolder size={20} />
                          </div>
                          <strong className="kpi-value">
                            <AnimatedNumber value={stats.projectsViews} />
                          </strong>
                          <p className="kpi-caption">
                            {stats.projectClicksTotal} cliques nos links de projetos
                          </p>
                        </article>

                        <article className="kpi-card">
                          <div className="kpi-top">
                            <span>Certificados Abertos</span>
                            <FiAward size={20} />
                          </div>
                          <strong className="kpi-value">
                            <AnimatedNumber value={stats.certificatesViews} />
                          </strong>
                          <p className="kpi-caption">Visualizações em detalhes de certificados</p>
                        </article>
                      </div>

                      <div className="admin-charts-grid">
                        <article className="admin-panel-card">
                          <div className="panel-card-header">
                            <div>
                              <h2>Visualizações nos últimos 7 dias</h2>
                              <p>Acompanhamento diário de acessos ao portfólio</p>
                            </div>
                          </div>

                          <div className="bar-chart" role="img" aria-label="Gráfico de visualizações dos últimos 7 dias">
                            {stats.dailySeries.map((day) => {
                              const heightPct = Math.max(
                                8,
                                Math.round((day.count / maxDailyCount) * 100)
                              );
                              return (
                                <div className="bar-col" key={day.key}>
                                  <span className="bar-value">{day.count}</span>
                                  <div className="bar-track">
                                    <div
                                      className="bar-fill"
                                      style={{
                                        height: day.count > 0 ? `${heightPct}%` : '4px',
                                        opacity: day.count > 0 ? 1 : 0.25,
                                      }}
                                      title={`${day.label}: ${day.count} visualizações`}
                                    />
                                  </div>
                                  <span className="bar-label">{day.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        </article>

                        <article className="admin-panel-card">
                          <div className="panel-card-header">
                            <div>
                              <h2>Dispositivos dos visitantes</h2>
                              <p>Distribuição por tamanho de tela</p>
                            </div>
                          </div>

                          <div className="device-breakdown">
                            {[
                              { label: 'Desktop', icon: FiMonitor, count: stats.devices.Desktop },
                              { label: 'Mobile', icon: FiSmartphone, count: stats.devices.Mobile },
                              { label: 'Tablet', icon: FiTablet, count: stats.devices.Tablet },
                            ].map((item) => {
                              const Icon = item.icon;
                              const pct = Math.round((item.count / totalDevices) * 100);
                              return (
                                <div className="device-row" key={item.label}>
                                  <div className="device-row-top">
                                    <span className="device-name">
                                      <Icon size={16} />
                                      {item.label}
                                    </span>
                                    <span className="device-count">
                                      {item.count} ({pct}%)
                                    </span>
                                  </div>
                                  <div className="device-bar-bg">
                                    <div
                                      className="device-bar-fill"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="admin-utility-actions">
                            <button
                              type="button"
                              className="admin-btn-secondary"
                              onClick={handleExportReport}
                            >
                              <FiDownload size={15} />
                              <span>Exportar JSON</span>
                            </button>
                            <button
                              type="button"
                              className="admin-btn-ghost"
                              onClick={handleResetLocal}
                            >
                              <FiTrash2 size={15} />
                              <span>Limpar histórico local</span>
                            </button>
                          </div>
                        </article>
                      </div>

                      <article className="admin-panel-card">
                        <div className="panel-card-header">
                          <div>
                            <h2>Atividade recente (este navegador)</h2>
                            <p>Últimos acessos e interações registradas localmente</p>
                          </div>
                        </div>

                        {stats.recentVisits.length === 0 ? (
                          <p className="admin-empty-text">
                            Nenhuma atividade local registrada ainda. Navegue pela página inicial e
                            pelos projetos para ver os registros aparecerem aqui.
                          </p>
                        ) : (
                          <div className="admin-table-wrap">
                            <table className="admin-table">
                              <thead>
                                <tr>
                                  <th>Data e Hora</th>
                                  <th>Página / Evento</th>
                                  <th>Dispositivo</th>
                                  <th>Origem</th>
                                </tr>
                              </thead>
                              <tbody>
                                {stats.recentVisits.slice(0, 12).map((entry) => (
                                  <tr key={entry.id}>
                                    <td>
                                      {new Date(entry.timestamp).toLocaleString('pt-BR')}
                                    </td>
                                    <td>{entry.page}</td>
                                    <td>
                                      <span className="table-pill">{entry.device}</span>
                                    </td>
                                    <td>{entry.referrer}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </article>
                    </div>
                  ) : null}
                </>
              )}

              {activeTab === 'certificates' && (
                <div className="admin-certs-grid">
                  <article className="admin-panel-card">
                    <div className="panel-card-header">
                      <div>
                        <h2>Adicionar novo certificado</h2>
                        <p>
                          Adicione rapidamente um certificado para testar e exibir no portfólio.
                        </p>
                      </div>
                    </div>

                    <form className="admin-form" onSubmit={handleAddCertificate}>
                      <div className="form-row-2">
                        <label>
                          Título do certificado *
                          <input
                            type="text"
                            required
                            value={certForm.titulo}
                            onChange={(e) =>
                              setCertForm((prev) => ({ ...prev, titulo: e.target.value }))
                            }
                            placeholder="Ex: JavaScript Moderno ES6+"
                          />
                        </label>

                        <label>
                          Instituição *
                          <input
                            type="text"
                            required
                            value={certForm.instituicao}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                instituicao: e.target.value,
                              }))
                            }
                            placeholder="Ex: Alura, Rocketseat, Dio..."
                          />
                        </label>
                      </div>

                      <div className="form-row-3">
                        <label>
                          Categoria
                          <select
                            value={certForm.categoria}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                categoria: e.target.value,
                              }))
                            }
                          >
                            <option value="Desenvolvimento">Desenvolvimento</option>
                            <option value="Formação">Formação</option>
                            <option value="Idiomas">Idiomas</option>
                            <option value="Extensão">Extensão</option>
                          </select>
                        </label>

                        <label>
                          Status
                          <select
                            value={certForm.status}
                            onChange={(e) =>
                              setCertForm((prev) => ({ ...prev, status: e.target.value }))
                            }
                          >
                            <option value="Concluído">Concluído</option>
                            <option value="Em finalização">Em finalização</option>
                            <option value="Em andamento">Em andamento</option>
                          </select>
                        </label>

                        <label>
                          Ano / Período
                          <input
                            type="text"
                            value={certForm.ano}
                            onChange={(e) =>
                              setCertForm((prev) => ({ ...prev, ano: e.target.value }))
                            }
                            placeholder="2026"
                          />
                        </label>
                      </div>

                      <div className="form-row-2">
                        <label>
                          Carga horária / Nível
                          <input
                            type="text"
                            value={certForm.cargaHoraria}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                cargaHoraria: e.target.value,
                              }))
                            }
                            placeholder="Ex: 40 horas"
                          />
                        </label>

                        <label>
                          Link da credencial (opcional)
                          <input
                            type="url"
                            value={certForm.linkCredencial}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                linkCredencial: e.target.value,
                              }))
                            }
                            placeholder="https://..."
                          />
                        </label>
                      </div>

                      <label>
                        Habilidades (separadas por vírgula)
                        <input
                          type="text"
                          value={certForm.habilidades}
                          onChange={(e) =>
                            setCertForm((prev) => ({
                              ...prev,
                              habilidades: e.target.value,
                            }))
                          }
                          placeholder="React, TypeScript, API REST"
                        />
                      </label>

                      <label>
                        Descrição
                        <textarea
                          rows="3"
                          value={certForm.descricao}
                          onChange={(e) =>
                            setCertForm((prev) => ({
                              ...prev,
                              descricao: e.target.value,
                            }))
                          }
                          placeholder="Resumo do que você aprendeu neste curso ou certificação..."
                        />
                      </label>

                      {certFeedback && <p className="admin-success-msg">{certFeedback}</p>}

                      <button type="submit" className="hero-button">
                        <FiPlus size={16} />
                        <span>Adicionar certificado</span>
                      </button>
                    </form>
                  </article>

                  <article className="admin-panel-card">
                    <div className="panel-card-header">
                      <div>
                        <h2>Certificados adicionados no painel</h2>
                        <p>
                          Para publicar permanentemente no GitHub Pages para todos os visitantes,
                          copie o JSON e cole em <code>src/data/certificates.js</code>.
                        </p>
                      </div>
                    </div>

                    {customCerts.length === 0 ? (
                      <p className="admin-empty-text">
                        Nenhum certificado extra adicionado pelo painel ainda. Os 7 certificados
                        principais já estão ativos na página inicial.
                      </p>
                    ) : (
                      <>
                        <div className="custom-certs-list">
                          {customCerts.map((cert) => (
                            <div className="custom-cert-item" key={cert.id}>
                              <div>
                                <strong>{cert.titulo}</strong>
                                <span>
                                  {cert.instituicao} • {cert.ano}
                                </span>
                              </div>
                              <button
                                type="button"
                                className="admin-btn-danger-icon"
                                onClick={() => handleDeleteCertificate(cert.id)}
                                aria-label={`Remover ${cert.titulo}`}
                              >
                                <FiTrash2 size={15} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="admin-btn-secondary"
                          onClick={handleCopyCertificatesJson}
                        >
                          {copiedJson ? <FiCheck size={15} /> : <FiCopy size={15} />}
                          <span>
                            {copiedJson ? 'JSON copiado!' : 'Copiar JSON para o código'}
                          </span>
                        </button>
                      </>
                    )}
                  </article>
                </div>
              )}

              {activeTab === 'security' && (
                <article className="admin-panel-card admin-security-card">
                  <div className="panel-card-header">
                    <div>
                      <h2>Alterar senha do painel ADM</h2>
                      <p>
                        A senha é verificada via hash SHA-256. Alterar aqui salva no seu navegador
                        atual e gera o hash para você atualizar no código-fonte se quiser.
                      </p>
                    </div>
                  </div>

                  <form className="admin-form" onSubmit={handleUpdatePassword}>
                    <div className="form-row-2">
                      <label>
                        Nova senha
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Mínimo 6 caracteres"
                          required
                        />
                      </label>

                      <label>
                        Confirmar nova senha
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Repita a nova senha"
                          required
                        />
                      </label>
                    </div>

                    {passwordMessage && (
                      <p className="admin-success-msg">{passwordMessage}</p>
                    )}

                    {generatedHash && (
                      <div className="hash-preview-box">
                        <span>Novo hash SHA-256 (opcional para src/services/analytics.js):</span>
                        <code>{generatedHash}</code>
                      </div>
                    )}

                    <button type="submit" className="hero-button">
                      <FiKey size={16} />
                      <span>Salvar nova senha</span>
                    </button>
                  </form>
                </article>
              )}
            </section>
          )}
        </div>
      </main>
    </>
  );
}
