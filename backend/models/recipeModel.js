import mongoose from "mongoose"

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required:true,
      trim: true,
    },
    image: {
      type: String, 
      required: true 
    },
    ingredients: [
      {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
      },
    ],
    steps: [{ type: String, required: true, trim: true }],
    cookTime: {
      type: Number,
      required: true,
      min: 1,
    },
    servings: {
      type: Number,
      default: 1,
      min: 1,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
)

const Recipe = mongoose.model("Recipe", recipeSchema)

export default Recipe;