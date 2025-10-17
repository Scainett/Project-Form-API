# API de Usuarios

API REST construida con Node.js y Express para la gestión de usuarios.

## 🚀 Instalación

```bash
npm install
```

## 📦 Dependencias

- **express**: Framework web para Node.js
- **cors**: Middleware para habilitar CORS
- **nodemon**: Herramienta de desarrollo para reiniciar el servidor automáticamente

## ▶️ Ejecución

### Modo desarrollo (con nodemon)
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## 🛣️ Endpoints

### GET /users
Obtiene la lista completa de usuarios.

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "name": "María García",
    "phone": "+57 300 123 4567",
    "email": "maria.garcia@email.com",
    "address": "Calle 15 #20-30, Pereira",
    "age": 28,
    "photoUrl": "https://randomuser.me/api/portraits/women/1.jpg"
  }
]
```

### POST /users
Crea un nuevo usuario y lo inserta al inicio de la lista.

**Body del request:**
```json
{
  "name": "Juan Pérez",
  "phone": "+57 300 111 2222",
  "email": "juan.perez@email.com",
  "address": "Calle 10 #5-20, Pereira",
  "age": 30,
  "photoUrl": "https://randomuser.me/api/portraits/men/10.jpg"
}
```

**Respuesta exitosa (201):**
```json
{
  "id": 6,
  "name": "Juan Pérez",
  "phone": "+57 300 111 2222",
  "email": "juan.perez@email.com",
  "address": "Calle 10 #5-20, Pereira",
  "age": 30,
  "photoUrl": "https://randomuser.me/api/portraits/men/10.jpg"
}
```

**Respuesta de error (400):**
```json
{
  "error": "Todos los campos son requeridos"
}
```

## 📝 Estructura del Proyecto

```
users-api/
├── server.js          # Archivo principal del servidor
├── package.json       # Configuración y dependencias
└── README.md         # Documentación
```

## 🔧 Funcionalidades

- ✅ Listado de usuarios
- ✅ Creación de usuarios
- ✅ Validación de campos requeridos
- ✅ Inserción de nuevos usuarios al inicio del arreglo
- ✅ Generación automática de IDs
- ✅ CORS habilitado para permitir peticiones desde el frontend

## 💡 Notas

- Los datos se almacenan en memoria, por lo que se reinician al reiniciar el servidor
- Para datos persistentes, se puede integrar una base de datos como MongoDB o PostgreSQL
- Los datos iniciales pueden ser reemplazados con datos generados desde [Mockaroo](https://www.mockaroo.com/)