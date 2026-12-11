// Serviço híbrido de Analytics (Contador Global na Nuvem + Histórico Local)
// Usa a API pública gratuita e CORS-enabled Abacus (abacus.jasoncameron.dev)
// com fallback automático para localStorage caso o usuário esteja offline.

const CLOUD_NAMESPACE = 'lspedroso-portifolio-analytics-v1';
const CLOUD_BASE = 'https://abacus.jasoncameron.dev';

const LOCAL_STATS_KEY = 'lp_portfolio_analytics_v1';
const VISITOR_ID_KEY = 'lp_portfolio_visitor_id_v1';
const SESSION_TRACKED_KEY = 'lp_portfolio_session_tracked_v1';
const ADMIN_HASH_KEY = 'lp_portfolio_admin_hash_v1';

// Hash SHA-256 da senha padrão do painel administrativo (alterável no próprio painel)
const DEFAULT_ADMIN_PASSWORD_HASH =
  '00f195bea46757facef6f8880a14a9c16a3e30a6118f2a7cdd397a39945c0165';

function formatDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLast7DateKeys() {
  const keys = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    keys.push({
      key: formatDateKey(d),
      label: d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit' }).replace('.', ''),
    });
  }
  return keys;
}

function detectDeviceType() {
  if (typeof window === 'undefined') return 'Desktop';
  const width = window.innerWidth;
  if (width < 768) return 'Mobile';
  if (width < 1024) return 'Tablet';
  return 'Desktop';
}

function getDefaultLocalStats() {
  return {
    totalVisits: 0,
    uniqueVisitors: 0,
    projectsViews: 0,
    certificatesViews: 0,
    projectClicks: {},
    daily: {},
    devices: { Desktop: 0, Mobile: 0, Tablet: 0 },
    recentVisits: [],
  };
}

export function readLocalStats() {
  try {
    const raw = localStorage.getItem(LOCAL_STATS_KEY);
    if (!raw) return getDefaultLocalStats();
    return { ...getDefaultLocalStats(), ...JSON.parse(raw) };
  } catch {
    return getDefaultLocalStats();
  }
}

function writeLocalStats(stats) {
  try {
    localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignora erro caso storage esteja bloqueado
  }
}

async function fetchWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return null;
    const data = await response.json();
    return typeof data?.value === 'number' ? data.value : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function cloudHit(key) {
  return fetchWithTimeout(`${CLOUD_BASE}/hit/${CLOUD_NAMESPACE}/${key}`);
}

async function cloudGet(key) {
  return fetchWithTimeout(`${CLOUD_BASE}/get/${CLOUD_NAMESPACE}/${key}`);
}

// Registra uma visita ao portfólio (evita contar múltiplos F5 na mesma sessão como novo visitante)
export async function trackPortfolioVisit(pagePath = '/') {
  if (typeof window === 'undefined') return;

  // Não contabiliza visitas dentro da própria página de administração
  if (pagePath.startsWith('/admin')) return;

  const dateKey = formatDateKey();
  const device = detectDeviceType();
  const alreadyTrackedSession = sessionStorage.getItem(SESSION_TRACKED_KEY);
  const existingVisitorId = localStorage.getItem(VISITOR_ID_KEY);
  const isNewUniqueVisitor = !existingVisitorId;

  const stats = readLocalStats();

  if (!alreadyTrackedSession) {
    sessionStorage.setItem(SESSION_TRACKED_KEY, '1');

    if (isNewUniqueVisitor) {
      const generatedId =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(VISITOR_ID_KEY, generatedId);
      stats.uniqueVisitors += 1;
    }

    stats.totalVisits += 1;
    stats.daily[dateKey] = (stats.daily[dateKey] || 0) + 1;
    stats.devices[device] = (stats.devices[device] || 0) + 1;

    stats.recentVisits = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        page: pagePath,
        device,
        referrer: document.referrer ? new URL(document.referrer).hostname : 'Acesso direto',
      },
      ...stats.recentVisits,
    ].slice(0, 25);

    writeLocalStats(stats);

    // Sincroniza em segundo plano com o contador global (visitantes de outros dispositivos)
    const tasks = [
      cloudHit('total_visits'),
      cloudHit(`day_${dateKey}`),
      cloudHit(`device_${device.toLowerCase()}`),
    ];
    if (isNewUniqueVisitor) {
      tasks.push(cloudHit('unique_visitors'));
    }
    Promise.allSettled(tasks);
  }
}

export function trackProjectsPageView() {
  const key = 'lp_portfolio_projects_viewed_session';
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  const stats = readLocalStats();
  stats.projectsViews += 1;
  writeLocalStats(stats);
  cloudHit('projects_views');
}

export function trackProjectClick(projectName) {
  const stats = readLocalStats();
  stats.projectClicks[projectName] = (stats.projectClicks[projectName] || 0) + 1;
  writeLocalStats(stats);
  cloudHit('project_clicks_total');
}

export function trackCertificateView(certTitle) {
  const stats = readLocalStats();
  stats.certificatesViews += 1;
  stats.recentVisits = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      page: `Certificado: ${certTitle}`,
      device: detectDeviceType(),
      referrer: 'Interação interna',
    },
    ...stats.recentVisits,
  ].slice(0, 25);
  writeLocalStats(stats);
  cloudHit('certificates_views');
}

export async function fetchAnalyticsSummary() {
  const local = readLocalStats();
  const last7Days = getLast7DateKeys();

  const [
    cloudTotal,
    cloudUnique,
    cloudProjects,
    cloudCertificates,
    cloudProjectClicks,
    cloudDesktop,
    cloudMobile,
    cloudTablet,
    ...cloudDays
  ] = await Promise.all([
    cloudGet('total_visits'),
    cloudGet('unique_visitors'),
    cloudGet('projects_views'),
    cloudGet('certificates_views'),
    cloudGet('project_clicks_total'),
    cloudGet('device_desktop'),
    cloudGet('device_mobile'),
    cloudGet('device_tablet'),
    ...last7Days.map((d) => cloudGet(`day_${d.key}`)),
  ]);

  const cloudOnline = cloudTotal !== null || cloudUnique !== null;

  const dailySeries = last7Days.map((day, idx) => {
    const cloudVal = cloudDays[idx];
    const localVal = local.daily[day.key] || 0;
    return {
      key: day.key,
      label: day.label,
      count: cloudOnline ? Math.max(cloudVal ?? 0, localVal) : localVal,
    };
  });

  const devices = {
    Desktop: cloudOnline
      ? Math.max(cloudDesktop ?? 0, local.devices.Desktop || 0)
      : local.devices.Desktop || 0,
    Mobile: cloudOnline
      ? Math.max(cloudMobile ?? 0, local.devices.Mobile || 0)
      : local.devices.Mobile || 0,
    Tablet: cloudOnline
      ? Math.max(cloudTablet ?? 0, local.devices.Tablet || 0)
      : local.devices.Tablet || 0,
  };

  return {
    source: cloudOnline ? 'cloud' : 'local',
    totalVisits: cloudOnline ? Math.max(cloudTotal ?? 0, local.totalVisits) : local.totalVisits,
    uniqueVisitors: cloudOnline
      ? Math.max(cloudUnique ?? 0, local.uniqueVisitors)
      : local.uniqueVisitors,
    projectsViews: cloudOnline
      ? Math.max(cloudProjects ?? 0, local.projectsViews)
      : local.projectsViews,
    certificatesViews: cloudOnline
      ? Math.max(cloudCertificates ?? 0, local.certificatesViews)
      : local.certificatesViews,
    projectClicksTotal: cloudOnline
      ? Math.max(
          cloudProjectClicks ?? 0,
          Object.values(local.projectClicks).reduce((acc, n) => acc + n, 0)
        )
      : Object.values(local.projectClicks).reduce((acc, n) => acc + n, 0),
    projectClicksByName: local.projectClicks,
    dailySeries,
    devices,
    recentVisits: local.recentVisits,
    lastUpdated: new Date().toISOString(),
  };
}

export function resetLocalAnalytics() {
  localStorage.removeItem(LOCAL_STATS_KEY);
  sessionStorage.removeItem(SESSION_TRACKED_KEY);
}

// Utilitários de autenticação do painel ADM (SHA-256 via Web Crypto API)
export async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback simples caso contexto não seja seguro (ex: IP LAN sem HTTPS)
  let hash = 0;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `fallback_${hash}`;
}

export async function verifyAdminPassword(inputPassword) {
  const storedHash = localStorage.getItem(ADMIN_HASH_KEY);
  const inputHash = await hashPassword(inputPassword);

  if (storedHash) {
    return inputHash === storedHash;
  }

  return inputHash === DEFAULT_ADMIN_PASSWORD_HASH;
}

export async function updateAdminPassword(newPassword) {
  const nextHash = await hashPassword(newPassword);
  localStorage.setItem(ADMIN_HASH_KEY, nextHash);
  return nextHash;
}
