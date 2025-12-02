import React from "react";
import { useState, useEffect } from "react";

// typeScript
// types and interfaces
// union types and intersection types
// any type



// type Movies =  {
//     id: String;
//     poster_path: String;
//     title: String;
// }



export default function MovieCard() {
//   const [movies, setMovies] = useState<Movies[]>([]);

    const [movies, setMovies] = useState([]);
  const apikey = "46cb873181bc7ca2b7a33f4199b10ba2";

  const getMovies = async () => {
    try {
      const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apikey}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data) {
        console.log("data", data);
      }
      if (data) {
        setMovies(data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);
  return (
    <div>
      <div className="container">
        <h2>Trending</h2>
        <div id="trndbut">
          <button>This Week</button>
          <div id="trndlogo">Today</div>
        </div>

        <div className="movie-grid">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// yaho baba
// mysql or db
// main concepts
// select queries
// insert
// update
// delete
// get data => select
// post data  => insert
// primary keys
// foreign keys
// relationships
// and how to get data based on id (primary key)

// install mysql
// CREATE DATABASE nouman;
// USE NOUMAN;
// CREATE TABLE
// SELECT * FROM TABLE

