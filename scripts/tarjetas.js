// LISTA DE PELICULAS EN PANTALLA, Pinta las tarjetas de peliculas y mensajes
// recibe datos y los pinta

import { IMG_POR_DEFECTO } from './config.js';
import { mostrarDetalle } from './detalle.js';

const contenedorPeliculas = document.getElementById("contenedorPeliculas");

export function limpiarContenedor(){
    contenedorPeliculas.innerHTML = '';
}

export function mostrarMensaje(mensaje){
    const p = document.createElement("p");
    p.textContent = mensaje;
    contenedorPeliculas.appendChild(p);
}

//UNA TARJETA PARA CADA PELICULA DEL ARRAY
export function maquetarPeliculas(peliculas){
    for(const pelicula of peliculas){
        
        const tarjetaPelicula = document.createElement("div");
        tarjetaPelicula.classList.add("pelicula");
        tarjetaPelicula.addEventListener("click", ()=> mostrarDetalle(pelicula.imdbID));

        for( const [atributo, valor] of Object.entries(pelicula)){
            if(atributo === 'Poster'){
                const img = document.createElement("img");

                //Devolvemos imagen por defecto en caso de que no no tenga imagen la pelicula
                    img.src = valor === "N/A" ? IMG_POR_DEFECTO : valor;
                    img.alt = pelicula.Title;
                    tarjetaPelicula.appendChild(img);
            }
            else{
                const p = document.createElement("p");
                p.textContent = `${atributo}: ${valor}`;
                tarjetaPelicula.appendChild(p);
            }
        }
        contenedorPeliculas.appendChild(tarjetaPelicula);
    }

    
}