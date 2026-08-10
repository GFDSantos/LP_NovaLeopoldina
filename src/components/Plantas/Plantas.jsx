import "./Plantas.css";
import empreendimento from "../../data/empreendimento";
import { useState } from "react";

function Plantas() {
  const [imagemAtiva, setImagemAtiva] = useState(null);

  return (
    <section className="plantas">

      <div className="plantas-header">

        <span className="plantas-tag">
          PLANTAS
        </span>

        <h2>
          Escolha o espaço ideal para você
        </h2>

        <p className="plantas-texto">
          Conheça as opções de plantas do {empreendimento.nome}
          e encontre o espaço que combina com o seu momento de vida.
        </p>

      </div>


      <div className="plantas-grid">

        {empreendimento.plantas.map((planta, index) => (

          <div
            className="planta-card"
            key={index}
            onClick={() => setImagemAtiva(planta)}
          >

            <div className="planta-imagem">

              <img
                src={planta.imagem}
                alt={`Planta ${planta.nome}`}
              />

            </div>

            <div className="planta-info">

              <h3>
                {planta.nome}
              </h3>

              <span>
                Clique para ampliar
              </span>

            </div>

          </div>

        ))}

      </div>


      {/* MODAL */}

      {imagemAtiva && (

        <div
          className="modal-overlay"
          onClick={() => setImagemAtiva(null)}
        >

          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setImagemAtiva(null)}
              aria-label="Fechar"
            >
              ×
            </button>

            <img
              src={imagemAtiva.imagem}
              alt={`Planta ${imagemAtiva.nome}`}
            />

            <h3>
              {imagemAtiva.nome}
            </h3>

          </div>

        </div>

      )}

    </section>
  );
}

export default Plantas;

