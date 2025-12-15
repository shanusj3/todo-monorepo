import { Router } from "express";
import * as todoController from "../controller/task.controller"

const taskRouter=Router()
taskRouter.get("/",todoController.getAllTodosController)
taskRouter.post("/",todoController.createTodoController)
taskRouter.put("/:id",todoController.updateTodoController)
taskRouter.delete("/:id",todoController.deleteTodoController)
taskRouter.get("/:id",todoController.getTodoByIdController)


export default taskRouter