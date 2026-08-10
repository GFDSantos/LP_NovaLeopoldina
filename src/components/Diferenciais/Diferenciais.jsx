import "./Diferenciais.css";
import empreendimento from "../../data/empreendimento";

function Diferenciais() {
  return (
    <section className="diferenciais">

      <div className="diferenciais-container">

        <h2>
          Por que escolher o {empreendimento.nome}?
        </h2>

        <div className="diferenciais-grid">

          {empreendimento.diferenciais.map((item, index) => (

            <div
              key={index}
              className="diferencial-card"
            >
              {item}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Diferenciais;