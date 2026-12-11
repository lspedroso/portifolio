import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiShield,
} from 'react-icons/fi';

const EMAIL = 'leticiasilvapedroso07@gmail.com';

function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback caso clipboard não esteja disponível
    }
  };

  return (
    <footer className="footer" id="contato">
      <div className="footer-container">
        <div className="footer-nome">
          <h2>Letícia Pedroso</h2>
          <p>Engenharia de Software • Conclusão em Dezembro de 2029</p>
        </div>

        <div className="footer-links">
          <div className="footer-email-group">
            <a href={`mailto:${EMAIL}`} className="footer-email-link">
              <FiMail size={16} />
              <span>{EMAIL}</span>
            </a>
            <button
              type="button"
              className="footer-copy-btn"
              onClick={handleCopyEmail}
              title={copied ? 'E-mail copiado!' : 'Copiar e-mail'}
              aria-label={copied ? 'E-mail copiado' : 'Copiar e-mail'}
            >
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            </button>
          </div>

          <a
            href="https://www.linkedin.com/in/letícia-silva-pedroso?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin size={16} />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/lspedroso"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub size={16} />
            <span>GitHub</span>
          </a>

          <span className="footer-location">
            <FiMapPin size={15} />
            <span>Belo Horizonte - MG</span>
          </span>

          <Link to="/admin" className="footer-admin-link" title="Acessar painel administrativo">
            <FiShield size={14} />
            <span>Área ADM</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Letícia Pedroso. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
