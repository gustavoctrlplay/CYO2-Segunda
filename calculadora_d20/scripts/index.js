const forBase = document.getElementById("forBase")
const forD20 = document.getElementById("forD20")
const forMod = document.getElementById("forMod")
const forTotal = document.getElementById("forTotal")

const desBase = document.getElementById("desBase")
const desD20 = document.getElementById("desD20")
const desMod = document.getElementById("desMod")
const desTotal = document.getElementById("desTotal")

const conBase = document.getElementById("conBase")
const conD20 = document.getElementById("conD20")
const conMod = document.getElementById("conMod")
const conTotal = document.getElementById("conTotal")

const intBase = document.getElementById("intBase")
const intD20 = document.getElementById("intD20")
const intMod = document.getElementById("intMod")
const intTotal = document.getElementById("intTotal")

const sabBase = document.getElementById("sabBase")
const sabD20 = document.getElementById("sabD20")
const sabMod = document.getElementById("sabMod")
const sabTotal = document.getElementById("sabTotal")

const carBase = document.getElementById("carBase")
const carD20 = document.getElementById("carD20")
const carMod = document.getElementById("carMod")
const carTotal = document.getElementById("carTotal")

const calcular = document.getElementById("calcular")
const dado = document.getElementById("dado")
const resetar = document.getElementById("resetar")

function gerarNumeroAleatorio(){
    const numerosAleatorios = []
    for (let i  = 0; i < 6; i++){
        numerosAleatorios[i] = Math.floor(20 * Math.random() + 1)
    }
    return numerosAleatorios
}

function preencherCamposD20(){
    const numerosAleatorios = gerarNumeroAleatorio()

    forD20.value = numerosAleatorios[0]
    desD20.value = numerosAleatorios[1]
    conD20.value = numerosAleatorios[2]
    intD20.value = numerosAleatorios[3]
    sabD20.value = numerosAleatorios[4]
    carD20.value = numerosAleatorios[5]

    modificarStatus(numerosAleatorios)
}

function modificarStatus(numerosAleatorios){
    const numerosD20 = numerosAleatorios

    const mod = []

    for(let i = 0; i < 6; i++){
        let valor = numerosD20[i]
        if (valor > 15) {
            mod[i] = Math.round(1 + (valor / 1.2))
        } else if (valor > 7){
            mod[i] = (0 + (valor /1.2)).toFixed(0)
        } else {
            mod[i] = Math.round(-1 + (valor/1.2))
        }
    }
    forMod.value = mod[0]
    desMod.value = mod[1]
    conMod.value = mod[2]
    intMod.value = mod[3]
    sabMod.value = mod[4]
    carMod.value = mod[5]

}

function calcularNumerosTotais(){
    forTotal.value = Number(forBase.value) + Number(forMod.value)
    desTotal.value = Number(desBase.value) + Number(desMod.value)
    conTotal.value = Number(conBase.value) + Number(conMod.value)
    intTotal.value = Number(intBase.value) + Number(intMod.value)
    sabTotal.value = Number(sabBase.value) + Number(sabMod.value)
    carTotal.value = Number(carBase.value) + Number(carMod.value)
}

function recarregarPagina(){
    window.location.reload(true)
}

calcular.addEventListener("click", () => calcularNumerosTotais())
dado.addEventListener("click", () => preencherCamposD20())
resetar.addEventListener("click", () => recarregarPagina())