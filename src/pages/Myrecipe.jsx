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
            <h3>{recipe.title}</h3>
            <p>{recipe.instructions}</p>
           
          </div>
        )))
   }


    </div>
  )
}

export default Myrecipe