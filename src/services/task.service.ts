import Task, { ITask } from "../models/Task.entity";
import { AppError } from "../utils/AppError";

export class TaskService {
  constructor() {}

  async findAll(): Promise<ITask[]> {
    try {
      return await Task.find();
    } catch (error: any) {
      throw new AppError(500, "DB_FETCH_ERROR", "Failed to fetch tasks");
    }
  }

  async findOne(id: string): Promise<ITask | null> {
    try {
      const task = await Task.findOne({ where: { id } });
      if (!task)
        throw new AppError(
          404,
          "TASK_NOT_FOUND",
          `Task with id ${id} not found`
        );

      return task;
    } catch (error: any) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "DB_FETCH_ERROR", "Failed to fetch task by ID");
    }
  }

  async create(body: Partial<ITask>): Promise<ITask> {
    try {
      // validaciones
      if (!body || typeof body !== "object")
        throw new AppError(400, "INVALID_BODY", "Request body is invalid");
      if (!body.title?.trim())
        throw new AppError(400, "MISSING_TITLE", "Title is required");
      if (!body.description?.trim())
        throw new AppError(
          400,
          "MISSING_DESCRIPTION",
          "Description is required"
        );

      // DTO
      const taskData = {
        title: body.title.trim(),
        description: body.description.trim(),
        completed: body.completed || false,
      };

      const task = await Task.create(taskData);

      return task;
    } catch (error: any) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "DB_CREATE_ERROR", "Failed to create task");
    }
  }

  async update(id: string, body: Partial<ITask>): Promise<ITask | null> {
    try {
      // console.log("TaskService - UPDATE:", id, body);

      const task = await Task.findOne({ where: { id } });
      if (!task)
        throw new AppError(
          404,
          "TASK_NOT_FOUND",
          `Task with id ${id} not found`
        );

      // actualizar solo los campos dados
      const updateData: Partial<ITask> = {};
      if (body.title !== undefined) updateData.title = body.title.trim();
      if (body.description !== undefined)
        updateData.description = body.description.trim();
      if (body.completed !== undefined) updateData.completed = body.completed;

      await Task.updateOne({ id }, updateData);

      // task actualizada
      const updatedTask = await Task.findOne({ where: { id } });
      return updatedTask;
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "DB_UPDATE_ERROR", "Failed to update task");
    }
  }

  async delete(id: string): Promise<void> {
    try {
      // console.log("TaskService - DELETE:", id);

      const task = await Task.findOne({ where: { id } });
      if (!task)
        throw new AppError(
          404,
          "TASK_NOT_FOUND",
          `Task with id ${id} not found`
        );

      await Task.deleteOne({ id });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "DB_DELETE_ERROR", "Failed to delete task");
    }
  }
}
