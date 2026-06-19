const selectDimension = document.getElementById("id-selec-dimension")
const tabla = document.querySelector("#id-tabla-vector-numerico> tbody")
const btncargarVector = document.getElementById("id-btn-cargar-vector")
const btnvaciarVector = document.getElementById("id-btn-vaciar-vector")
const btnNumeroMayor = document.getElementById("id-btn-numero-mayor")
const btnNumeroMenor = document.getElementById("id-btn-numero-menor")
const btnSumadevalores = document.getElementById("id-btn-suma-valores")
const btnProductodevalores = document.getElementById("id-btn-producto-valores")
const btnCalcularModa = document.getElementById("id-btn-moda")
const btnCalcularMedia = document.getElementById("id-btn-media")
const btnCalcularMediana = document.getElementById("id-btn-mediana")
const txtRespuesta = document.getElementById("id-txt-resultado")

const NUM_MAXIMO_RANDOM = 1000

let vector = []

btncargarVector.addEventListener('click', function (e){
    const dimension = selectDimension.value 
    vaciarVector()
    cargarVector(dimension)
    presentarVector()
})

btnvaciarVector.addEventListener('click', function(e){
    vaciarVector()
    tabla.innerHTML = '<tr><td>0</td><tr><td>0</td></tr>'
    txtRespuesta.value = 'vector vaciado'
})


btnNumeroMayor.addEventListener('click',  function(e){
    txtRespuesta.value = numeromayor(vector)
})

btnNumeroMenor.addEventListener('click', function(e){
    txtRespuesta.value = numeromenor(vector)
})

btnSumadevalores.addEventListener('click', function(e){
    txtRespuesta.value = sumadevalores(vector)
})

btnProductodevalores.addEventListener('click', function(e){
    txtRespuesta.value = productodevalores(vector)
})

function vaciarVector(){
    vector = []
}


function cargarVector(dimension){
    for(let i = 0; i < dimension ; i++){
       const numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
       vector[i] = numero
    }
}

function presentarVector(){
    let contador = 0
    let srt = ''
    while(contador < 2){
        srt += '<tr>'
        for(let i = 0; i < vector.length ; i++){
            if(contador === 0 ){
                srt += '<td>' + i + '</td>'
            }else{
                srt += '<td bgcolor="#00ff40">' + vector[i] + '</td>'
            }
        }
        srt += '</tr>'
        contador++
    
    }
    tabla.innerHTML = srt
}

function numeromayor(vector){
let mayor = vector[0]
let posicion= 0
for(let i = 1 ; i <vector.length; i++){
    if(vector[i] > mayor){
        mayor = vector[i]
        posicion = i
    }
}
return 'Valor maximo encontrado; ' + mayor + ' en la posicion ; ' + posicion
}

function numeromenor(vector){
    let menor = vector[0]
    let posmenor = 0
    for(let i = 1 ; i < vector.length; i++ ){
        if(vector[i] < menor){
            menor = vector[i]
            posmenor = i 
        }
    }
    return 'Valor minimo encontrado ; ' + menor + ' en la posicion ; ' + posmenor
}


function sumadevalores(vector){
    let suma = 0 
    for( let i = 0;  i < vector.length; i++){
        suma += vector[i]
    }
    return 'suma total de valores  ;' + suma 
}

function productodevalores(vector){
    let producto = 1
    for(let i = 0; i < vector.length; i++){
        producto *= vector[i]
    }
    return 'el producto total de los valores es ; ' + producto
}