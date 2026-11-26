import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../api"

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        const { data } = await api.get("/recipe/my-recipes")
        setRecipes(data.recipes)
      } catch (error) {
        console.log("MY RECIPES ERROR:", error)
        alert(error.response?.data?.message || "Something went wrong")
      }
    }
    fetchMyRecipes()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this recipe?")) return
    try {
      await api.delete(`/recipe/delete-recipe/${id}`)
      setRecipes(recipes.filter((recipe) => recipe._id !== id))
      alert("Recipe deleted")
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <h2 className="text-3xl font-bold">My Recipes</h2>
        <Link to="/create-recipe" className="bg-orange-400 text-white px-4 py-2 rounded-xl">
          + Add Recipe
        </Link>
      </div>

      {recipes.length === 0 ? (
        <p className="text-gray-600">You have not added any recipes yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {recipes.map((recipe) => (
            <div
              key={recipe._id}
              className="flex flex-wrap items-center gap-4 border rounded-2xl p-3"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-24 h-20 object-cover rounded-lg"
              />

              <div className="flex-1 min-w-160px">
                <Link to={`/recipe/${recipe._id}`} className="text-lg font-semibold">
                  {recipe.title}
                </Link>
                <p className="text-sm text-gray-600">
                  {recipe.cookTime} min · {recipe.difficulty}
                </p>
              </div>

              <Link to={`/update-recipe/${recipe._id}`} className="border px-4 py-2 rounded-lg">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(recipe._id)}
                className="border px-4 py-2 rounded-lg text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyRecipes