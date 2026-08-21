import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function EntitiesPage() {
    const {
        farmers, kitchens, stores, marketers,
        createEntity, updateEntity, deleteEntity,
    } = useData();

    const [type, setType] = useState('Farmer');
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        name: '',
        produce: '',
        cuisine: '',
        location: '',
        specialty: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateEntity(type, editingId, form);
            setEditingId(null);
        } else {
            createEntity(type, form);
        }
        resetForm();
    };

    const resetForm = () => {
        setForm({ name: '', produce: '', cuisine: '', location: '', specialty: '' });
        setEditingId(null);
    };

    const handleEdit = (type, item) => {
        setType(type);
        setEditingId(item.id);
        setForm({
            name: item.name || '',
            produce: item.produce || '',
            cuisine: item.cuisine || '',
            location: item.location || '',
            specialty: item.specialty || '',
        });
    };

    const handleDelete = (type, id) => {
        deleteEntity(type, id);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Entities Management</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>{editingId ? 'Edit' : 'Add'} Entity</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Entity Type</label>
                        <select value={type} onChange={(e) => { setType(e.target.value); resetForm(); }}>
                            <option>Farmer</option>
                            <option>Kitchen</option>
                            <option>Store</option>
                            <option>Marketer</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Name</label>
                        <input name="name" value={form.name} onChange={handleChange} required />
                    </div>

                    {type === 'Farmer' && (
                        <div className="form-group">
                            <label>Produce</label>
                            <input name="produce" value={form.produce} onChange={handleChange} placeholder="e.g., Maize" />
                        </div>
                    )}
                    {type === 'Kitchen' && (
                        <div className="form-group">
                            <label>Cuisine</label>
                            <input name="cuisine" value={form.cuisine} onChange={handleChange} placeholder="e.g., Continental" />
                        </div>
                    )}
                    {type === 'Store' && (
                        <div className="form-group">
                            <label>Location</label>
                            <input name="location" value={form.location} onChange={handleChange} placeholder="e.g., Main Market" />
                        </div>
                    )}
                    {type === 'Marketer' && (
                        <div className="form-group">
                            <label>Specialty</label>
                            <input name="specialty" value={form.specialty} onChange={handleChange} placeholder="e.g., Fresh Produce" />
                        </div>
                    )}

                    <button type="submit">{editingId ? 'Update' : 'Create'} {type}</button>
                    {editingId && <button onClick={resetForm} className="danger">Cancel</button>}
                </form>
            </div>

            {/* Farmers Table */}
            <div className="card">
                <h2>Farmers</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Produce</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {farmers.map((f) => (
                            <tr key={f.id}>
                                <td>{f.name}</td>
                                <td>{f.produce}</td>
                                <td><span className="badge active">{f.status}</span></td>
                                <td>
                                    <button onClick={() => handleEdit('Farmer', f)}>Edit</button>
                                    <button onClick={() => handleDelete('Farmer', f.id)} className="danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Kitchens Table */}
            <div className="card">
                <h2>Kitchens</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Cuisine</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {kitchens.map((k) => (
                            <tr key={k.id}>
                                <td>{k.name}</td>
                                <td>{k.cuisine}</td>
                                <td><span className="badge active">{k.status}</span></td>
                                <td>
                                    <button onClick={() => handleEdit('Kitchen', k)}>Edit</button>
                                    <button onClick={() => handleDelete('Kitchen', k.id)} className="danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Stores Table */}
            <div className="card">
                <h2>Stores</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stores.map((s) => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.location}</td>
                                <td><span className="badge active">{s.status}</span></td>
                                <td>
                                    <button onClick={() => handleEdit('Store', s)}>Edit</button>
                                    <button onClick={() => handleDelete('Store', s.id)} className="danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Marketers Table */}
            <div className="card">
                <h2>Marketers</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Specialty</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marketers.map((m) => (
                            <tr key={m.id}>
                                <td>{m.name}</td>
                                <td>{m.specialty}</td>
                                <td><span className="badge active">{m.status}</span></td>
                                <td>
                                    <button onClick={() => handleEdit('Marketer', m)}>Edit</button>
                                    <button onClick={() => handleDelete('Marketer', m.id)} className="danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}