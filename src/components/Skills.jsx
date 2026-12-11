import { useState } from 'react';
import {
  SiC,
  SiJavascript,
  SiReact,
  SiCss,
  SiHtml5,
  SiPython,
} from 'react-icons/si';
import { FiCpu, FiShield } from 'react-icons/fi';

const skills = [
  {
    name: 'C',
    icon: SiC,
    level: 'Base Técnica',
    color: '#6495ed',
    detail:
      'Estudada no ensino médio técnico para construir base sólida em lógica de programação, algoritmos e memória.',
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    level: 'Interativo & Web',
    color: '#f7df1e',
    detail:
      'Linguagem principal para dar vida, dinamismo, animações e funcionalidades interativas às interfaces web.',
  },
  {
    name: 'React',
    icon: SiReact,
    level: 'Front-end Moderno',
    color: '#61dafb',
    detail:
      'Utilizado na construção de aplicações componentizadas com Vite, como o Projeto Huiós e este próprio portfólio.',
  },
  {
    name: 'CSS',
    icon: SiCss,
    level: 'UI & Responsividade',
    color: '#38bdf8',
    detail:
      'Criação de layouts modernos, responsivos, animações suaves e interfaces focadas na experiência do usuário.',
  },
  {
    name: 'HTML',
    icon: SiHtml5,
    level: 'Semântica & Estrutura',
    color: '#f97316',
    detail:
      'Estruturação semântica e acessível de páginas web, consolidada no técnico e concluída no Curso em Vídeo.',
  },
  {
    name: 'Python',
    icon: SiPython,
    level: 'Em Evolução',
    color: '#60a5fa',
    detail:
      'Atualmente aprofundando estudos em Python pelo Curso em Vídeo para resolver problemas e criar projetos práticos.',
  },
  {
    name: 'IAs',
    icon: FiCpu,
    level: 'IA Generativa & Dev',
    color: '#8ea2ff',
    detail:
      'Experiência prática com GPT, Gemini, Cursor, Antigravity e Claude no fluxo de desenvolvimento, produtividade e estudos em tecnologia.',
  },
  {
    name: 'AWS & ML',
    icon: FiShield,
    level: 'Bootcamp DIO',
    color: '#a78bfa',
    detail:
      'Cursando o bootcamp da DIO em Cibersegurança AWS, explorando segurança em nuvem, Machine Learning e Deep Learning.',
  },
];

function SkillList({ selectedName, onSelect }) {
  return (
    <div className="skills-list">
      {skills.map((skill) => {
        const Icon = skill.icon;
        const isActive = selectedName === skill.name;

        return (
          <button
            type="button"
            className={`skill ${isActive ? 'skill-active' : ''}`}
            key={skill.name}
            onClick={() => onSelect(skill)}
            style={{ '--skill-color': skill.color }}
            aria-pressed={isActive}
          >
            <Icon />
            <span>{skill.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(skills[2]);

  return (
    <section className="skills" id="skills">
      <div className="skills-header">
        <span className="section-eyebrow">TECNOLOGIAS</span>
        <p className="skills-hint">Clique em qualquer tecnologia para ver minha experiência</p>
      </div>

      <div className="skills-carousel">
        <div className="skills-track">
          <SkillList
            selectedName={selectedSkill.name}
            onSelect={setSelectedSkill}
          />
          <SkillList
            selectedName={selectedSkill.name}
            onSelect={setSelectedSkill}
          />
        </div>
      </div>

      <div className="skill-detail-card" key={selectedSkill.name}>
        <div className="skill-detail-icon" style={{ color: selectedSkill.color }}>
          <selectedSkill.icon size={28} />
        </div>
        <div className="skill-detail-content">
          <div className="skill-detail-top">
            <h3>{selectedSkill.name}</h3>
            <span className="skill-level-pill">{selectedSkill.level}</span>
          </div>
          <p>{selectedSkill.detail}</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
