import { Router } from "express";
import taskRouter from "./task.route";



const appRouter=Router()
appRouter.use("/todo",taskRouter)



export default appRouter