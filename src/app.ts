import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import { setupSwagger } from "./docs/swagger";
import indexRoutes from "./routes/index.router";

dotenv.config();

const app = express();
app.use(cors()); // peticiones de otros dominios
app.use(express.json());

// config de Swagger
// setupSwagger(app);

app.use("/api", indexRoutes);

export default app;
