import { TodoModel } from "../models/task.model";
import createHttpError from "http-errors";



interface PaginationQuery {
  page?: number;
  limit?: number;
}

interface CreateTodoPayload {
  title: string;
  description?: string;
}

interface UpdateTodoPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}


export async function createTodoService(payload: CreateTodoPayload) {
  const { title, description } = payload;

  if (!title || title.trim() === "") {
    throw createHttpError(400, "Title is required");
  }

  const todo = await TodoModel.create({
    title: title.trim(),
    description: description?.trim() || "",
    completed: false
  });

  return todo;
}


export async function getAllTodosService(query: PaginationQuery) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Number(query.limit) || 10, 100);
  const skip = (page - 1) * limit;

  const [todos, total] = await Promise.all([
    TodoModel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    TodoModel.countDocuments()
  ]);

  return {
    data: todos,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1
    }
  };
}


export async function getTodoByIdService(todoId: string) {
  if (!todoId) {
    throw createHttpError(400, "Todo ID is required");
  }

  const todo = await TodoModel.findById(todoId).lean();

  if (!todo) {
    throw createHttpError(404, "Todo not found");
  }

  return todo;
}

/* ----------------------------------
   UPDATE TODO (CONTENT + STATUS)
----------------------------------- */
export async function updateTodoService(
  todoId: string,
  payload: UpdateTodoPayload
) {
  if (!todoId) {
    throw createHttpError(400, "Todo ID is required");
  }

  const updateData: UpdateTodoPayload = {};

  // Validate & update title
  if (payload.title !== undefined) {
    if (payload.title.trim() === "") {
      throw createHttpError(400, "Title cannot be empty");
    }
    updateData.title = payload.title.trim();
  }

  // Update description
  if (payload.description !== undefined) {
    updateData.description = payload.description.trim();
  }

  // Update completed status
  if (payload.completed !== undefined) {
    updateData.completed = payload.completed;
  }

  if (Object.keys(updateData).length === 0) {
    throw createHttpError(400, "No valid fields to update");
  }

  const updatedTodo = await TodoModel.findByIdAndUpdate(
    todoId,
    { $set: updateData },
    { new: true }
  ).lean();

  if (!updatedTodo) {
    throw createHttpError(404, "Todo not found");
  }

  return updatedTodo;
}

/* ----------------------------------
   DELETE TODO
----------------------------------- */
export async function deleteTodoService(todoId: string) {
  if (!todoId) {
    throw createHttpError(400, "Todo ID is required");
  }

  const deletedTodo = await TodoModel.findByIdAndDelete(todoId).lean();

  if (!deletedTodo) {
    throw createHttpError(404, "Todo not found");
  }

  return {
    message: "Todo deleted successfully"
  };
}
