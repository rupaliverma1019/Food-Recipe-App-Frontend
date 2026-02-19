import React, { useEffect, useState } from 'react'
import axios from "axios";
const Myrecipe = () => {
    const [recipes, setRecipes] = useState([])
    const [favourites, setFavourites] = useState([]);
      const showAllRecipe = async()=>{
            try {
               const response = await axios.get("http://localhost:5000/api/recipes")
               console.log(response.data)
               setRecipes(response.data)
            } catch (error) {
               console.log(error) 
            }
        }
    useEffect(()=>{
      showAllRecipe()
    },[])


useEffect(() => {
  const savedFav = JSON.parse(localStorage.getItem("favourites")) || [];
  setFavourites(savedFav);
}, []);

const toggleFavourite = (recipe) => {
  let updatedFav;

  const exists = favourites.find(item => item._id === recipe._id);

  if (exists) {
    // remove if already favourite
    updatedFav = favourites.filter(item => item._id !== recipe._id);
  } else {
    // add to favourites
    updatedFav = [...favourites, recipe];
  }

  setFavourites(updatedFav);
  localStorage.setItem("favourites", JSON.stringify(updatedFav));
};

  return (
    <div>
        <h1>My Recipe</h1>
        <div className='recipe-card'>
   {
    recipes.length===0 ? (<p>No recipes found</p>) : (recipes.map((recipe) => (
          <div key={recipe._id}>
             <img
    src={`http://localhost:5000/images/${recipe.image}`}
    alt={recipe.title}
    width="200"
  /><br></br>
            <div className='recipe-heading'>
            <span>{recipe.title}</span>
              {/* ❤️ Heart button */}
        <button 
          className="heart-btn"
          onClick={() => toggleFavourite(recipe)}
        >
          ❤️
        </button>
            <span className='time'>{recipe.time}</span>
            </div>
            <p>{recipe.ingrediants}</p>
            <p>{recipe.instructions}</p>
            
           
          </div>
        )))
   }
   </div>


    </div>
  )
}

export default Myrecipe











