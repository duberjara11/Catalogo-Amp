import mongoose, { Schema, Document, Model } from 'mongoose';
import { generateSlug } from '@/lib/utils';

export interface ICategory extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  image: string;
  description?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: [50, 'El nombre no puede tener más de 50 caracteres'],
    },
    slug: {
      type: String,
      required: [true, 'El slug es requerido'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: {
      type: String,
      default: '/images/placeholder-category.jpg',
    },
    description: {
      type: String,
      maxlength: [200, 'La descripción no puede tener más de 200 caracteres'],
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Índices para búsquedas optimizadas
CategorySchema.index({ slug: 1 });
CategorySchema.index({ isActive: 1, order: 1 });

// Método estático para generar slug
CategorySchema.statics.generateSlug = function (name: string): string {
  return generateSlug(name);
};

const Category: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
