/*OBJETOS TEM PROPRIEDADES, E PODEMOS AGRUPAR
INFORMAÇÔES DENTRO DE UM OBJETO */

/*const name = "Juliannne"
const age = 19
const adress = "rua maracana, 123"
essa é a forma mais trabalhosa*/

/*forma simples:*/
const julianne = {
    name: "julianne",
    age: 19,
    profession: "programmer",
    adress: {
        country: "Brasil",
        city: "Rio de Janeiro",
        number: 4
    }
}

julianne.adress.city= "João Pessoa"
console.log(julianne)
/*uma constante nome com todas as informaçoes de uma pessoa*/
/*podemos adicionar um objeto DENTRO de um objeto:*/

const carro = {
    marca: "Jeep",
    ano: 2025,
    modelo: "Compass",
    especificacoes: {
        cor: "cinza",
        automatico: true,
        motor: 1.6,
    }
}

carro.especificacoes.motor= 1.1
console.log(`O ${carro} ${marca} irá lancar uma nova cor em 2026.` )

/* o jeito certo de mostrar a nova cor e o modelo é: 
console.log(`o ${carro.marca} ${carro.modelo} irá lancar uma nova cor em 2026.`)*/

