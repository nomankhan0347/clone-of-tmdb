import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar'
import SearchBar from './Components/SearchBar';
import Searchwithpic from './Components/Searchwithpic';
import MovieCard from './Components/MovieCard';
import "./App.css"
// import SearchPage from './pages/SearchPage';
import DetailsPage from './pages/DetailsPage';

function App() {
  return (
    <BrowserRouter>
    <div>
      
      <Routes>
        {/* <Route path='/' element= {<SearchPage/>}
        /> */}
        <Route path='/movie/:id' element ={<DetailsPage/>}
        />
      </Routes>
      <Navbar />
      <SearchBar/>
      
      
      <Searchwithpic/>
      <MovieCard />
      
    </div>
    </BrowserRouter>
  )
}

export default App