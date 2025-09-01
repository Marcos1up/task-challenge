import mongoose, { Schema, model, Document } from "mongoose";

// interface para ts
export interface ITask extends Document {
  title: string;
  description: string;
  done: boolean;
}

const taskSchema = new Schema(
  {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true, // sin espacios en blanco
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    done: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Task = model<ITask>("Task", taskSchema);
export default Task;
