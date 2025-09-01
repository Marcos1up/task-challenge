import { Router } from "express";
import taskRouter from "./task.routes";
// import userRouter from "./user.router";

const indexRouter = Router();

indexRouter.use("/tasks", taskRouter);
// indexRouter.use("/users", userRouter);

export default indexRouter;
