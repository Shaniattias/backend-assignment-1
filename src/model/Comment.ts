import { Schema, model, Types } from "mongoose";

export interface IComment {
  postId: Types.ObjectId;
  sender: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const commentSchema = new Schema<IComment>(
  {
    postId: { type: Schema.Types.ObjectId, ref: "Post", required: true },
    sender: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default model<IComment>("Comment", commentSchema);
