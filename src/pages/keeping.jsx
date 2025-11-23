// import { useEffect, useState } from "react"; // Importăm hook-urile React, pe useState pentru stare si pe useEffect pentru efecte secundare
// import { getMoviesEndpoint } from "../api/tmdbEndpoints"; // Importăm funcția care generează URL-ul TMDB din tmdbEndpoints.jsx ( api)
// import { adaptTMDBList } from "../api/tmdbAdaptors";
// // Definim componenta 'Popular Movies' printr-o functie pe care o vo exporta
// export function PopularMovies() {
//   // movies = lista de filme; setMovies = funcția pentru actualizarea ei; si vom folosi un array gol pentru ca aceasta este inițial goală
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(true); // loading = dacă datele sunt încărcate; inițial true pentru că începe încărcarea
//   const [error, setError] = useState(null); // error = stochează eventualele erori; inițial este pe null

//   useEffect(() => {
//     // Folosim Hook-ul useEffect  care va rula după montarea componentei
//     async function fetchMovies() {
//       // Definim funcția asincronă 'fetchMovies' prin intermediul careia vom prelua datele despre filme de la TMDB
//       try {
//         // Bloc pentru a prinde eventualele erori
//         setLoading(true); // Setăm loading = true pentru a arăta mesaj de încărcare
//         setError(null); // Resetăm eroarea la null înainte de fetch

//         const url = getMoviesEndpoint("popular"); // Construim URL-ul pentru filme populare,
//         const response = await fetch(url); // Facem request HTTP către API-ul TMDB și așteptăm răspunsul
//         if (!response.ok) {
//           // Verificăm dacă răspunsul nu este ok
//           throw new Error("Eroare la încărcarea filmelor"); // Dacă nu e ok, afisam/aruncam un mesaj de eroare
//         }

//         const data = await response.json(); // Parsăm răspunsul JSON într-un obiect JS
//         const adaptedMovies = adaptTMDBList(data); // Folosim adaptorul realizat pentru a normaliza datele TMDB
//         setMovies(adaptedMovies); // Actualizăm setMovies cu array-ul de filme din data.results
//         console.log("Filme încărcate:", adaptedMovies);
//       } catch (err) {
//         // Dacă apare o eroare în try
//         setError(err.message); // Setăm starea error cu mesajul erorii
//       } finally {
//         // Se execută întotdeauna, indiferent dacă try a avut succes sau nu
//         setLoading(false); // Oprim loading-ul
//       }
//       //apelam functia fetchMovies pentru a prelua datele
//     }
//     fetchMovies();
//   }, []); // dupa monatarea componentei PopularMovies, aceasta actiune se va executa o singura data

//   if (loading) return <p>Se încarcă filmele...vă rugăm așteptați</p>; // Dacă loading este true, afișăm mesaj de încărcare
//   if (error) return <p>Ne pare rău, a apărut o eroare : {error}</p>; // Dacă există vreo eroare, afișăm mesajul de eroare

//   return (
//     //renderizam / afisam lista de filme
//     <div>
//       <h2>Filme populare</h2>
//       <ul>
//         {movies.map((movie) => (
//           <li key={movie.id}>
//             {movie.poster && (
//               <img
//                 src={movie.poster} //
//                 alt={movie.title}
//               />
//             )}
//             <p>{movie.title}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// //Importam react
// import React from "react";
// //Importam pachetul router
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// //Importam paginile aplicatiei de filme
// import Home from "./pages/home";
// import Movies from "./pages/movies";
// import TVShows from "./pages/tvshows";
// import Trending from "./pages/trending";
// import Favorites from "./pages/favorites";
// import Page404 from "./pages/page404";

// //Importam componente principale
// import { PopularMovies } from "./components/PopularMovies";
// import Header from "./components/Header";

// function App() {
//   return (
//     <Router>
//       <div>
//         <h1>Aplicația mea de filme</h1>
//         {/* PopularMovies se va afisa mereu, inainte de rutare */}
//         <PopularMovies />

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/movies" element={<Movies />} />
//           <Route path="/tvshows" element={<TVShows />} />
//           <Route path="trending" element={<Trending />} />
//           <Route path="favorites" element={<Favorites />} />
//           <Route path="/" element={<Page404 />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
