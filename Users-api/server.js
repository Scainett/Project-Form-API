import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Datos iniciales de usuarios
let users = [
  {
    id: 1,
    name: "María García",
    phone: "+57 300 123 4567",
    email: "maria.garcia@email.com",
    address: "Calle 15 #20-30, Pereira",
    age: 28,
    photoUrl: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    phone: "+57 310 234 5678",
    email: "carlos.rodriguez@email.com",
    address: "Carrera 8 #12-45, Pereira",
    age: 35,
    photoUrl: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    id: 3,
    name: "Ana Martínez",
    phone: "+57 320 345 6789",
    email: "ana.martinez@email.com",
    address: "Avenida 30 de Agosto #50-20, Pereira",
    age: 24,
    photoUrl: "https://randomuser.me/api/portraits/women/3.jpg"
  },
  {
    id: 4,
    name: "Diego López",
    phone: "+57 315 456 7890",
    email: "diego.lopez@email.com",
    address: "Calle 25 #10-15, Pereira",
    age: 42,
    photoUrl: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    id: 5,
    name: "Laura Fernández",
    phone: "+57 305 567 8901",
    email: "laura.fernandez@email.com",
    address: "Carrera 14 #18-22, Pereira",
    age: 31,
    photoUrl: "https://randomuser.me/api/portraits/women/5.jpg"
  }
];

// Ruta raíz para verificar que el servidor funciona
app.get('/', (req, res) => {
  res.json({ 
    message: 'API funcionando correctamente',
    endpoints: {
      users: 'GET /users',
      createUser: 'POST /users'
    }
  });
});

// GET - Obtener todos los usuarios
app.get('/users', (req, res) => {
  console.log('GET /users - Enviando usuarios');
  res.json(users);
});

// POST - Crear un nuevo usuario
app.post('/users', (req, res) => {
  console.log('POST /users - Recibiendo nuevo usuario');
  const { name, phone, email, address, age, photoUrl } = req.body;
  
  // Validación básica
  if (!name || !phone || !email || !address || !age || !photoUrl) {
    console.log('Error: Campos incompletos');
    return res.status(400).json({ 
      error: 'Todos los campos son requeridos' 
    });
  }
  
  // Crear nuevo usuario con ID único
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    phone,
    email,
    address,
    age: parseInt(age),
    photoUrl
  };
  
  // Insertar al inicio del arreglo
  users.unshift(newUser);
  console.log('✅ Usuario creado:', newUser.name);
  
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`\nServidor corriendo en http://localhost:${PORT}`);
  console.log(`Prueba GET: http://localhost:${PORT}/users`);
  console.log(`Usuarios iniciales: ${users.length}\n`);
});