import React, { useEffect, useState } from "react";
import "../Assets/Styles/Row.css";
import axios from "../APIs/axios";

function Row({ title, fetchUrl, isLargeRow = false }) {
  // --- (1) Variable Declaration ---
  const [movies, setMovies] = useState([]);
  const base_url = "https://image.tmdb.org/t/p/original/";

  // --- (2) useEffects ---
  useEffect(() => {
    async function fetchData() {
      const request = await axios(fetchUrl);
      setMovies(request.data.results);
      return request;
    }

    fetchData();
  }, [fetchUrl]);

  // --- (3) Functions ---
  /* 
     Εδώ δεν υπάρχουν custom συναρτήσεις logic, 
     αλλά το console.log λειτουργεί ως εργαλείο ελέγχου.
  */
  console.log(movies);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map(
          (movie) =>
            // Έλεγχος για να μην εμφανίζονται broken images
            ((isLargeRow && movie.poster_path) ||
              (!isLargeRow && movie.backdrop_path)) && (
              <img
                className={`row__poster ${isLargeRow && "row__posterLarge"}`}
                key={movie.id}
                src={`${base_url}${
                  isLargeRow ? movie.poster_path : movie.backdrop_path
                }`}
                alt={movie.name}
              />
            ),
        )}
      </div>
    </div>
  );
}

export default Row;
