import {Routes,Route} from "react-router-dom"
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import RecipeDetail from './pages/RecipeDetail'
import EditRecipe from './pages/EditRecipe'
import AddRecipe from './pages/AddRecipe'
import MyRecipes from './pages/MyRecipes'


const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/recipe/:id" element={<RecipeDetail/>}/>
        <Route path="/update-recipe/:id" element={<EditRecipe/>}/>
        <Route path="/create-recipe" element={<AddRecipe/>}/>
        <Route path="/my-recipes" element={<MyRecipes/>}/>
      </Routes>
    </>
  )
}

export default App
