import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import api from "../api"
import { Link } from "react-router-dom"

const Home = () => {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const { data } = await api.get("/recipe/all-recipes")
        setRecipes(data.recipes)
      } catch (error) {
        console.log("HOME ERROR:", error)
        alert(error.response?.data?.message || "Something went wrong")
      }
    }
    fetchRecipes()
  }, [])


  return (
    <>
      <section className="hero">
        <div className="hero-content flex-col text-center min-h-[calc(100vh-64px)] flex items-center justify-center">
          <h1 className="text-7xl font-bold">
            Real <span className="text-orange-400">recipes</span>
            <br />
            from real kitchens
          </h1>

          <p className="mt-4  text-gray-500">
            Find a recipe & share your own
          </p>


        </div>


      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">Latest recipes</h1>

        {recipes.length === 0 ? (
          <p className="text-gray-600">No recipes yet.</p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <Link
                to={`/recipe/${recipe._id}`}
                key={recipe._id}
                className="bg-white border border-gray-300 rounded-2xl overflow-hidden"
              >
                <img src={recipe.image} alt={recipe.title} className="w-full h-80" />
                <div className="p-4">
                  <h3 className="text-3xl font-semibold">{recipe.title}</h3>
                  <div className="flex justify-between ps-0.5 mt-5 mb-2">
                    <p className="text-sm text-gray-600">By {recipe.author?.name}</p>

                    <p className="text-sm text-gray-600">{recipe.cookTime} min</p>

                  </div>

                </div>
              </Link>
            ))}
          </div>
        )}
      </div>


      <Footer />
    </>

  )
}

export default Home;