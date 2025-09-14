let prompt = require("prompt-sync")();

let hoteis = [];
let reservas = [];
let contadorHoteis = 1;
let contadorReservas = 1;

function adicionarHotel(nomeHotel, cidadeHotel, quartosTotais) {
  let hotel = {
    idHotel: contadorHoteis++,
    nomeHotel: nomeHotel,
    cidadeHotel: cidadeHotel,
    quartosTotais: quartosTotais,
    quartosDisponiveis: quartosTotais,
  };
  hoteis.push(hotel);
  console.log("Hotel adicionado com sucesso!", hotel);
}

function buscarHoteis(cidadeBusca) {
  let encontrados = [];
  const cidadeFormatada = cidadeBusca.toLowerCase();

  for (let hotel of hoteis) {
    if (hotel.cidadeHotel.toLowerCase() === cidadeFormatada) {
      encontrados.push(hotel);
    }
  }

  if (encontrados.length === 0) {
    console.log(`Nenhum hotel encontrado na cidade de ${cidadeBusca}.`);
    return [];
  }
  let disponiveis = encontrados.filter(hotel => hotel.quartosDisponiveis > 0);
  
  if (disponiveis.length === 0) {
    console.log(`Não há quartos disponíveis nos hotéis de ${cidadeBusca}.`);
    return [];
  }
  
  console.log("Hotéis disponíveis na cidade:");
  return disponiveis;
}

function fazerReserva(idHotel, nomeCliente) {
  let hotel = hoteis.find((x) => x.idHotel === idHotel);

  if (!hotel) {
    console.log("Hotel não encontrado");
    return;
  } 
  
  if (hotel.quartosDisponiveis === 0) {
    console.log("Este hotel não tem quartos disponíveis");
    return;
  }
  
  hotel.quartosDisponiveis--;
  let reserva = {
    idReserva: contadorReservas++,
    idHotel: idHotel,
    nomeCliente: nomeCliente,
  };
  reservas.push(reserva);
  console.log(`Reserva de ID ${reserva.idReserva} feita com sucesso no ${hotel.nomeHotel}`);
}

function cancelarReserva(idReserva) {
  const indiceReserva = reservas.findIndex(reserva => reserva.idReserva === idReserva);

  if (indiceReserva === -1) {
    console.log(`Reserva de ID ${idReserva} não encontrada`);
    return;
  }
  
  const reserva = reservas[indiceReserva];
  const hotel = hoteis.find(x => x.idHotel === reserva.idHotel);
  
  if (hotel) {
    hotel.quartosDisponiveis++;
    console.log(`Reserva de ID ${idReserva} cancelada com sucesso. Quartos disponíveis no ${hotel.nomeHotel}: ${hotel.quartosDisponiveis}`);
  }
  
  reservas.splice(indiceReserva, 1);
}

function listarReservas() {
  if (reservas.length === 0) {
    console.log("Nenhuma reserva encontrada");
    return;
  }
  
  let lista = [];

  reservas.forEach(reserva => {
    let hotel = hoteis.find(x => x.idHotel === reserva.idHotel);
    if (hotel) {
      lista.push({
        Reserva: reserva.idReserva,
        Cliente: reserva.nomeCliente,
        Hotel: hotel.nomeHotel,
        Cidade: hotel.cidadeHotel,
      });
    }
  });

  console.log("--- Todas as Reservas ---");
  console.log(lista);
}

let rodando = true;

while (rodando) {
  let menu = Number(prompt(
    "\nBem-vindo ao Reserva Fácil! Digite um número para continuar:\n1-Adicionar hotel\n2-Buscar hotéis por cidade\n3-Fazer reserva\n4-Cancelar reserva\n5-Ver todas as reservas\n6-Ver todos os hotéis\n7-Sair\nOpção: "
  ));

  switch (menu) {
    case 1: {
      let nomeHotel = prompt("Digite o nome do hotel: ");
      let cidadeHotel = prompt("Digite a cidade onde está localizado: ");
      let quartosTotais = Number(prompt("Informe a quantidade total de quartos: "));
      adicionarHotel(nomeHotel, cidadeHotel, quartosTotais);
      break;
    }
    case 2: {
      let cidadeBusca = prompt("Informe a cidade: ");
      let encontrados = buscarHoteis(cidadeBusca);
      console.log(encontrados);
      break;
    }
    case 3: {
      let idHotel = Number(prompt("Informe o id do hotel: "));
      let nomeCliente = prompt("Informe o nome do hóspede: ");
      fazerReserva(idHotel, nomeCliente);
      break;
    }
    case 4: {
      let idReserva = Number(prompt("Informe o id da reserva: "));
      cancelarReserva(idReserva);
      break;
    }
    case 5: {
      listarReservas();
      break;
    }
    case 6: {
      console.log("--- Lista de Hoteis ---");
      console.log(hoteis);
      break;
    }
    case 7: {
      console.log("Saindo do sistema. Até mais!");
      rodando = false;
      break;
    }
    default:
      console.log("Opção inválida. Por favor, escolha um número de 1 a 7.");
      break;
  }
}