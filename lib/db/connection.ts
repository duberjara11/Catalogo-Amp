import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose | null> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Conecta a MongoDB con caché de conexión para entornos serverless
 * @returns Instancia de mongoose o null si no hay URI configurada
 */
async function dbConnect(): Promise<typeof mongoose | null> {
  // Si no hay MONGODB_URI, retornar null (usar datos de ejemplo)
  if (!MONGODB_URI) {
    console.log('⚠️ MongoDB no configurado - usando datos de ejemplo');
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log('✅ Conectado a MongoDB');
      return mongooseInstance;
    }).catch((error: Error) => {
      console.log('⚠️ Error conectando a MongoDB:', error.message);
      cached.promise = null;
      return null;
    });
  }

  try {
    const result = await cached.promise;
    cached.conn = result;
  } catch (e) {
    cached.promise = null;
    console.log('⚠️ Error conectando a MongoDB - usando datos de ejemplo');
    return null;
  }

  return cached.conn;
}

/**
 * Verifica si hay conexión activa a MongoDB
 */
export function isConnected(): boolean {
  return cached.conn !== null && mongoose.connection.readyState === 1;
}

export default dbConnect;
