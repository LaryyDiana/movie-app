// Pe aceasta pagina:
//Pasul 1 - vom crea o functie care ne va putea ajuta sa prelucram datele despre filme preluate din JSON TMDB
export function adaptMovie(movie) {
  return {
    id: movie.id,
    adult: movie.adult,
    title: movie.title,
    original_title: movie.original_title,
    overview: movie.overview,
    popularity: movie.popularity,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    genre_ids: movie.genre_ids,
    original_language: movie.original_language,
    video: movie.video,

    // Construim linkuri complete pentru imagini
    backdrop_path: movie.backdrop_path
      ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
      : null,

    poster_path: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null,
  };
}

export function adaptMoviesList(apiResponse) {
  // Daca cumva raspunsul api-ului nu va returna date, atunci vom returna un array gol
  if (!apiResponse || !apiResponse.results) {
    return [];
  }

  // Adaptăm fiecare film în parte
  return apiResponse.results.map((movie) => adaptMovie(movie));
}

// ---------------------- Acelasi lucru il vom face si pentru Tv Show-uri -----------------
//Pasul 2 - vom crea o functie care ne va putea ajuta sa prelucram datele despre TV Show-uri / seriale  preluate din JSON TMDB

export function adaptTVShow(show) {
  return {
    id: show.id,
    name: show.name,
    original_name: show.original_name,
    overview: show.overview,
    first_air_date: show.first_air_date,
    popularity: show.popularity,
    vote_average: show.vote_average,
    vote_count: show.vote_count,
    genre_ids: show.genre_ids,
    origin_country: show.origin_country,
    original_language: show.original_language,

    //Construim si aici linkuri complete pentru imagini
    poster_path: show.poster_path
      ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
      : null,

    backdrop_path: show.backdrop_path
      ? `https://image.tmdb.org/t/p/w780${show.backdrop_path}`
      : null,
  };
}

export function adaptTvShowList(apiResponse) {
  if (!apiResponse || !apiResponse.result) {
    return [];
  }
  return apiResponse.results.map(adaptTVShow);
}

//Pasul 3 - Vom mai crea un adaptor universal ( FILME + SERIALE) pentru pagina de Trending,
// in care aceste categorii filme, respectiv seriale, vor fi combinate in acelasi grid
// denumim functia adaptTMDBItem

export function adaptTMDBItem(item) {
  /*Din moment ce TMDB nu foloseste aceleasi campuri pentru filme si seriale, acestea avand campuri distincte,
vom crea doua variabile constante.
Deci dacă vrem un singur adaptor care să meargă pentru ambele in pagina trending, atunci trebuie să 
știm ce tip e fiecare obiect, prin urmare  vom folosi valori booleene
*/
  const isMovie = !!item.title;
  const isTV = !!item.name;

  return {
    id: item.id,
    type: isMovie ? "movie" : "tv",
    title: isMovie ? item.title : item.name,
    original_title: isMovie ? item.original_title : item.original_name,
    overview: item.overview,
    release_date: isMovie ? item.release_date : item.first_air_date,
    vote_average: item.vote_average,
    popularity: item.popularity,
    genre_ids: item.genre_ids,
    original_language: item.original_language,
    orgin_country: item.origin_country,

    poster: item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : null,

    backdrop: item.backdrop_path
      ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
      : null,
  };
}

export function adaptTMDBList(apiResponse) {
  if (!apiResponse || !apiResponse.results) return [];
  return apiResponse.results.map(adaptTMDBItem);
}
