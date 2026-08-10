import "./Localizacao.css";
import empreendimento from "../../data/empreendimento";

const Localizacao = () => {
  return (
    <section className="localizacao">
      <div className="localizacao-container">

        {/* CABEÇALHO */}

        <div className="localizacao-header">
          <span className="localizacao-tag">
            LOCALIZAÇÃO
          </span>
          <h2>
            Localização privilegiada
          </h2>
          <p>
            Tenha tudo que precisa por perto.
            Mobilidade, serviços, lazer e conveniência
            para facilitar o seu dia a dia.
          </p>
        </div>

        {/* PONTOS PRÓXIMOS */}
        <div className="pontos-proximos">
          <h3>
            Tudo mais perto de você
          </h3>
          <div className="pontos-grid">
            {empreendimento.localizacaoDetalhada.pontosProximos.map(
              (ponto, index) => (
                <div
                  className="ponto-item"
                  key={index}
                >
                  <span className="ponto-icon">
                    ✓
                  </span>
                  <span>
                    {ponto}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
        {/* IMAGENS */}
        <div className="localizacao-imagens">
          {empreendimento.localizacaoDetalhada.imagens.map(
            (imagem, index) => (
              <div
                className="localizacao-imagem"
                key={index}
              >
                <img
                  src={imagem}
                  alt={`Localização do ${empreendimento.nome}`}
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Localizacao;