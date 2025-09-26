import React, { useEffect, useState } from 'react';
import '../styles/ManageUsers.css';

function UserList() {
    const [users, setUsers] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [formData, setFormData] = useState({ nome: '', cognome: '', email: '' });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/users');
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error('Errore nel recupero degli utenti:', error);
        }
    };

    const handleDelete = async (userId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setUsers(users.filter(user => user.id !== userId));
            } else {
                console.error('Errore durante l\'eliminazione dell\'utente');
            }
        } catch (error) {
            console.error('Errore nella richiesta di eliminazione:', error);
        }
    };

    const handleEditClick = (user) => {
        setIsEditing(true);
        setCurrentUser(user);
        setFormData({ nome: user.nome, cognome: user.cognome, email: user.email });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/users/${currentUser.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                setUsers(users.map(user => user.id === currentUser.id ? { ...user, ...formData } : user));
                setIsEditing(false);
                setCurrentUser(null);
            } else {
                console.error('Errore durante l\'aggiornamento dell\'utente');
            }
        } catch (error) {
            console.error('Errore durante la richiesta di aggiornamento:', error);
        }
    };

    return (
        <div>
            <h1>Lista Utenti</h1>
            <ul>
                {Array.isArray(users) && users.length > 0 ? (
                    users.map(user => (
                        <li key={user.id} className="user-item">
                            <span className="user-info">{user.nome} {user.cognome} - {user.email}</span>
                            <button onClick={() => handleEditClick(user)} className="edit-button">Modifica</button>
                            <button onClick={() => handleDelete(user.id)} className="delete-button">Elimina</button>
                        </li>
                    ))
                ) : (
                    <li>Nessun utente disponibile</li>
                )}
            </ul>

            {isEditing && (
                <div className="edit-form-overlay">
                    <div className="edit-form">
                        <h2>Modifica Utente</h2>
                        <form onSubmit={handleEditSubmit}>
                            <label>
                                Nome:
                                <input
                                    type="text"
                                    name="nome"
                                    value={formData.nome}
                                    onChange={handleInputChange}
                                />
                            </label>
                            <label>
                                Cognome:
                                <input
                                    type="text"
                                    name="cognome"
                                    value={formData.cognome}
                                    onChange={handleInputChange}
                                />
                            </label>
                            <label>
                                Email:
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </label>
                            <button type="submit" className="save-button">Salva</button>
                            <button type="button" onClick={() => setIsEditing(false)} className="cancel-button">Annulla</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UserList;
