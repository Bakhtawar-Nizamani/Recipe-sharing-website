import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api"

const EditRecipe = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState({
    title: "",
    image: "",
    ingredients: "",
    steps: "",
    cookTime: "",
    servings: "",
    difficulty: "Easy"
  })

  // Purani recipe laa kar form bhar do
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const { data } = await api.get(`/recipe/recipe/${id}`)
        const r = data.recipe
        setRecipe({
          title: r.title,
          image: r.image,
          ingredients: r.ingredients.join("\n"),
          steps: r.steps.join("\n"),
          cookTime: r.cookTime,
          servings: r.servings,
          difficulty: r.difficulty
        })
      } catch (error) {
        console.log("FETCH ERROR:", error)
        alert(error.response?.data?.message || "Something went wrong")
      }
    }
    fetchRecipe()
  }, [id])

  const handleChange = (e) => {
    setRecipe({
      ...recipe,
      [e.target.name]: e.target.value
    })
  }

  const toArray = (text) => {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const body = {
      title: recipe.title,
      image: recipe.image,
      ingredients: toArray(recipe.ingredients),
      steps: toArray(recipe.steps),
      cookTime: Number(recipe.cookTime),
      servings: Number(recipe.servings),
      difficulty: recipe.difficulty
    }

    try {
      await api.patch(`/recipe/update-recipe/${id}`, body)
      alert("Recipe updated successfully!")
      navigate(`/recipe/${id}`)
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">

      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          Edit Your Recipe
        </h2>

        <p className="text-gray-500 mt-2">
          Update your recipe details and save the changes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Recipe Title */}
        <div>
          <label className="font-bold">Recipe Title</label>
          <input
            type="text"
            name="title"
            value={recipe.title}
            onChange={handleChange}
            placeholder="e.g. Traditional Chicken Biryani"
            className="input input-bordered w-full mt-2"
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="font-bold">Recipe Image URL</label>
          <input
            type="url"
            name="image"
            value={recipe.image}
            onChange={handleChange}
            placeholder="Paste image URL here"
            className="input input-bordered w-full mt-2"
            required
          />
        </div>

        {/* Ingredients */}
        <div>
          <label className="font-bold">Ingredients (one per line)</label>
          <textarea
            name="ingredients"
            value={recipe.ingredients}
            onChange={handleChange}
            placeholder={"2 cups rice\n500g chicken\n1 cup yogurt"}
            className="textarea textarea-bordered w-full mt-2"
            rows="4"
            required
          />
        </div>

        {/* Steps */}
        <div>
          <label className="font-bold">Steps (one per line)</label>
          <textarea
            name="steps"
            value={recipe.steps}
            onChange={handleChange}
            placeholder={"Wash the rice\nFry the onions\nCook on low heat"}
            className="textarea textarea-bordered w-full mt-2"
            rows="6"
            required
          />
        </div>

        {/* Cook Time, Servings, Difficulty */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div>
            <label className="font-bold">Cook Time (min)</label>
            <input
              type="number"
              name="cookTime"
              value={recipe.cookTime}
              onChange={handleChange}
              placeholder="40"
              min="1"
              className="input input-bordered w-full mt-2"
              required
            />
          </div>

          <div>
            <label className="font-bold">Servings</label>
            <input
              type="number"
              name="servings"
              value={recipe.servings}
              onChange={handleChange}
              placeholder="4"
              min="1"
              className="input input-bordered w-full mt-2"
              required
            />
          </div>

          <div>
            <label className="font-bold">Difficulty</label>
            <select
              name="difficulty"
              value={recipe.difficulty}
              onChange={handleChange}
              className="input input-bordered w-full mt-2"
              required
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn bg-orange-400 text-white w-full mt-8"
        >
          Update Recipe
        </button>

      </form>
    </div>
  );
};

export default EditRecipe