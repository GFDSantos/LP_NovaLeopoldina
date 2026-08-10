import "./SobreEmpreendimento.css";
import empreendimento from "../../data/empreendimento";

function SobreEmpreendimento() {
  return (
    <section className="sobre-empreendimento">

      <div className="sobre-texto">

        <span className="sobre-tag">
          SOBRE O EMPREENDIMENTO
        </span>

        <h2>
          {empreendimento.sobre.titulo}
        </h2>

        <p>
          {empreendimento.sobre.texto}
        </p>

      </div>

      <div className="sobre-imagem">

        <img
          src={empreendimento.sobre.imagem}
          alt={empreendimento.nome}
        />

      </div>

    </section>
  );
}

export default SobreEmpreendimento;