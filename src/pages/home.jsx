import React from "react";
import { PopularMovies } from "../components/PopularMovies";

export default function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Acasă</h2>

      {/* Filme populare cu paginare */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <PopularMovies />
      </div>
    </div>
  );
}
