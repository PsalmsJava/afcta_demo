import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function ProductionPage() {
    const { farmers, productions, recordProduction, deleteProduction } = useData();
    const [farmerId, setFarmerId] = useState('');
    const [produce, setProduce] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('kg');

    const handleSubmit = (e) => {
        e.preventDefault();
        recordProduction(farmerId, produce, quantity, unit);
        setFarmerId('');
        setProduce('');
        setQuantity('');
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Production</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Record Production</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Farmer</label>
                        <select value={farmerId} onChange={(e) => setFarmerId(e.target.value)} required>
                            <option value="">Select Farmer</option>
                            {farmers.map((f) => (
                                <option key={f.id} value={f.id}>{f.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Produce</label>
                        <input value={produce} onChange={(e) => setProduce(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Quantity</label>
                        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Unit</label>
                        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                            <option value="kg">kg</option>
                            <option value="litres">litres</option>
                            <option value="pieces">pieces</option>
                            <option value="crates">crates</option>
                        </select>
                    </div>
                    <button type="submit">Record Production</button>
                </form>
            </div>

            <div className="card">
                <h2>Production History</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Farmer</th>
                            <th>Produce</th>
                            <th>Quantity</th>
                            <th>Unit</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productions.map((p) => {
                            const farmer = farmers.find((f) => f.id === p.farmerId);
                            return (
                                <tr key={p.id}>
                                    <td>{farmer?.name || 'Unknown'}</td>
                                    <td>{p.produce}</td>
                                    <td>{p.quantity}</td>
                                    <td>{p.unit}</td>
                                    <td><span className="badge active">{p.status}</span></td>
                                    <td>
                                        <button onClick={() => deleteProduction(p.id)} className="danger">Delete</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}