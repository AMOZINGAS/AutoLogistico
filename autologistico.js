function distanciaMinimaTotal(vehiculos, estaciones) {
  
    //ordenamos los arreglos en orden ascendente para que la agrupacion o asignacion
    //de estaciones sea mas eficiente y rapida
    vehiculos.sort((a, b) => a - b);
    estaciones.sort((a, b) => a - b);

    // recorremos el arreglo de vehiculos de forma que cada que un auto se mueva
    //sume al total 1 movimiento
    let total = 0;
    for (let i = 0; i < vehiculos.length; i++) {
        //calcula el numeor de movimiento que debe hacer un auto para llegar 
        // a la estacion mas sercana
        total += Math.abs(vehiculos[i] - estaciones[i]);
    }

    return total;

}

const vehiculos = [2, 6, 9];
const estaciones = [3, 8, 5];

console.log(distanciaMinimaTotal(vehiculos, estaciones)); // 👉 3
