import { useState } from 'react';
import './Form.css';

function Form({ onAddUser }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    age: '',
    photoUrl: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    // Validación básica
    if (!formData.name || !formData.phone || !formData.email || 
        !formData.address || !formData.age || !formData.photoUrl) {
      setMessage({ 
        type: 'error', 
        text: 'Todos los campos son obligatorios' 
      });
      setIsSubmitting(false);
      return;
    }

    // Enviar datos
    const result = await onAddUser(formData);

    if (result.success) {
      setMessage({ 
        type: 'success', 
        text: 'Usuario creado exitosamente' 
      });
      
      // Limpiar formulario
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        age: '',
        photoUrl: ''
      });
    } else {
      setMessage({ 
        type: 'error', 
        text: `Error: ${result.error}` 
      });
    }

    setIsSubmitting(false);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Nombre completo</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ej: María García"
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Correo electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Ej: maria@email.com"
          disabled={isSubmitting}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">Teléfono</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Ej: +57 300 123 4567"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Edad</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Ej: 25"
            min="1"
            max="120"
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="address">Dirección</label>
        <input
          type="text"
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Ej: Calle 15 #20-30, Pereira"
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="photoUrl">URL de la foto</label>
        <input
          type="url"
          id="photoUrl"
          name="photoUrl"
          value={formData.photoUrl}
          onChange={handleChange}
          placeholder="Ej: https://randomuser.me/api/portraits/women/1.jpg"
          disabled={isSubmitting}
        />
      </div>

      {message.text && (
        <div className={`form-message ${message.type}`}>
          {message.text}
        </div>
      )}

      <button 
        type="submit" 
        className="submit-button"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Guardando...' : 'Crear Usuario'}
      </button>
    </form>
  );
}

export default Form;