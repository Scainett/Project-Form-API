import { useState, useEffect } from 'react';
import Users from './components/Users';
import Form from './components/Form';
import './App.css';

const API_URL = 'http://localhost:3001/users';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Obtener usuarios al cargar el componente
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error('Error al obtener los usuarios');
      }
      
      const data = await response.json();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Función para agregar un nuevo usuario
  const addUser = async (newUser) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        throw new Error('Error al crear el usuario');
      }

      const createdUser = await response.json();
      
      // Agregar el nuevo usuario al inicio del estado
      setUsers([createdUser, ...users]);
      
      return { success: true };
    } catch (err) {
      console.error('Error:', err);
      return { success: false, error: err.message };
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Gestión de Usuarios</h1>
        <p>Sistema de administración de usuarios</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <h2>➕ Agregar Nuevo Usuario</h2>
          <Form onAddUser={addUser} />
        </section>

        <section className="users-section">
          <h2>👥 Lista de Usuarios ({users.length})</h2>
          
          {loading && (
            <div className="loading">
              <p>Cargando usuarios...</p>
            </div>
          )}

          {error && (
            <div className="error">
              <p>❌ {error}</p>
              <button onClick={fetchUsers}>Reintentar</button>
            </div>
          )}

          {!loading && !error && <Users users={users} />}
        </section>
      </main>
    </div>
  );
}

export default App;