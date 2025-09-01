import mongoose from "mongoose";

// conectar a mongodb
const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;

    // notificar problemas con .env
    if (!mongoUri) {
      console.error(
        "Error: MONGO_URI no esta definida en las variables de entorno."
      );
      process.exit(1);
    }
    await mongoose.connect(mongoUri);

    console.log("✅ mongodb conectado");
  } catch (error) {
    if (error instanceof Error) {
      console.error("❌ error al conectar a mongodb:", error.message);
    } else {
      // error desconocido
      console.error("❌ error desconocido al conectar a mongodb:", error);
    }
    process.exit(1); // salir si no conecta
  }
};

export default connectDB;
