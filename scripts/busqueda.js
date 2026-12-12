// BUSCADOR Y SCROLL INFINITO, Guarda el estado de la búsqueda

import { buscarPeliculas } from "./api.js";
import { maquetarPeliculas, mostrarMensaje, limpiarContenedor } from "./tarjetas.js";
import { obtenerFavoritos } from "./favoritos.js";

const btnFavoritas = document.getElementById("btnFavoritas");
let modoFavoritas = false;

const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");
const selectTipo = document.getElementById("selectTipo");

// --- Estado de la búsqueda actual ---
let busquedaActual = "";
let tipoActual = "movie";
let paginaActual = 1;     // proxima página que hay que pedir
let hayMas = false;       // quedan resultados por cargar?
let cargando = false;     // hay una petición en curso?
let controladorActual = null;
let temporizadorBusqueda;

function mostrarFavoritos(){
    if(controladorActual){
        controladorActual.abort(); //cancelamos busqueda en curso
    }

    cargando = false;
    hayMas = false;
    limpiarContenedor();

    const listaFavoritos = obtenerFavoritos();

    maquetarPeliculas(listaFavoritos);
}

//Empieza una busqueda desde cero
function nuevaBusqueda(texto){
    modoFavoritas = false;
    btnFavoritas.classList.remove("activo");

    if(controladorActual){
        controladorActual.abort(); //cancela la petición de la búsqueda anterior
    }

    busquedaActual = texto;
    tipoActual = selectTipo.value;
    paginaActual = 1;
    hayMas = texto.length > 0;
    cargando = false;
    limpiarContenedor();

    if(hayMas){
        cargarPeliculas();
    }
}

// Pide la página que toca y la añade debajo de lo que ya hay (SCROLL INFINITO)
async function cargarPeliculas(){
    if(cargando || !hayMas) return;
    
    cargando = true;
    const controlador = new AbortController();
    controladorActual = controlador;

    let datos;
    try{
        datos = await buscarPeliculas(busquedaActual, tipoActual, paginaActual, controlador.signal);
    }
    catch(error){
        if(error.name === "AbortError") return; 

        console.error("Error al conectar con la API", error);
        cargando = false;
        if(paginaActual === 1){
            mostrarMensaje("Hubo un error al cargar las peliculas");
        }
        return;
    }

    cargando = false;

    if(datos.Response === 'False'){
        hayMas = false;
        mostrarMensaje(paginaActual === 1
            ? `No hay resultados para "${busquedaActual}": ${datos.Error}`
            : `No se pudieron cargar más resultados: ${datos.Error}`);
        return;
    }

    maquetarPeliculas(datos.Search);
    hayMas = (paginaActual * 10) < Number(datos.totalResults); //10 Resultados por página
    paginaActual++;
    comprobarScroll();
}

//Si nos acercamos al final de la página, volvemos a pedir datos (SCROLL INFINITO)
function comprobarScroll(){
    const cercaDelFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;

    if(cercaDelFinal){
        cargarPeliculas();
    }
}

//Conecta eventos con las funciones de arriba
export function iniciarBusqueda(){
    btnBuscar.addEventListener("click", () => {
        clearTimeout(temporizadorBusqueda);
        const texto = inputBuscar.value.trim();
        if(texto) nuevaBusqueda(texto);
    });
    
    //Busca mientras escribe, espera 500ms para hacerlo
    inputBuscar.addEventListener("input", () =>{
        clearTimeout(temporizadorBusqueda);
        temporizadorBusqueda = setTimeout(() => {
            nuevaBusqueda(inputBuscar.value.trim());
        }, 500);

    });

    selectTipo.addEventListener("change", () => {
        const texto = inputBuscar.value.trim();
        if(texto) nuevaBusqueda(texto);
    });

    btnFavoritas.addEventListener("click", ()=>{
        clearTimeout(temporizadorBusqueda); //anulamos cualquier busqueda pendiente del input
        
        if(modoFavoritas){
            nuevaBusqueda(inputBuscar.value.trim());
        }
        else{
            modoFavoritas = true;
            btnFavoritas.classList.add("activo");
            mostrarFavoritos();
        }
    });

    window.addEventListener("scroll", comprobarScroll);
}