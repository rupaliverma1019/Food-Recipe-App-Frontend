import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";

const AddRecipe = () => {
    const[recipeData, setRecipeData ] =  useState({})
    const navigate = useNavigate()
    const onHandleChange = (e) =>{
            let val = (e.target.name==='ingrediants') ? e.target.value.split(",")  : (e.target.name==='file') ? e.target.files[0] : e.target.value;
            setRecipeData(pre =>({...pre , [e.target.name]:val}))
    }

    const onHandleSubmit = async(e)=>{
        e.preventDefault()
        console.log(recipeData);
        await axios.post("http://localhost:5000/api/recipes" , recipeData , {
            headers:{
                'Content-Type' : 'multipart/form-data'
            }
        })
        .then(()=>navigate("/"))

    }
  return (
    <>
        <div className='container'>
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
                <input type='file' className='input' name='file' onChange={onHandleChange} />
                <button>Add Recipe</button>
            </form>
        </div>
    </>
  )
}

export default AddRecipe