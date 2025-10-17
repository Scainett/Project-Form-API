import './User.css';

function User({ user }) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <img 
          src={user.photoUrl} 
          alt={user.name}
          className="user-photo"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150/cccccc/666666?text=User';
          }}
        />
      </div>
      
      <div className="user-card-body">
        <h3 className="user-name">{user.name}</h3>
        
        <div className="user-info">
          <div className="info-item">
            <span className="info-icon">📧</span>
            <span className="info-text">{user.email}</span>
          </div>
          
          <div className="info-item">
            <span className="info-icon">📱</span>
            <span className="info-text">{user.phone}</span>
          </div>
          
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span className="info-text">{user.address}</span>
          </div>
          
          <div className="info-item">
            <span className="info-icon">🎂</span>
            <span className="info-text">{user.age} años</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default User;