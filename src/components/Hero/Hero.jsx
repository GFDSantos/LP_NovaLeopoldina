import "./Hero.css";
import empreendimento from "../../data/empreendimento";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-badge">
          {empreendimento.hero.badge}
        </p>

        <h1>
          {empreendimento.hero.titulo}
        </h1>

        <h2>
          {empreendimento.nome}
        </h2>

        <p>
          {empreendimento.hero.subtitulo}
        </p>

      </div>

      <div className="hero-image">

        <img
          src={empreendimento.hero.imagem}
          alt={empreendimento.nome}
        />

      </div>

    </section>
  );
}

export default Hero;