import React, { useEffect, useState } from "react";
import { getMoviesEndpoint } from "../api/tmdbEndpoints";
import { adaptTMDBList } from "../api/tmdbAdaptors";
import MovieCard from "../components/MovieCard";
import "../styles/pagination.css";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1); // pagina curentă
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    async function fetchMovies() {
      setLoading(true);
      const url = getMoviesEndpoint("popular", page);
      const response = await fetch(url);
      const data = await response.json();
      setMovies(adaptTMDBList(data));
      setLoading(false);
    }

    fetchMovies();
  }, [page]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Movies</h2>

      {loading && <p>Loading...</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* PAGINATIE */}
      <div className="pagination" style={{ marginTop: "30px" }}>
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          ◀ Prev
        </button>

        <span style={{ margin: "0 15px" }}>Page {page}</span>

        <button onClick={() => setPage((p) => p + 1)}>Next ▶</button>
      </div>
    </div>
  );
}
