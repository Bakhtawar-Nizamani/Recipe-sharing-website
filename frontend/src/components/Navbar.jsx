import { Link, useNavigate, useLocation } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()
  useLocation()

  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user") || "null")

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <nav className=" w-full flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-white border border-bold border-gray-300 ">
      <Link to="/" className="text-2xl font-bold">
        Tadka
      </Link>

      <div className="flex flex-wrap items-center gap-8 text-lg font-medium ">
        <Link to="/" className="">Explore</Link>

        {token ? (
          <>
            <Link to="/my-recipes">My Recipes</Link>
            <Link to="/create-recipe" className="bg-orange-400 text-white px-4 py-2 rounded-xl">
              Add Recipe
            </Link>
            <span className="text-gray-600">Hi, {user?.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="bg-orange-400 text-white px-4 py-2 rounded-xl">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
