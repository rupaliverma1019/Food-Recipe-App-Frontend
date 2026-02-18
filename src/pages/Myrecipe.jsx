import React, { useEffect, useState } from 'react'
import axios from "axios";
const Myrecipe = () => {
    const [recipes, setRecipes] = useState([])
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

  return (
    <div>
        <h1>My Recipe</h1>
   {
    recipes.length===0 ? (<p>No recipes found</p>) : (recipes.map((recipe) => (
          <div key={recipe._id}>
             <img
    src={`http://localhost:5000/images/${recipe.image}`}
    alt={recipe.title}
    width="200"
  />
            <h3>{recipe.title}</h3>
            <h3>{recipe.time}</h3>
            <p>{recipe.instructions}</p>
            <p>{recipe.ingrediants}</p>
           
          </div>
        )))
   }


    </div>
  )
}

export default Myrecipe