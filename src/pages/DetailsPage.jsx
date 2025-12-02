import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function DetailsPage() {
    const  {id} = useParams();
    const [movie, setMovie] = useState(null);


    const loadMovie = async () => {
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=46cb873181bc7ca2b7a33f4199b10ba2`;
  const response = await fetch(url);
  const data = await response.json();
  setMovie(data);
    };
    useEffect(()=>{
        loadMovie();
    },[id]);
    if( !movie) return <h2>Loading.....</h2>;
  return (
    <div><h1>
        {movie.title}</h1>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
              <p><b>Overview:</b>{movie.overview}</p>
              <p><b>Release:</b>{movie.release_date}</p>
              <p><b>Rating:</b>{movie.vote_average}</p>
              <p><b>Runtime:</b>{movie.runtime} minutes</p>
    </div>);};
export default DetailsPage;

