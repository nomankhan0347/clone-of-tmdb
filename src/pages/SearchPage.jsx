// import React from 'react'
// import { useState } from 'react';
// function SearchPage() {
//     const [query, setQuery] = useState("")
//     const [movies, setMovies] = useState([])
//      const searchMovies = async () => {
//             if (!query.trim()) return;
//             const url = `https://api.themoviedb.org/3/search/movie?api_key=46cb873181bc7ca2b7a33f4199b10ba2&query=${query}`
//             const response = await fetch(url);
//             const data = await response.json();
//             setMovies(data.results);
//             console.log('data')
//         };
//   return (
//     <div>
//         <h1>
//             search movies
//         </h1>
//         <input type="text"
//         placeholder='Search movie........'
//         value={query}
//         onChange={(e)=>{
//             setQuery(e.target.value)
//         }} />
//         <button onClick={searchMovies}>Search</button>
//         <div className='movie-grid'>
//           {movies.map((movie)=>(<a 
//           key={movie.id}
//           href={`/movie/${movie.id}`}
//           className='movie-card'
//           >
//              <img
//                 src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                 alt={movie.title}
//               />
//               <h3>{movie.title}</h3></a>
//         ))}</div></div>
//   );};
// export default SearchPage




