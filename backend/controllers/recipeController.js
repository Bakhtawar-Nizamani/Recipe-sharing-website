import Recipe from "../models/recipeModel.js";

export const createRecipe = async (req, res) => {
  try {
    const { title, image, ingredients, steps, cookTime, servings, difficulty } = req.body;

    if (
      !title ||
      !image ||
      !Array.isArray(ingredients) || ingredients.length === 0 ||
      !Array.isArray(steps) || steps.length === 0 ||
      cookTime == null
    ) {
      return res.status(400).json({ success: false, message: "All required fields must be provided" });
    }

    const recipe = await Recipe.create({
      title, image, ingredients, steps, cookTime, servings, difficulty,
      author: req.user._id,
    })

    
    return res.status(201).json({
      success: true,
      message: "Recipe created successfully",
      recipe,
    })
   
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export const getAllRecipes = async (req,res)=>{
  try {
    const recipes = await Recipe.find() .populate("author", "name")
      .sort({ createdAt: -1 });
    
    if(!recipes){
      return res.status(400).json({
        success:false,
        message:"Recipes not found"
      })
    }

    return res.status(200).json({
      success:true,
      recipes:recipes
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success:false,
     message:error.message
    })
  }
}

export const getRecipeDetail = async (req,res)=>{
  try {
    const recipe = await Recipe.findById(req.params.id).populate("author","name")

    if(!recipe){
      return res.status(404).json({
        success:false,
        message: "Recipe not found"
      })
    }

    return res.status(200).json({
      success:true,
      recipe
    })
  } catch (error) {
    console.log(error)
    if (error.name === "CastError") {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }
    
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
      return res.status(404).json({ success: false, message: "Recipe not found" })
    }

    if (recipe.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You can edit only your own recipe" })
    }

    delete req.body.author;

    const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    return res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      recipe: updatedRecipe,
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message })
  }
}


export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
      return res.status(404).json({ success: false, message: "Recipe not found" })
    }

    if (recipe.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You can delete only your own recipe" })
    }

    await recipe.deleteOne()

    return res.status(200).json({ success: true, message: "Recipe deleted successfully" })
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message })
  }
};


export const getMyRecipes = async (req,res)=>{
  try {
   const recipes = await Recipe.find({ author: req.user.id }).sort({ createdAt: -1 })

    return res.status(200).json({
      success:true,
      recipes
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}
