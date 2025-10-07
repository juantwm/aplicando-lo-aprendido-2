import {preguntar} from './io.js';
import { crearTarea, listaDeTareas, pendiente, enCurso, terminada, facil, medio, dificil, cancelada} from './tarea.js';

export async function agregarTarea() {
    
    console.log(`Estas creando una nueva tarea.`);


    let titulo = await preguntar("1.Ingrese el titulo:");
    while (titulo.length <= 0) {
        console.log("ERROR. Debe ingresar al menos un caracter. Vuelva a intentarlo: \n");
        titulo = await preguntar("1.Ingrese el titulo:");
    }

    let descripcion = await preguntar("2. Ingrese la descripcion:");
    while (descripcion.length <= 0) {
        console.log("ERROR. Debe ingresar al menos un caracter. Vuelva a intentarlo: \n");
        descripcion = await preguntar("2. Ingrese la descripcion:");
    }

    let estado = await seleccionarEstado();

    let dificultad = await seleccionarDificultad();

    let vencimiento = await preguntar("Fecha de vencimiento DD/MM/AAAA: ");

    let fechaCreacion = new Date().toLocaleDateString();

    listaDeTareas.push(crearTarea(titulo, descripcion, estado, vencimiento, dificultad, fechaCreacion));
    console.log('¡✅ Datos guardados!.');
    
}

export async function seleccionarDificultad() {
    
    let opcion = parseInt(await preguntar("Dificultad [1] Fácil [2] Medio [3] Difícil:"), 10);

    while (Number.isNaN(opcion) || opcion < 1 || opcion > 3) {
        console.log("ERROR. Opcion incorrecta! Vuelva a intentarlo:");
        // mejor volver a pedir con prompt claro
        opcion = parseInt(await preguntar("Dificultad [1] Fácil [2] Medio [3] Difícil:"), 10);
    }

    switch (opcion) {
        case 1: return facil;
        case 2: return medio;
        case 3: return dificil;
        default: return facil;
    }
}

export async function seleccionarEstado()
{
    let opcion = parseInt(await preguntar("Estado ([1] Pendiente / [2] En curso / [3] Terminada / [4] Cancelada):"), 10);
    
        while(Number.isNaN(opcion) || opcion <1 || opcion>4)
        {
            console.log("ERROR. Opcion incorrecta! Vuelva a intentarlo: \n");
            opcion = parseInt(await preguntar("Estado ([1] Pendiente / [2] En curso / [3] Terminada / [4] Cancelada):"), 10);
        }

        switch(opcion)
        {
            case 1:
                return pendiente;
            case 2:
                return enCurso;
            case 3:
                return terminada;
            case 4:
                return cancelada;

            default: return pendiente;
        }
}