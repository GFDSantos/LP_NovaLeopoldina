import logoCury from "../assets/images/logos/logo_cury.png";
import logoEmpreendimento from "../assets/images/logos/logonovaleopoldina.png";
import heroImagem from "../assets/images/hero/perspectivanovaleopoldina.png";
import sobreImagem from "../assets/images/sobre/aberturanovaleopoldina.png";
import historiaImagem from "../assets/images/sobre/historia1novaleopoldina.png";
import coworking from "../assets/images/galeria/cowokernovaleopoldina.png";
import lavanderia from "../assets/images/galeria/lavanderianovaleopoldina.png";
import lazerKids from "../assets/images/galeria/lazerinternokids.png";
import perspectiva from "../assets/images/galeria/perspectivanovaleopoldina.png";
import portaria from "../assets/images/galeria/portarianovaleopoldina.png";
import salaoFestas from "../assets/images/galeria/salaofestas1novaleopoldina.png";
import churrasqueira from "../assets/images/lazer/churras1novaleopoldina.png";
import piscina from "../assets/images/lazer/piscinanovaleopoldina.png";
import resumoLazer from "../assets/images/lazer/resumoitenslazernovaleopoldina.png";
import salaJogos from "../assets/images/lazer/salajogosnovaleopoldina.png";
import salaoJogosAdulto from "../assets/images/lazer/salaojogosadultonovaleopoldina.png";
import entorno from "../assets/images/localizacao/entornonovaleopoldina.png";
import vistaAerea from "../assets/images/localizacao/vistaaereanovaleopoldina.png";
import planta2Quartos1 from "../assets/images/plantas/sala2qtos1novaleopoldina.png";
import planta2Quartos2 from "../assets/images/plantas/sala2qtos2novaleopoldina.png";
import planta1Quarto from "../assets/images/plantas/salaqtonovaleopoldina.png";

const empreendimento = {

  /* =========================
     IDENTIFICAÇÃO
  ========================= */
  nome: "Nova Leopoldina",
  construtora: "Cury",

  /* =========================
     LOGOS
  ========================= */
  logos: {
    cury: logoCury,
    empreendimento: logoEmpreendimento,
  },

  /* =========================
     LOCALIZAÇÃO
  ========================= */
  localizacao: {
    bairro: "Ramos",
    cidade: "Rio de Janeiro",
  },

  /* =========================
     HERO
  ========================= */
  hero: {
    badge: "1 e 2 quartos com varanda",
    titulo:
      "O próximo destino de quem sabe onde quer chegar",
    subtitulo:
      "Um novo endereço que retoma o movimento iniciado nos trilhos, levando Ramos para o próximo destino.",
    imagem: heroImagem,
  },

  /* =========================
     SOBRE O EMPREENDIMENTO
  ========================= */
  sobre: {

    titulo:
      "O próximo destino de quem sabe onde quer chegar",

    texto:
      "O Nova Leopoldina nasce em Ramos, um dos bairros tradicionais da Zona Norte do Rio de Janeiro, marcado pela história, pelo movimento e pela conexão com diferentes pontos da cidade. Entre a Avenida Brasil e a estação, tudo se conecta.",

    imagem: sobreImagem,

    historiaImagem: historiaImagem,
  },

  /* =========================
     DIFERENCIAIS
  ========================= */

  diferenciais: [
    "1 e 2 quartos com varanda",
    "2 blocos",
    "1.266 unidades",
    "Terreno de 8.776 m²",
    "Térreo + 17 pavimentos",
    "Áreas comuns entregues equipadas e decoradas",
    "1.270 vagas para bicicletas",
  ],

  /* =========================
     COMODIDADES
  ========================= */

  comodidades: [
    "Portaria",
    "Hall social",
    "Lavanderia",
    "Mercadinho",
    "Sport Bar",
    "Sala Games",
    "Brinquedoteca",
    "Coworking",
    "Pet Care",
    "Fitness",
    "Salão de Festas",
    "Churrasqueira",
  ],

  /* =========================
     GALERIA
  ========================= */

  galeria: [
    perspectiva,
    portaria,
    salaoFestas,
    coworking,
    lavanderia,
    lazerKids,
  ],

  /* =========================
     ÁREA DE LAZER
  ========================= */

  lazer: {
    tag: "ÁREA DE LAZER",
    titulo:
      "Lazer pensado para todas as idades",
    texto:
      "O Nova Leopoldina oferece espaços planejados para proporcionar conforto, bem-estar e momentos de convivência para toda a família.",

    itens: [
      {
        nome: "Área de Lazer",
        imagem: resumoLazer,
      },
      {
        nome: "Piscina adulto e infantil",
        imagem: piscina,
      },
      {
        nome: "Churrasqueira",
        imagem: churrasqueira,
      },
      {
        nome: "Sala de Jogos",
        imagem: salaJogos,
      },

      {
        nome: "Sala de Jogos Adulto",
        imagem: salaoJogosAdulto,
      },

      

      {
        nome: "Brinquedoteca",
        imagem: lazerKids,
      },

    ],
  },
  /* =========================
     PLANTAS
  ========================= */

  plantas: [
    {
      nome: "1 quarto",
      imagem: planta1Quarto,
    },

    {
      nome: "2 quartos",
      imagem: planta2Quartos1,
    },

    {
      nome: "2 quartos",
      imagem: planta2Quartos2,
    },

  ],


  /* =========================
     LOCALIZAÇÃO DETALHADA
  ========================= */

  localizacaoDetalhada: {
    endereco: "",
    pontosProximos: [
      "Avenida Brasil",
      "SESC Ramos",
      "UFRJ",
      "Supermercado Guanabara",
      "UNISUAM",
      "Estação BRT Rubens Vaz",
      "Shopping Nova América",
      "Linha Amarela",
      "Engenhão",
      "Dom Atacadista",
    ],

    imagens: [
      entorno,
      vistaAerea,
    ],
  },
  /* =========================
     CONTATO
  ========================= */
  contato: {
    whatsapp: "5521972973535",

  },
};

export default empreendimento;

