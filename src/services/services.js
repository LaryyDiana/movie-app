// APY_KEY si BASE_URL vor fi folosite pentru toate requesturile catre TMDB
// adaugam API KEY-ul de la TMDB pentru a prelua datele despre filme si tv showuri de la ei de pe server
const API_KEY = "efeac15747ce2f2c61f97e26f8f4913f";
const BASE_URL =
  "https://api.themoviedb.org/3"; /* Folosim URL-ul de baza al TMDB, care este un URL pentru toate tipurile de endpointuri (ex: filme, seriale, actori etc.*/

//Cream o functie universala fetchFromTMDB pentru a fetchui date de la TMDB. Aceasta va primi endpointuri si in functie de acestea
// va construi URL-urile
async function fetchFromTMDB(endpoint) {
  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("Eroare la fetch TMDB:", err);
    throw err;
  }
}

// Pentru filme populare
export function fetchPopularMovies() {
  return fetchFromTMDB("/movie/popular");
}

//Pentru seriale populare
export function fetchPopularTV() {
  return fetchFromTMDB("/tv/popular");
}

// Pentru trending movies & TV (zi/saptamana)
export function fetchTrending(timeWindow = "day") {
  return fetchFromTMDB(`"trending/all/${timeWindow}"`);
}

//Pentru cautare combinata de filme & seriale tv
export function searchMulti(query) {
  return fetchFromTMDB(`/search/multi&query=${encodeURIComponent(query)}`);
  //encodeURIComponent(query) asigură că termenii de căutare cu spații sau caractere speciale nu strică URL-ul.
}
