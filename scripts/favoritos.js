// FAVORITOS, guarda y lee la lista de peliculas/series guardadas como favoritas
// no escribe nada en la pagina

const clave = 'VMovies_favoritos';
let favoritos = leer();

//Lee la lista guardada de favoritos y si no hay nada, devuelve un array vacio
export function leer(){
    try{
        let lista = JSON.parse(localStorage.getItem(clave));
        return Array.isArray(lista) ? lista : [];
    }
    catch(e){
        console.error("ERROR: No se pudo leer la lista de favoritos");
        return [];
    }
}

//Guarda la lista de favoritos en localStorage,
export function guardar(){
    try{
        localStorage.setItem(clave, JSON.stringify(favoritos));
    }
    catch(e){
        console.error("ERROR, No pudo guardar en favoritos", e);
    }
}

export function obtenerFavoritos(){
    return favoritos;
}

//Comprobamos si esta marcada como favorita
export function esFavorita(id){
    return favoritos.some(f => f.imdbID === id);
}

// Si la pelicula/serie es marcada como favorita, la añade a la lista de favoritos
export function marcarFavorita(pelicula){
    if(esFavorita(pelicula.imdbID)){
        favoritos = favoritos.filter(f => f.imdbID !== pelicula.imdbID); //Desmarcamos la pelicula que ya era favorita
    }
    else{
        favoritos.push({...pelicula}); //Guardamos una copia
    }
    guardar();
    return esFavorita(pelicula.imdbID);
}