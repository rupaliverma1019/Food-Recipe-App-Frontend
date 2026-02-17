import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Header from './component/Header';
import Footer from './component/Footer';
import Main from './component/Main';

const App = () => {
  return (
    <div className='container'>

      <Header/>
      <Main/>
    
      <Footer/>
    </div>
  )
}

export default App