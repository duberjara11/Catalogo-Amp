import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  category: mongoose.Types.ObjectId;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockQuantity: number;
  isFeatured: boolean;
  isActive: boolean;
  tags: string[];
  // Preparación para Google Drive
  googleDriveId?: string;
  googleDriveFolderId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: [100, 'El nombre no puede tener más de 100 caracteres'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'El precio es requerido'],
      min: [0, 'El precio no puede ser negativo'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'El precio original no puede ser negativo'],
    },
    description: {
      type: String,
      required: [true, 'La descripción es requerida'],
      maxlength: [1000, 'La descripción no puede tener más de 1000 caracteres'],
    },
    images: {
      type: [String],
      default: ['/images/placeholder-product.jpg'],
      validate: {
        validator: function (v: string[]) {
          return v.length <= 10;
        },
        message: 'No puedes subir más de 10 imágenes',
      },
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'La categoría es requerida'],
    },
    sizes: {
      type: [String],
      default: [],
    },
    colors: {
      type: [String],
      default: [],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    stockQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    // Campos preparados para Google Drive
    googleDriveId: {
      type: String,
      sparse: true,
    },
    googleDriveFolderId: {
      type: String,
      sparse: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generar slug antes de guardar
ProductSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + '-' + Date.now().toString(36);
  }
  next();
});

// Índices para búsquedas optimizadas
ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ slug: 1 });
ProductSchema.index({ isFeatured: 1, isActive: 1 });
ProductSchema.index({ isActive: 1, createdAt: -1 }); // Productos recientes
ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });
ProductSchema.index({ googleDriveId: 1 }, { sparse: true });

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;

//comentario de prueba