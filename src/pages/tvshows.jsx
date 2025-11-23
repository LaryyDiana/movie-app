import React, { useEffect, useState } from "react";
import { getSeriesEndpoint } from "../api/tmdbEndpoints";
import { adaptTMDBList } from "../api/tmdbAdaptors";
import MovieCard from "../components/MovieCard";
import "../styles/pagination.css";

export default function TVShows() {
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    async function fetchShows() {
      setLoading(true);
      const url = getSeriesEndpoint("popular", page);
      const response = await fetch(url);
      const data = await response.json();
      setShows(adaptTMDBList(data));
      setLoading(false);
    }

    fetchShows();
  }, [page]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>TV Shows</h2>

      {loading && <p>Loading...</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {shows.map((tv) => (
          <MovieCard key={tv.id} movie={tv} />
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
