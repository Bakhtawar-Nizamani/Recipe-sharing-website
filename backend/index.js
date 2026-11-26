import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./db/connection.js"
import userRouter from "./routes/userRoutes.js"
import recipeRouter from "./routes/recipeRoutes.js"
dotenv.config()

const app = express()
const port = process.env.PORT || 5000

connectDB()

const corsOptions = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],      
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,                                                
}
app.use(cors(corsOptions))
app.use(express.json())
app.use("/api/user", userRouter)
app.use("/api/recipe",recipeRouter)


app.listen(port,()=>{
    console.log(`Listening on port ${port}`)
})