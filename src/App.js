import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Importă toate paginile
import Home from "./pages/home";
import Movies from "./pages/movies";
import TVShows from "./pages/tvshows";
import Trending from "./pages/trending";
import Favorites from "./pages/favorites";
import Page404 from "./pages/page404";
import MovieDetails from "./pages/MovieDetails";
import TVDetails from "./pages/TVDetails";

// Importă headerul
import { Header } from "./components/Header";
import Footer from "./components/Footer";

// Creăm o componentă separată pentru rute
function AppRoutes() {
  const location = useLocation();

  return (
    // Forțăm Home să se re-randeze la fiecare click prin key={location.pathname}
    <Routes key={location.pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/tvshows" element={<TVShows />} />
      <Route path="/trending" element={<Trending />} />
      <Route path="/favorites" element={<Favorites />} />

      {/* Pagini detalii */}
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/tv/:id" element={<TVDetails />} />

      <Route path="*" element={<Page404 />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <AppRoutes />
      <Footer />
    </Router>
  );
}

export default App;
