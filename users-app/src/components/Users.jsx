import User from './User';
import './Users.css';

function Users({ users }) {
  if (users.length === 0) {
    return (
      <div className="no-users">
        <p>No hay usuarios registrados</p>
        <p>👆 Agrega el primer usuario usando el formulario</p>
      </div>
    );
  }

  return (
    <div className="users-container">
      {users.map((user) => (
        <User key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Users;