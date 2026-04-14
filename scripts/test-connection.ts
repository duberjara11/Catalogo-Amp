// Script para probar la conexión a MongoDB
// Ejecutar con: npx tsx scripts/test-connection.ts

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

console.log('🔍 Verificando configuración...\n');

// Verificar que existe MONGODB_URI
if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI no está definida en .env.local');
  process.exit(1);
}

// Verificar formato de la URI
console.log('📋 Análisis de la URI:');
console.log('   URI (parcial):', MONGODB_URI.substring(0, 50) + '...');

if (MONGODB_URI.includes('<db_password>') || MONGODB_URI.includes('<password>')) {
  console.error('\n❌ ERROR: Tu URI contiene "<db_password>" o "<password>"');
  console.error('   Debes reemplazarlo con tu contraseña real de MongoDB Atlas');
  console.error('\n   Ejemplo correcto:');
  console.error('   mongodb+srv://usuario:MiPasswordReal@cluster0.xxxxx.mongodb.net/Catalogo');
  process.exit(1);
}

// Verificar si tiene nombre de base de datos (soporta URI directa y SRV)
const dbNameMatch = MONGODB_URI.match(/\.mongodb\.net(?::\d+)?\/([^?]*)/);
const dbName = dbNameMatch ? dbNameMatch[1] : '';

if (!dbName) {
  console.warn('\n⚠️  ADVERTENCIA: No especificaste nombre de base de datos');
  console.warn('   Tu URI debería incluir /Catalogo');
}

console.log('   Base de datos:', dbName || '(no especificada)');

// Intentar conexión
console.log('\n🔌 Intentando conectar a MongoDB...\n');

async function testConnection() {
  try {
    const startTime = Date.now();
    
    await mongoose.connect(MONGODB_URI!, {
      serverSelectionTimeoutMS: 10000, // 10 segundos timeout
    });
    
    const endTime = Date.now();
    console.log(`✅ ¡Conexión exitosa! (${endTime - startTime}ms)`);
    
    // Verificar colecciones existentes
    const collections = await mongoose.connection.db!.listCollections().toArray();
    console.log('\n📂 Colecciones encontradas:');
    
    if (collections.length === 0) {
      console.log('   (ninguna - base de datos vacía)');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    // Contar documentos si existen
    for (const col of collections) {
      const count = await mongoose.connection.db!.collection(col.name).countDocuments();
      console.log(`     ${col.name}: ${count} documentos`);
    }
    
  } catch (error: any) {
    console.error('❌ Error de conexión:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Posibles soluciones:');
      console.log('   1. Verifica tu conexión a internet');
      console.log('   2. Revisa si el cluster de MongoDB Atlas está activo');
      console.log('   3. En MongoDB Atlas → Network Access → Agrega tu IP o 0.0.0.0/0');
      console.log('   4. Verifica que la contraseña sea correcta');
    }
    
    if (error.message.includes('Authentication failed')) {
      console.log('\n💡 Error de autenticación:');
      console.log('   - Usuario o contraseña incorrectos');
      console.log('   - Ve a MongoDB Atlas → Database Access → Verifica credenciales');
    }
    
  } finally {
    await mongoose.disconnect();
    console.log('\n👋 Desconectado');
    process.exit(0);
  }
}

testConnection();
