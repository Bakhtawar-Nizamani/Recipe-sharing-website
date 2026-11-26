import expres from "express"
import { createRecipe, deleteRecipe, getAllRecipes, getMyRecipes, getRecipeDetail, updateRecipe } from "../controllers/recipeController.js"
import { isAuthenticatedUser } from "../middleware/authMiddleware.js";
const recipeRouter = expres.Router()


recipeRouter.get("/all-recipes", getAllRecipes)
recipeRouter.get("/recipe/:id", getRecipeDetail)
recipeRouter.post("/create-recipe", isAuthenticatedUser, createRecipe)
recipeRouter.get("/my-recipes", isAuthenticatedUser, getMyRecipes)
recipeRouter.patch("/update-recipe/:id", isAuthenticatedUser, updateRecipe)
recipeRouter.delete("/delete-recipe/:id", isAuthenticatedUser, deleteRecipe)

export default recipeRouter