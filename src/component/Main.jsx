import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Home from '../pages/Home';
import Myrecipe from '../pages/Myrecipe';
import Favourites from '../pages/Favourites';

const Main = () => {
  return (
    <div>
         <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/myrecipe" element={<Myrecipe/>} />
        <Route path="/favourites" element={<Favourites/>} />
        <Route path="/recipe" element={<Myrecipe/>} />
      </Routes>
    </div>
  )
}

export default Main