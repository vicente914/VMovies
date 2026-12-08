// COMUNICACION CON OMDb. Pide los datos y los devuelve

import { API_KEY } from "./config.js";

//Busca por titulo y devuelve una pagina con 10 resultados del tipo indicado
export async function buscarPeliculas(texto, tipo, pagina, signal){
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(texto)}&type=${tipo}&page=${pagina}&apikey=${API_KEY}`;
    const respuesta = await fetch(url, {signal});
    const datos = await respuesta.json();
    return datos;
}


export async function obtenerDetalle(id, signal){
    const url = `https://www.omdbapi.com/?i=${encodeURIComponent(id)}&plot=full&apikey=${API_KEY}`;
    const respuesta = await fetch(url, {signal});
    return respuesta.json();
}