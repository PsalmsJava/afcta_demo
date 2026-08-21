import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function SalesPage() {
    const {
        productions, stores, marketers, farmers, sales, recordSale, deleteSale,
    } = useData();
    const [productionId, setProductionId] = useState('');
    const [storeId, setStoreId] = useState('');
    const [marketerId, setMarketerId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unitPrice, setUnitPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        recordSale(productionId, storeId, marketerId, quantity, unitPrice);
        setProductionId('');
        setStoreId('');
        setMarketerId('');
        setQuantity('');
        setUnitPrice('');
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Sales</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Record Sale</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Production</label>
                        <select value={productionId} onChange={(e) => setProductionId(e.target.value)} required>
                            <option value="">Select Production</option>
                            {productions.map((p) => (
                                <option key={p.id} value={p.id}>
                                    #{p.id} - {p.produce} ({p.quantity} {p.unit})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Store</label>
                        <select value={storeId} onChange={(e) => setStoreId(e.target.value)} required>
                            <option value="">Select Store</option>
                            {stores.map((s) => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Marketer</label>
                        <select value={marketerId} onChange={(e) => setMarketerId(e.target.value)} required>
                            <option value="">Select Marketer</option>
                            {marketers.map((m) => (
                                <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Quantity Sold</label>
                        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Unit Price ($)</label>
                        <input type="number" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} required />
                    </div>
                    <button type="submit">Record Sale</button>
                </form>
            </div>

            <div className="card">
                <h2>Sales History</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Production</th>
                            <th>Store</th>
                            <th>Marketer</th>
                            <th>Quantity</th>
                            <th>Total</th>
                            <th>Investor Repayment</th>
                            <th>Farmer Profit</th>
                            <th>Marketer Commission</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.map((s) => {
                            const production = productions.find((p) => p.id === s.productionId);
                            const store = stores.find((st) => st.id === s.storeId);
                            const marketer = marketers.find((m) => m.id === s.marketerId);
                            const farmer = farmers.find((f) => f.id === production?.farmerId);
                            return (
                                <tr key={s.id}>
                                    <td>{s.date}</td>
                                    <td>
                                        {production?.produce || 'Unknown'} ({farmer?.name || 'N/A'})
                                    </td>
                                    <td>{store?.name || 'N/A'}</td>
                                    <td>{marketer?.name || 'N/A'}</td>
                                    <td>{s.quantity}</td>
                                    <td>${s.total}</td>
                                    <td>${s.investorRepayment}</td>
                                    <td>${s.farmerProfit}</td>
                                    <td>${s.marketerCommission}</td>
                                    <td>
                                        <button onClick={() => deleteSale(s.id)} className="danger">Delete</button>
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