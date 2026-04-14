import bcrypt from 'bcryptjs';

async function hashPassword() {
  const password = '123456';
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);
  
  console.log('Contraseña original:', password);
  console.log('Contraseña hasheada:', hashedPassword);
  console.log('\n--- Copia este valor en MongoDB Atlas ---');
  console.log('En el campo "password" del usuario, reemplaza "123456" por:');
  console.log(hashedPassword);
}

hashPassword();
