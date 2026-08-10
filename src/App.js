import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SobreEmpreendimento from "./components/SobreEmpreendimento/SobreEmpreendimento";
import Diferenciais from "./components/Diferenciais/Diferenciais";
import Galeria from "./components/Galeria/Galeria";
import Plantas from "./components/Plantas/Plantas";
import Localizacao from "./components/Localizacao/Localizacao";
import Lazer from "./components/Lazer/Lazer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import Footer from "./components/Footer/Footer";
import Formulario from "./components/Formulario/Formulario";
import SimuFormulario from "./components/SimuFormulario/SimuFormulario";

function App() {
  const [formularioAberto, setFormularioAberto] =
    useState(false);

  const [simulacaoAberta, setSimulacaoAberta] =
    useState(false);
  return (
    <>
      <Navbar
        abrirFormulario={() =>
          setFormularioAberto(true)
        }
        abrirSimulacao={() =>
          setSimulacaoAberta(true)
        }
      />
      <Formulario
        aberto={formularioAberto}
        fecharFormulario={() =>
          setFormularioAberto(false)
        }
      />
      <SimuFormulario
        aberto={simulacaoAberta}
        fecharFormulario={() =>
          setSimulacaoAberta(false)
        }
      />
      <Hero
        abrirFormulario={() =>
          setFormularioAberto(true)
        }
      />
      <SobreEmpreendimento />
      <Lazer />
      <Diferenciais />
      <Galeria />
      <Plantas />
      <Localizacao />
      <WhatsAppButton />
      <Footer />
    </>
  );
}

export default App;