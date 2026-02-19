import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";

const AddRecipe = () => {
    const[recipeData, setRecipeData ] =  useState({})
    const navigate = useNavigate()
const onHandleChange = (e) => {
  let val =
    e.target.name === "ingrediants"
      ? e.target.value.split(",")
      : e.target.type === "file"
      ? e.target.files[0]
      : e.target.value;

  setRecipeData(prev => ({ ...prev, [e.target.name]: val }));
};


const onHandleSubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

 const formData = new FormData();
formData.append("title", recipeData.title);
formData.append("time", recipeData.time);
formData.append("instructions", recipeData.instructions);
formData.append("ingrediants", recipeData.ingrediants);
formData.append("image", recipeData.image);
 // match backend field name

  try {
    await axios.post(
      "http://localhost:5000/api/recipes",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    navigate("/");
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};
  return (
    <>
        <div className='add-recipe-form'>
            <form className='form' onSubmit={onHandleSubmit}>
                <label>Title</label>
                <input type='text' className='input' name='title' onChange={onHandleChange}/>
                <label>Time </label>
                <input type='text' className='input' name='time' onChange={onHandleChange}/>
                <label>Ingrediants</label>
                <input type='text' className='input-textarea' name='ingrediants' rows='5' onChange={onHandleChange}/>
                <label>Instructions</label>
                <input type='text' className='input-textarea' name='instructions' rows='5' onChange={onHandleChange}/>
                <label>Recipe Image</label>
                <input type='file' className='input' name='image' onChange={onHandleChange} />
                <button>Add Recipe</button>
            </form>
        </div>
    </>
  )
}

export default AddRecipe