// adaugam API KEY-ul de la TMDB pentru a prelua datele despre filme si tv showuri de la ei de pe server
const API_KEY = "efeac15747ce2f2c61f97e26f8f4913f";
const BASE_URL =
  "https://api.themoviedb.org/3"; /* Folosim URL-ul de baza al TMDB, care este un URL pentru toate tipurile de endpointuri (ex: filme, seriale, actori etc.*/

// Vom crea o funcție ajutătoare pentru construirea URL-ului cu parametri
function createTMDBEndpoint(path, params = {}) {
  const url = new URL(`${BASE_URL}/${path}`); // Creează un obiect URL combinând base URL + path
  url.searchParams.set("api_key", API_KEY); // Adaugă cheia API ca parametru în URL

  // Iterăm peste parametrii extra și îi adăugăm pe acesti parametri ( key, value ) în URL
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      // Verificăm ca valoarea să existe
      url.searchParams.set(key, value); // iar daca aceasta exista, setăm parametrii în URL
    }
  });

  return url.toString(); // Returnăm URL-ul complet ca string
}

/* ---------------------------- TMDB - FILME ----------------------------*/
//Pasul 1 - Vom crea un endpoint pentru lista de filme dintr-o anumita categorie printr-o functie pe care o vom exporta, iar pageNumber va avea valoarea default la inceput, intrucat daca nu ii specificam o valoare la apel, aceasta va primi automt valoarea default

export function getMoviesEndpoint(category, pageNumber = 1) {
  // de ex: category = "popular", "top_rated" etc;
  // si vom returna functia createTMDBEndpoint prin care vom contrui URL-ul complet
  return createTMDBEndpoint(`movie/${category}`, { page: pageNumber }); // Construim URL-ul complet
}

//Pasul 2 -  vom crea un endpoint pentru detalii despre un film, printr-o functie pe care o vom exporta si ii vom da ca si parametru pe movieId ( id-ul filmului in TMDB)

export function getMovieDetailsEndpoint(movieId) {
  return createTMDBEndpoint(`movie/${movieId}`, {
    // ne vom folosi de append_to_response care este un parametru special al TMDB API care ne permite să solicitam mai multe sub-resurse într-un singur request pentru un film sau serial.
    append_to_response: "videos,images", // Adaugă automat detalii despre clipuri și imagini
  });
}

// Acelasi lucru realizat pentru filme il vom realiza si pentru seriale/tv shows
/*--------------------------------------- TMDB - SERIALE ----------------------------------- */

//Pasul 1 - Vom crea un endpoint pentru lista de seriale dintr-o anumita categorie printr-o functie pe care o vom exporta, iar pageNumber va avea valoarea default la inceput, intrucat daca nu ii specificam o valoare la apel, aceasta va primi automt valoarea default
export function getSeriesEndpoint(category, pageNumber = 1) {
  // category = "popular", "top_rated" etc.
  // si vom returna functia createTMDBEndpoint prin care vom contrui URL-ul complet
  return createTMDBEndpoint(`tv/${category}`, { page: pageNumber }); // Construim URL-ul complet
}

//Pasul 2 -  vom crea un endpoint pentru detalii despre un serial, printr-o functie pe care o vom exporta si ii vom da ca si parametru pe seriesId ( id-ul serialului in TMDB)
export function getSeriesDetailsEndpoint(seriesId) {
  return createTMDBEndpoint(`tv/${seriesId}`, {
    // ne vom folosi de append_to_response care este un parametru special al TMDB API care ne permite să solicitam mai multe sub-resurse într-un singur request pentru un film sau serial.
    append_to_response: "videos,images", // Adaugă automat detalii despre clipuri și imagini
  });
}

// Vom crea un endpooint pentru trending all day
export function getTrendingEndpoint(pageNumber = 1) {
  return createTMDBEndpoint("trending/all/day", { page: pageNumber });
}
