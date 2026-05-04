// PROJETO - Simulador de Cartão de Sócio-Torcedor

// o sistema verifica se o torcedor está no estagio

const torcedor = {
    nome: "Julianne",
    idade: 19,
    ingresso: {
        confronto: "Flamengo x Juventude",
        dia: "26 / 10 / 2024",
        estadio: "Maracanã"
    }
}

const verificacao = {
    id: "foto",
    identidade: {
        nome: "Julianne",
        cpf: "123456789",
        rg: "789101112",
        endereco: "rua 123"
    }
}


function verificarEntrada() {
    if (torcedor.nome == verificacao.identidade.nome) {
        console.log(`Bem-vindo, ${torcedor.nome}! Acesso liberado ao Maracanã.`)
    } else {
        console.log("Usuário nao identificado.")
    }
}

verificarEntrada()
console.log(torcedor)
