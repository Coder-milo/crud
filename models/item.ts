import { Schema, model, models, Document } from "mongoose";

export interface IItem extends Document {
  name: string;
  description?: string;
  createdAt: Date;
}

const ItemSchema = new Schema<IItem>({
  name: { type: String, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
});

export default models.Item || model<IItem>("Item", ItemSchema);
