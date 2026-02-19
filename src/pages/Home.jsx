import React from 'react'
import bannerimg from '../assets/foodRecipe.png'
import Myrecipe from './Myrecipe'
import "../App.css"
import { useNavigate } from 'react-router-dom'


const Home = () => {
    const navigate = useNavigate()
const handleShareRecipe = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
  } else {
    navigate("/addRecipe");
  }
};


return (
<div>
    <div className='banner'>
        <div className='banner-content'>
            <h1>
                Food Recipe
            </h1>
            <p>Delicious recipes made simple for everyday cooking.
                Discover flavors that turn meals into memories.
                Cook with love, serve with joy.
                From quick bites to festive delights — all in one place.
                Your kitchen, your rules, your perfect recipe.</p>
<button onClick={handleShareRecipe}>
  Share Your Recipe
</button>


        </div>
        <div className='banner-image'>
<img src={bannerimg}></img>
        </div>
    </div>
    <div className='allrecipe'>
        <Myrecipe/>
    </div>
</div>
)
}

export default Home