import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Home from '../pages/Home';
import Myrecipe from '../pages/Myrecipe';
import Favourites from '../pages/Favourites';
import Login from '../pages/Login';
import AddRecipe from '../pages/AddRecipe';
import ProtectedRoute from '../pages/ProtectedRoute';
const Main = () => {
  return (
    <div>
        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/myrecipe" element={<Myrecipe/>} />
        <Route path="/favourites" element={<Favourites/>} />
        <Route path="/login" element={<Login/>} />
        <Route 
            path="/addRecipe" 
            element={
              <ProtectedRoute>
                <AddRecipe/>
              </ProtectedRoute>
            } 
          />

      </Routes>
    </div>
  )
}

export default Main