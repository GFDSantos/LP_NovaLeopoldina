import "./Lazer.css";
import empreendimento from "../../data/empreendimento";

function Lazer() {
  return (
    <section className="lazer">

      <div className="lazer-header">

        <span className="lazer-tag">
          {empreendimento.lazer.tag}
        </span>

        <h2>
          {empreendimento.lazer.titulo}
        </h2>

        <p className="lazer-texto">
          {empreendimento.lazer.texto}
        </p>

      </div>

      <div className="lazer-grid">

        {empreendimento.lazer.itens.map((item) => (
          <article
            className="lazer-card"
            key={item.nome}
          >

            <img
              src={item.imagem}
              alt={item.nome}
            />

            <div className="lazer-card-info">
              <h3>
                {item.nome}
              </h3>
            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Lazer;
