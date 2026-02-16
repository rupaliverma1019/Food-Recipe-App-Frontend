import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Home from '../pages/Home';
import Myrecipe from '../pages/Myrecipe';
import Favourites from '../pages/Favourites';
import Login from '../pages/Login';

const Main = () => {
  return (
    <div>
        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/myrecipe" element={<Myrecipe/>} />
        <Route path="/favourites" element={<Favourites/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </div>
  )
}

export default Main