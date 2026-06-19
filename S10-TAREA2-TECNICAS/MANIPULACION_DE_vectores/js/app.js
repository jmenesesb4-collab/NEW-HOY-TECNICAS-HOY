// Obtiene los elementos HTML necesarios para trabajar con el vector
const selectDimension = document.getElementById('select-dimension-arreglo')
const btnCargarVector = document.getElementById('btn-cargar-vector')
const btnVaciarVector = document.getElementById('btn-vaciar-vector')
const tableTbody = document.querySelector('#id-table-vector-numerico > tbody')
const txtRespuesta = document.getElementById('id-txt-respuesta')
const selectOrden = document.getElementById('select-orden')

const btnNumeroMayor = document.getElementById('btn-numero-mayor')
const btnNumeroMenor = document.getElementById('btn-numero-menor')
const btnSumarValores = document.getElementById('btn-sumar-valores')
const btnProductoVector = document.getElementById('btn-producto-vector')
const btnCalcularModa = document.getElementById('btn-calcular-moda')
const btnCalcularMedia = document.getElementById('btn-calcular-media')
const btnCalcularMediana = document.getElementById('btn-calcular-mediana')
const btnOrdenarBurbuja = document.getElementById('btn-ordenar-burbuja')
const btnOrdenarSeleccion = document.getElementById('btn-ordenar-seleccion')

const NUM_MAXIMO_RANDOM = 1000
let vector = []

btnCargarVector.addEventListener('click', function (e) {
    const dimension = selectDimension.value
    
    vaciarVector()
    
    cargarVector(dimension)
    presentarVector()
})


btnVaciarVector.addEventListener('click', function () {
    vaciarVector()
    tableTbody.innerHTML = '<tr><td>0</td></tr><tr><td>0</td></tr>'
    txtRespuesta.value = 'Vector vaciado'
})


btnNumeroMayor.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : obtenerNumeroMayor(vector)
})


btnNumeroMenor.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : obtenerNumeroMenor(vector)
})


btnSumarValores.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : 'Suma Total: ' + calcularSuma(vector)
})


btnProductoVector.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : 'Producto Total: ' + calcularProducto(vector)
})


btnCalcularMedia.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : 'Media: ' + calcularMedia(vector)
})


btnCalcularMediana.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : 'Mediana: ' + calcularMediana(vector)
})


btnCalcularModa.addEventListener('click', function () {
    txtRespuesta.value = vector.length === 0 ? 'Error: El vector esta vacio' : calcularModa(vector)
})


btnOrdenarBurbuja.addEventListener('click', function () {
    vector = ordenarBurbuja(vector, selectOrden.value)
    presentarVector()
})


btnOrdenarSeleccion.addEventListener('click', function () {
    vector = ordenarSeleccion(vector, selectOrden.value)
    presentarVector()
})



function obtenerNumeroMayor(arreglo) {
    let mayor = arreglo[0]
    let pos = 0
    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i] > mayor) {
            mayor = arreglo[i]
            pos = i
        }
    }
    return 'Valor Maximo: ' + mayor + ' (encontrado en posicion ' + pos + ')'
}


function obtenerNumeroMenor(arreglo) {
    let menor = arreglo[0]
    let pos = 0
    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i] < menor) {
            menor = arreglo[i]
            pos = i
        }
    }
    return 'Valor Minimo: ' + menor + ' (encontrado en posicion ' + pos + ')'
}


function calcularSuma(arreglo) {
    let suma = 0
    for (let i = 0; i < arreglo.length; i++) {
        suma += arreglo[i]
    }
    return suma
}


function calcularProducto(arreglo) {
    let producto = 1
    for (let i = 0; i < arreglo.length; i++) {
        producto *= arreglo[i]
    }
    return producto
}


function calcularMedia(arreglo) {
    let suma = 0
    for (let i = 0; i < arreglo.length; i++) {
        suma += arreglo[i]
    }
    return (suma / arreglo.length).toFixed(2)
}


function calcularMediana(arreglo) {
    let copia = []
    for (let i = 0; i < arreglo.length; i++) {
        copia[i] = arreglo[i]
    }
    for (let i = 0; i < copia.length - 1; i++) {
        for (let j = 0; j < copia.length - 1 - i; j++) {
            if (copia[j] > copia[j + 1]) {
                let temp = copia[j]
                copia[j] = copia[j + 1]
                copia[j + 1] = temp
            }
        }
    }
    let mitad = Math.floor(copia.length / 2)
    if (copia.length % 2 === 0) {
        return (copia[mitad - 1] + copia[mitad]) / 2
    } else {
        return copia[mitad]
    }
}


function calcularModa(arreglo) {
    let maxRepeticiones = 0
    let moda = arreglo[0]
    for (let i = 0; i < arreglo.length; i++) {
        let repeticiones = 0
        for (let j = 0; j < arreglo.length; j++) {
            if (arreglo[i] === arreglo[j]) {
                repeticiones++
            }
        }
        if (repeticiones > maxRepeticiones) {
            maxRepeticiones = repeticiones
            moda = arreglo[i]
        }
    }
    if (maxRepeticiones <= 1) {
        return 'Moda: No hay elementos repetidos'
    } else {
        return 'Moda: ' + moda + ' (se repite ' + maxRepeticiones + ' veces)'
    }
}


function ordenarBurbuja(arreglo, orden) {
    if (arreglo.length === 0) {
        txtRespuesta.value = 'Error: El vector esta vacio'
        return arreglo
    }
    for (let i = 0; i < arreglo.length - 1; i++) {
        for (let j = 0; j < arreglo.length - 1 - i; j++) {
            if (orden === 'ASC') {
                if (arreglo[j] > arreglo[j + 1]) {
                    let temp = arreglo[j]
                    arreglo[j] = arreglo[j + 1]
                    arreglo[j + 1] = temp
                }
            } else {
                if (arreglo[j] < arreglo[j + 1]) {
                    let temp = arreglo[j]
                    arreglo[j] = arreglo[j + 1]
                    arreglo[j + 1] = temp
                }
            }
        }
    }
    txtRespuesta.value = 'Ordenado por Burbuja de forma ' + orden
    return arreglo
}


function ordenarSeleccion(arreglo, orden) {
    if (arreglo.length === 0) {
        txtRespuesta.value = 'Error: El vector esta vacio'
        return arreglo
    }
    for (let i = 0; i < arreglo.length - 1; i++) {
        let indiceObjetivo = i
        for (let j = i + 1; j < arreglo.length; j++) {
            if (orden === 'ASC') {
                if (arreglo[j] < arreglo[indiceObjetivo]) {
                    indiceObjetivo = j
                }
            } else {
                if (arreglo[j] > arreglo[indiceObjetivo]) {
                    indiceObjetivo = j
                }
            }
        }
        let temp = indiceObjetivo
        let valorTemp = arreglo[temp]
        arreglo[temp] = arreglo[i]
        arreglo[i] = valorTemp
    }
    txtRespuesta.value = 'Ordenado por Seleccion de forma ' + orden
    return arreglo
}


function cargarVector(dimension) {
    for (let i = 0; i < dimension; i++) {
        const numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
        vector[i] = numero
    }
}


function vaciarVector() {
    vector = []
}

function presentarVector() {
    let contador = 0
    let str = ''
    while (contador < 2) {
        str += '<tr>'
        for (let i = 0; i < vector.length; i++) {
            if (contador === 0) {
                str += '<td>' + i + '</td>'
            } else {
                str += '<td bgcolor="#00ff40">' + vector[i] + '</td>'
            }
        }
        str += '</tr>'
        contador++
    }
    tableTbody.innerHTML = str
}
