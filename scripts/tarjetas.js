// LISTA DE PELICULAS EN PANTALLA, Pinta las tarjetas de peliculas y mensajes
// recibe datos y los pinta

import { IMG_POR_DEFECTO } from './config.js';
import { mostrarDetalle } from './detalle.js';
import { marcarFavorita, esFavorita } from './favoritos.js';

// Pone el texto y el aspecto del botón según si la película es favorita
function pintarBoton(boton, id){
    const favorita = esFavorita(id);
    boton.textContent = favorita ? "Quitar de favoritas" : "Marcar favorita";
    boton.classList.toggle("activa", favorita);
}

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

        const btnFavorito = document.createElement("button");
        btnFavorito.classList.add("btn-favorito");
        pintarBoton(btnFavorito, pelicula.imdbID);

        btnFavorito.addEventListener("click", (e) => {
            e.stopPropagation(); //Evitamos que al hacer click al boton, se haga click la tarjeta de pelicula
            marcarFavorita(pelicula);
            pintarBoton(btnFavorito, pelicula.imdbID);
        });

        tarjetaPelicula.appendChild(btnFavorito);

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