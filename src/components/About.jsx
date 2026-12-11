import { useReveal } from '../hooks/useReveal';

function About() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      className={`about reveal ${isVisible ? 'reveal-visible' : ''}`}
      id="sobre"
      ref={sectionRef}
    >
      <div className="about-container">
        <div className="about-titulo">
          <span>SOBRE MIM</span>
          <h2>Minha trajetória na tecnologia.</h2>
        </div>

        <div className="about-texto">
          <p>
            Minha trajetória na área de tecnologia começou durante o meu ensino
            médio técnico, onde tive a oportunidade de conhecer diferentes áreas
            da computação e descobrir o quanto gosto de criar, resolver
            problemas e aprender novas tecnologias. Durante esse período,
            estudei disciplinas como lógica de programação, linguagem C, Java
            orientado a objetos, HTML, CSS e Bootstrap, além de montagem e
            manutenção de computadores e redes de computadores. Essa formação
            foi fundamental para construir minha base técnica e despertar ainda
            mais meu interesse pelo desenvolvimento de software.
          </p>

          <p>
            Durante o ensino médio, também tive a oportunidade de liderar uma
            Feira de Ciências Técnica, experiência que me permitiu ir além do
            conhecimento técnico e desenvolver habilidades de liderança,
            organização, comunicação e trabalho em equipe. Além disso, participei
            de projetos de engenharia na UFVJM, onde pude entrar em contato com
            diferentes desafios e perceber como a tecnologia pode ser utilizada
            para desenvolver soluções para problemas reais.
          </p>

          <p>
            Paralelamente à minha formação técnica, também investi no
            desenvolvimento do meu inglês. Durante o ensino médio, finalizei meu
            curso de inglês no CNA e realizei a certificação de Cambridge,
            alcançando um nível de proficiência entre B2 e C1, correspondente a
            um nível avançado de inglês. Essa experiência ampliou minha
            capacidade de estudar conteúdos e acompanhar materiais da área de
            tecnologia em inglês.
          </p>

          <p>
            Buscando continuar minha formação, também participei de cursos
            oferecidos pelo Samsung Ocean, com foco em desenvolvimento front-end
            e back-end. Pelo Curso em Vídeo, finalizei o curso de HTML e CSS e
            estou iniciando meus estudos em Python, buscando transformar cada
            novo conhecimento em projetos e experiências práticas.
          </p>

          <p>
            Atualmente, também estou realizando o bootcamp da DIO em
            Cibersegurança AWS, onde venho aprendendo conteúdos como Machine
            Learning e Deep Learning. Além disso, tenho experiência prática no
            uso de ferramentas de Inteligência Artificial — como GPT, Gemini,
            Cursor, Antigravity e Claude — aplicando-as para acelerar estudos,
            resolver problemas e apoiar o desenvolvimento de software.
          </p>

          <p>
            Hoje, como estudante de Engenharia de Software na Unibh, com
            conclusão prevista para dezembro de 2029, quero continuar evoluindo
            na área de tecnologia, aprofundando meus conhecimentos em
            desenvolvimento e construindo projetos que me permitam colocar em
            prática tudo aquilo que venho aprendendo ao longo dessa trajetória.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
