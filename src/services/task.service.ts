import Task, { ITask } from "../models/Task.entity";
import { AppError } from "../utils/AppError";

export class TaskService {
  constructor() {}

  async findAll(): Promise<ITask[]> {
    try {
      return await Task.find();
    } catch (error) {
      throw new AppError(500, "DB_FETCH_ERROR", "Failed to fetch tasks");
    }
  }

  async findOne(id: string): Promise<ITask | null> {
    try {
      const task = await Task.findOne({ where: { id } });
      if (!task) {
        // errores personalizados
        throw new AppError(
          404,
          "TASK_NOT_FOUND",
          `Task with id ${id} not found`
        );
      }
      return task;
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "DB_FETCH_ERROR", "Failed to fetch task by ID");
    }
  }

  async create(body: ITask) {}

  async update(id: string, body: ITask) {}

  async delete(id: string) {}
}
