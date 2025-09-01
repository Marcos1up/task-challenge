import { Schema, model, Document } from "mongoose";

// interface para ts
export interface ITask extends Document {
  title: string;
  description: string;
  done: boolean;
}

const taskSchema = new Schema(
  {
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

export default model<ITask>("Task", taskSchema);
