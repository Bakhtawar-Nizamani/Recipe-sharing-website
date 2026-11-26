
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api'

const RecipeDetail = () => {

  const [recipe, setRecipe] = useState(null)

  const { id } = useParams()
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem("user") || "null")

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const { data } = await api.get(`/recipe/recipe/${id}`)
        setRecipe(data.recipe)
      } catch (error) {
        console.log("DETAIL ERROR:", error)
        alert(error.response?.data?.message || "Something went wrong")
      }
    }
    fetchRecipe()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm("Delete this recipe?")) return
    try {
      await api.delete(`/recipe/delete-recipe/${id}`)
      alert("Recipe deleted")
      navigate("/")
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong")
    }
  }

  if (!recipe) return <p className='p-6'>Loading...</p>

  const isOwner = user?._id === recipe.author?._id

  return (
    <>
      <div className="recipe-detail flex flex-col md:flex-row my-8 md:my-12 lg:my-15 mx-4 sm:mx-6 lg:mx-15 gap-8 lg:gap-10">

        {/* Left Section */}
        <div className="left w-full md:w-1/2">

          <img
            src={recipe.image}
            alt={recipe.title}
            className='rounded-lg w-full h-64 sm:h-80 md:h-72 lg:h-96 object-cover object-center'
          />

          <h3 className='font-bold mt-5 text-2xl sm:text-3xl'>
            {recipe.title}
          </h3>

          <p className='flex flex-wrap gap-3 sm:gap-5 mt-5 text-gray-600 text-sm'>
            <span>By {recipe.author?.name}</span>
            <span>{recipe.cookTime} minutes</span>
            <span>Serves {recipe.servings}</span>
            <span>{recipe.difficulty}</span>
          </p>

          {isOwner && (
            <div className='flex flex-wrap gap-3 mt-5'>
              <Link
                to={`/update-recipe/${recipe._id}`}
                className='border px-4 py-2 rounded-lg'
              >
                Edit
              </Link>

              <button
                onClick={handleDelete}
                className='border px-4 py-2 rounded-lg text-red-600'
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="right w-full md:w-1/2 flex flex-col gap-8 md:gap-6">

          <div className='ingredients'>
            <h3 className='font-bold text-xl sm:text-2xl mb-3'>
              Ingredients
            </h3>

            <ul className='list-disc list-inside space-y-2'>
              {recipe.ingredients.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className='instructions'>
            <h3 className='font-bold text-xl sm:text-2xl mb-3'>
              Instructions
            </h3>

            <ol className='list-decimal list-inside space-y-3'>
              {recipe.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </>
  )
}

export default RecipeDetail
