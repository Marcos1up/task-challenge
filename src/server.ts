import app from "./app";
import connectDB from "./config/db";

const PORT = process.env.PORT;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    // levantar servidor
    const server = app.listen(PORT, () => {
      console.log(`✅ Servidor corriendo en el puerto: ${PORT}`);
    });

    // si hay alg[un error de node
    server.on("error", (err: NodeJS.ErrnoException) => {
      console.error("❌ Error al iniciar el servidor:", err.message);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error(
        "💥 Error inesperado al levantar el servidor:",
        error.message
      );
    } else {
      console.error("💥 Error inesperado al levantar el servidor:", error);
    }
    process.exit(1); // interrumpe proceso si no puede conectarse a la DB
  }
};

startServer();
