import { Request, Response, NextFunction } from "express";
import {
  createTodoService,
  getAllTodosService,
  getTodoByIdService,
  updateTodoService,
  deleteTodoService
} from "../services/task.services";


export async function createTodoController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const todo = await createTodoService(req.body);

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: todo
    });
  } catch (error) {
    next(error);
  }
}


export async function getAllTodosController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await getAllTodosService({
      page: Number(req.query.page),
      limit: Number(req.query.limit)
    });

    res.status(200).json({
      success: true,
      message: "Todos fetched successfully",
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
}


export async function getTodoByIdController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const todo = await getTodoByIdService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Todo fetched successfully",
      data: todo
    });
  } catch (error) {
    next(error);
  }
}


export async function updateTodoController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const updatedTodo = await updateTodoService(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteTodoController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await deleteTodoService(req.params.id);

    res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error) {
    next(error);
  }
}
