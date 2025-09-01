import { Router } from "express";
import {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/task.controller";

const router = Router();

/**
 * @swagger
 * tags:
 * name: Tareas
 * description: Endpoints para la gestión de tareas
 */

/**
 * @swagger
 * /api/tasks:
 * get:
 * summary: Obtiene todas las tareas
 * tags: [Tareas]
 * responses:
 * 200:
 * description: Lista de tareas
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/Task'
 */
router.get("/tasks", getTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 * get:
 * summary: Obtiene una tarea por su ID
 * tags: [Tareas]
 * parameters:
 * - in: path
 * name: id
 * schema:
 * type: string
 * required: true
 * description: El ID de la tarea
 * responses:
 * 200:
 * description: Detalles de la tarea
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Task'
 * 404:
 * description: Tarea no encontrada
 */
router.get("/tasks/:id", getTaskById);

/**
 * @swagger
 * /api/tasks:
 * post:
 * summary: Crea una nueva tarea
 * tags: [Tareas]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/TaskInput'
 * responses:
 * 201:
 * description: Tarea creada exitosamente
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Task'
 * 400:
 * description: Datos de entrada inválidos
 */
router.post("/tasks", createTask);

/**
 * @swagger
 * /api/tasks/{id}:
 * put:
 * summary: Actualiza una tarea existente
 * tags: [Tareas]
 * parameters:
 * - in: path
 * name: id
 * schema:
 * type: string
 * required: true
 * description: El ID de la tarea a actualizar
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/TaskInput'
 * responses:
 * 200:
 * description: Tarea actualizada
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Task'
 * 404:
 * description: Tarea no encontrada
 */
router.put("/tasks/:id", updateTask);

/**
 * @swagger
 * /api/tasks/{id}:
 * delete:
 * summary: Elimina una tarea
 * tags: [Tareas]
 * parameters:
 * - in: path
 * name: id
 * schema:
 * type: string
 * required: true
 * description: El ID de la tarea a eliminar
 * responses:
 * 204:
 * description: Tarea eliminada (sin contenido)
 * 404:
 * description: Tarea no encontrada
 */
router.delete("/tasks/:id", deleteTask);

export default router;
