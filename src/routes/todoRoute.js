import { createTodo, getAll } from "../controllers/todoController.js"
import { hasToken } from "../middleware/hasToken.js"
import express from "express"

const todoRoute=express.Router()


todoRoute.post("/create",hasToken,createTodo)
todoRoute.get("/get",hasToken,getAll)



export default todoRoute