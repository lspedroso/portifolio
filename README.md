# Portfólio — Letícia Pedroso

Portfólio pessoal desenvolvido em **React + Vite** para apresentar minha trajetória na tecnologia, habilidades, projetos práticos, formações e certificações.

🌐 **Acesse online:** [lspedroso.github.io/portifolio](https://lspedroso.github.io/portifolio/)

---

## Sobre Mim

Sou estudante de **Engenharia de Software na UniBH** (previsão de conclusão: **Dezembro de 2029**), com formação técnica em Informática no ensino médio, certificação internacional de inglês **Cambridge (B2–C1)** e estudos contínuos em desenvolvimento web, Python, Cibersegurança AWS (Bootcamp DIO — Machine Learning e Deep Learning) e ferramentas de Inteligência Artificial (**GPT, Gemini, Cursor, Antigravity e Claude**).

---

## Funcionalidades

- **Hero Interativo**: efeito de digitação em JavaScript, iluminação radial que acompanha o cursor e inclinação 3D sutil na foto de perfil.
- **Navbar Fixa com Glassmorphism**: barra de progresso de leitura no topo, destaque automático da seção ativa (`IntersectionObserver`), rolagem suave controlada por JS e menu responsivo.
- **Skills Clicáveis**: carrossel contínuo de tecnologias que pausa no hover e exibe detalhes da experiência ao clicar em cada item.
- **Sobre Mim**: linha narrativa limpa e minimalista com animação suave de entrada ao rolar a página.
- **Seção de Certificados & Formação**: layout editorial minimalista com filtros por categoria, busca instantânea e modal de detalhes.
- **Página de Projetos (`/projetos`)**: vitrine com vídeos demonstrativos, filtros por tecnologia, efeito spotlight nos cards e modal de pré-visualização ampliada.
- **Painel Administrativo (`/admin`)**: área protegida por senha (hash SHA-256) para acompanhar visualizações do portfólio (contador global + histórico local), gráfico dos últimos 7 dias, distribuição por dispositivo, gerenciamento rápido de certificados e exportação de relatório em JSON.

---

## Tecnologias Utilizadas

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [React Router DOM](https://reactrouter.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- JavaScript (ES6+), HTML5 e CSS3 moderno
- GitHub Actions + GitHub Pages (deploy automatizado)

---

## Estrutura do Projeto

```text
portifolio/
├── .github/workflows/deploy.yml   # Pipeline de deploy no GitHub Pages
├── public/404.html                # Suporte a rotas SPA no GitHub Pages
├── src/
│   ├── assets/                    # Foto e vídeos demonstrativos dos projetos
│   ├── components/
│   │   ├── Navbar.jsx             # Navegação fixa + progresso de rolagem
│   │   ├── Hero.jsx               # Seção inicial interativa
│   │   ├── Skills.jsx             # Carrossel interativo de tecnologias
│   │   ├── About.jsx              # Minha trajetória na tecnologia
│   │   ├── Certificates.jsx       # Seção minimalista de certificados
│   │   ├── Projetos.jsx           # Vitrine de projetos com filtros e modal
│   │   ├── Admin.jsx              # Painel administrativo de visualizações
│   │   └── Footer.jsx             # Contatos e link para área ADM
│   ├── data/certificates.js       # Catálogo de certificados e formações
│   ├── hooks/useReveal.js         # Hook de animação ao rolar (IntersectionObserver)
│   ├── services/analytics.js      # Contagem híbrida de visualizações e auth SHA-256
│   ├── App.jsx                    # Rotas e rastreamento de acessos
│   ├── Main.jsx                   # Ponto de entrada React
│   └── index.css                  # Estilização global e responsividade
├── index.html
├── package.json
└── vite.config.js
```

---

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/lspedroso/portifolio.git
cd portifolio

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

---

## Deploy

O deploy é feito automaticamente no **GitHub Pages** a cada `push` na branch `main`, por meio do workflow em `.github/workflows/deploy.yml`.

---

## Contato

- **E-mail:** [leticiasilvapedroso07@gmail.com](mailto:leticiasilvapedroso07@gmail.com)
- **LinkedIn:** [Letícia Silva Pedroso](https://www.linkedin.com/in/let%C3%ADcia-silva-pedroso)
- **GitHub:** [@lspedroso](https://github.com/lspedroso)
- **Localização:** Belo Horizonte - MG
