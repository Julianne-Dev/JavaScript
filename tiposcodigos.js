/*
"textos com aspas duplas"
'textos com aspas simples'
`textos com crases`*/


/*nao pode ter a mesma constante varias vezes
exemplo  :
const text 1 : flamengo 
const text 2 : libertadores
const text 3: lima 
*/


const myAge = 19
const myString = `minha idade é ${myAge}`
console.log (myString)

const time= "clube de regatas do flamengo"
const titulo= "penta"
const final = `o ${time} vai ganhar o ${titulo} em 2026.`
console.log(final)

const nome= "Julianne"
const profissao= "programmer,"
const resultado= `A ${nome} ja é uma ${profissao}`
console.log(resultado)

/*NUMBERS- numeros
podemos realizar operações matematicas */

const soma= 100 + 20
console.log (soma)  /*isso é uma operação matemática */

const divisao= "3200 / 25"
console.log(divisao) /* isso nao sera uma operação matematica, porque o numero foi colocado dentro da string*/

const idade = 14
if (idade >=18) {
    console.log("pode dirigir!")
} else {
    console.log("nao pode dirigir!");
}


const nome ="felippe"
const profissao ="engenheiro"
console.log(`O ${nome} é ${profissao}`)

/*aqui o erro foi a const declarada incorretamente. porque:
no exemplo acima eu tinha feito com a const, e a const só pode ser declarada
uma vez. 
entao para nao dar erro, poderia  ter usado a let , que pode sempre estar mudando ou repetir quando for necessario > 
mas é de boa pratica usar SEMPRE A CONST para um valor fixo que vai ser usado do começo ao fim e nao vai mudar
se for necessario criar uma outra variavel, usa a let.

a const tende a ser mais "segura" porque sabe que vai ser o mesmo valor do começo ao fim
a let, tende a ser menos segura porque é um valor que pode sempre estar mudando*/