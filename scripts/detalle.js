// VENTANA DE DETALLE (modal). Pide los datos de una película con api.js,
// los pinta dentro del modal y se encarga de abrirlo y cerrarlo.

import { obtenerDetalle } from "./api.js";
import { IMG_POR_DEFECTO } from "./config.js";

const modal = document.getElementById("modalDetalle");
const detalleContenido = document.getElementById("detalleContenido");
const btnCerrarModal = document.getElementById("btnCerrarModal");


let controladorDetalle = null;

export async function mostrarDetalle(id){
    if(controladorDetalle){
        controladorDetalle.abort(); //cancelamos cualquier otro detalle que hubiese cargando antes
    }

    const controlador = new AbortController();
    controladorDetalle = controlador;

    //Abrimos el modal con un mensaje mientras aun llegan los datos
    detalleContenido.textContent = "Cargando...";
    modal.classList.remove("oculto");
    document.body.style.overflow = "hidden";


    let datos;
    try{
        datos = await obtenerDetalle(id, controlador.signal);
    }
    catch(error){
        if(error.name === "AbortError") return;

        console.error("Error al cargar los detalles", error);
        detalleContenido.textContent = "No se pudo cargar el detalle";
        return;
    }

    if(datos.Response === "False"){
        detalleContenido.textContent = datos.Error;
        return;
    }

    pintarDetalle(datos);
}

function pintarDetalle(datos){
    detalleContenido.innerHTML = '';

    const img = document.createElement("img");
    img.src = datos.Poster === "N/A" ? IMG_POR_DEFECTO : datos.Poster;
    img.alt = datos.Title;

    const info = document.createElement("div");
    info.classList.add("detalle-info");

    const titulo = document.createElement("h2");
    titulo.textContent = `${datos.Title} (${datos.Year})`;
    info.appendChild(titulo);

    const campos = [
        ["Valoración IMDb", datos.imdbRating],
        ["Género", datos.Genre],
        ["Duración", datos.Runtime],
        ["Temporadas", datos.totalSeasons], // solo existe en series
        ["Director", datos.Director],
        ["Reparto", datos.Actors],
        ["Idioma", datos.Language],
        ["Premios", datos.Awards],
        ["Sinopsis", datos.Plot]
    ];

    for(const [etiqueta, valor] of campos){
        if(!valor || valor === "N/A") continue; //salta lo que no existe

        const p = document.createElement("p");
        const negrita = document.createElement("strong");
        negrita.textContent = `${etiqueta}: `;
        p.appendChild(negrita);
        p.appendChild(document.createTextNode(valor));
        info.appendChild(p);
    }

    detalleContenido.append(img, info);
}

function cerrarModal(){
    if(controladorDetalle){
        controladorDetalle.abort(); // si aún estaba cargando, lo cancelamos
    }
    modal.classList.add("oculto");
    document.body.style.overflow = "";
}

//Distintas formas de cerrar el modal del detalle
export function iniciarDetalle(){
    btnCerrarModal.addEventListener("click", cerrarModal);

    modal.addEventListener("click", (e) => {
        if(e.target === modal) cerrarModal(); // solo si el click fue en el fondo
    });

    document.addEventListener("keydown", (e) => {
        if(e.key === "Escape") cerrarModal();
    });
}