import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function updatePasswords() {
  try {
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      console.error('❌ MONGODB_URI no está definido en .env.local');
      process.exit(1);
    }

    console.log('🔄 Conectando a MongoDB...');
    await mongoose.connect(uri);
    console.log('✅ Conectado a MongoDB');

    const db = mongoose.connection.db;
    if (!db) {
      console.error('❌ No se pudo obtener la conexión a la base de datos');
      process.exit(1);
    }
    const usersCollection = db.collection('users');

    // Obtener todos los usuarios
    const users = await usersCollection.find({}).toArray();
    console.log(`📋 Encontrados ${users.length} usuarios`);

    for (const user of users) {
      const currentPassword = user.password;
      
      // Verificar si la contraseña ya está hasheada (los hashes bcrypt empiezan con $2a$ o $2b$)
      if (currentPassword && !currentPassword.startsWith('$2')) {
        console.log(`🔐 Hasheando contraseña para: ${user.email}`);
        
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(currentPassword, salt);
        
        await usersCollection.updateOne(
          { _id: user._id },
          { $set: { password: hashedPassword, updatedAt: new Date() } }
        );
        
        console.log(`✅ Contraseña actualizada para: ${user.email}`);
      } else {
        console.log(`⏭️  ${user.email} ya tiene contraseña hasheada`);
      }
    }

    console.log('\n🎉 Proceso completado');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

updatePasswords();
