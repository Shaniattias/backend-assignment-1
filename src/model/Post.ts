import { Schema, model, Types } from "mongoose";

export interface IPost {
  sender: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const postSchema = new Schema<IPost>(
  {
    sender: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default model<IPost>("Post", postSchema);
