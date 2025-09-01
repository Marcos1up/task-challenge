import { Router } from "express";
import { TaskController } from "../controllers/task.controller";

const router = Router();
const taskController = new TaskController();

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
 * tags: [Task]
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
router.get("/", taskController.findAll);

/**
 * @swagger
 * /api/tasks/{id}:
 * get:
 * summary: Obtiene una tarea por su ID
 * tags: [Task]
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
router.get("/:id", taskController.findOne);

/**
 * @swagger
 * /api/tasks:
 * post:
 * summary: Crea una nueva tarea
 * tags: [Task]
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
router.post("/", taskController.create);

/**
 * @swagger
 * /api/tasks/{id}:
 * put:
 * summary: Actualiza una tarea existente
 * tags: [Task]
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
router.put("/:id", taskController.update);

/**
 * @swagger
 * /api/tasks/{id}:
 * delete:
 * summary: Elimina una tarea
 * tags: [Task]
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
router.delete("/:id", taskController.deleteTask);

export default router;
