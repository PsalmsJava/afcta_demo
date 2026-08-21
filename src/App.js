import React, { useState } from 'react';
import './index.css'; // Ensure index.css is imported

// ---------- Seed Data ----------
const initialFarmers = [
    { id: 1, name: 'Green Acres Farm', produce: 'Maize', status: 'Active' },
    { id: 2, name: 'Sunrise Poultry', produce: 'Eggs', status: 'Active' },
];

const initialKitchens = [
    { id: 1, name: 'Tasty Bites Kitchen', cuisine: 'Continental', status: 'Active' },
];

const initialStores = [
    { id: 1, name: 'FlexHub Store - Central', location: 'Main Market', status: 'Active' },
];

const initialMarketers = [
    { id: 1, name: 'Jane Marketer', specialty: 'Fresh Produce', status: 'Active' },
];

const initialInvestments = [
    {
        id: 1,
        investorName: 'John Investor',
        farmerId: 1,
        amount: 5000,
        totalReturn: 6000,
        paidBack: 2500,
        status: 'active',
    },
];

const initialProductions = [
    {
        id: 1,
        farmerId: 1,
        produce: 'Maize',
        quantity: 100,
        unit: 'kg',
        status: 'Harvested',
    },
];

const initialSales = [];

const initialTransactions = [
    {
        id: 1,
        type: 'Investment',
        description: 'John Investor invested in Green Acres Farm',
        amount: 5000,
        date: new Date().toLocaleDateString(),
    },
];

// ---------- Helper Components ----------
function Stat({ title, value }) {
    return (
        <div className="stat">
            <h3>{title}</h3>
            <p>{value}</p>
        </div>
    );
}

function Sidebar({ user, onNavigate, onLogout }) {
    const menuItems = [
        { key: 'dashboard', label: 'Dashboard' },
        { key: 'entities', label: 'Entities' },
        { key: 'investments', label: 'Investments' },
        { key: 'production', label: 'Production' },
        { key: 'sales', label: 'Sales' },
        { key: 'transactions', label: 'Transactions' },
    ];

    return (
        <div className="sidebar">
            <h2>AFCTA Demo</h2>
            {menuItems.map((item) => (
                <button
                    key={item.key}
                    onClick={() => onNavigate(item.key)}
                    style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', color: '#cbd5e1', padding: '10px 15px', borderRadius: '8px', marginBottom: '5px' }}
                >
                    {item.label}
                </button>
            ))}
            <button onClick={onLogout} style={{ marginTop: '20px', width: '100%', background: '#ef4444', color: 'white' }}>
                Logout ({user?.username})
            </button>
        </div>
    );
}

function Layout({ user, onNavigate, onLogout, children }) {
    return (
        <div className="app">
            <Sidebar user={user} onNavigate={onNavigate} onLogout={onLogout} />
            <div className="main">{children}</div>
        </div>
    );
}

function LoginPage({ onLogin, onGoRegister }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(username);
    };

    return (
        <div className="auth-container">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username</label>
                    <input value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" style={{ width: '100%' }}>Login</button>
            </form>
            <div className="toggle" style={{ marginTop: '15px', color: '#94a3b8' }}>
                Don't have an account?{' '}
                <span style={{ color: '#38bdf8', cursor: 'pointer', fontWeight: 'bold' }} onClick={onGoRegister}>
                    Register
                </span>
            </div>
        </div>
    );
}

function RegisterPage({ onRegister, onGoLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onRegister(username);
    };

    return (
        <div className="auth-container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username</label>
                    <input value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" style={{ width: '100%' }}>Register</button>
            </form>
            <div className="toggle" style={{ marginTop: '15px', color: '#94a3b8' }}>
                Already have an account?{' '}
                <span style={{ color: '#38bdf8', cursor: 'pointer', fontWeight: 'bold' }} onClick={onGoLogin}>
                    Login
                </span>
            </div>
        </div>
    );
}

function Dashboard({ investments, sales, transactions, farmers }) {
    const totalInvested = investments.reduce((sum, i) => sum + i.amount, 0);
    const totalRepaid = investments.reduce((sum, i) => sum + i.paidBack, 0);
    const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
    const totalFarmerProfit = sales.reduce((sum, s) => sum + s.farmerProfit, 0);
    const activeFarmers = farmers.filter((f) => f.status === 'Active').length;

    const recentTransactions = transactions.slice(-5).reverse();

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Overview Dashboard</h1>
            <div className="grid">
                <Stat title="Total Invested" value={`$${totalInvested}`} />
                <Stat title="Total Repaid" value={`$${totalRepaid}`} />
                <Stat title="Total Sales" value={`$${totalSales}`} />
                <Stat title="Farmer Profit" value={`$${totalFarmerProfit}`} />
                <Stat title="Active Farmers" value={activeFarmers} />
            </div>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Recent Transactions</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Amount</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentTransactions.map((t) => (
                            <tr key={t.id}>
                                <td>{t.type}</td>
                                <td>{t.description}</td>
                                <td>${t.amount}</td>
                                <td>{t.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function EntitiesPage({ farmers, kitchens, stores, marketers, createEntity, updateEntity, deleteEntity }) {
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

function InvestmentsPage({ farmers, investments, invest, deleteInvestment }) {
    const [investorName, setInvestorName] = useState('');
    const [farmerId, setFarmerId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        invest(investorName, farmerId, amount);
        setInvestorName('');
        setFarmerId('');
        setAmount('');
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Investments</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>New Investment</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Investor Name</label>
                        <input value={investorName} onChange={(e) => setInvestorName(e.target.value)} required />
                    </div>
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
                        <label>Amount ($)</label>
                        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
                    </div>
                    <button type="submit">Invest</button>
                </form>
            </div>

            <div className="card">
                <h2>Investment Portfolio</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Investor</th>
                            <th>Farmer</th>
                            <th>Amount</th>
                            <th>Expected Return</th>
                            <th>Paid Back</th>
                            <th>Progress</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {investments.map((inv) => {
                            const farmer = farmers.find((f) => f.id === inv.farmerId);
                            const progress = Math.min(100, (inv.paidBack / inv.totalReturn) * 100);
                            return (
                                <tr key={inv.id}>
                                    <td>{inv.investorName}</td>
                                    <td>{farmer?.name || 'Unknown'}</td>
                                    <td>${inv.amount}</td>
                                    <td>${inv.totalReturn}</td>
                                    <td>${inv.paidBack}</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${inv.status === 'active' ? 'active' : 'completed'}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button onClick={() => deleteInvestment(inv.id)} className="danger">Delete</button>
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

function ProductionPage({ farmers, productions, recordProduction, deleteProduction }) {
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

function SalesPage({ productions, stores, marketers, farmers, sales, recordSale, deleteSale }) {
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

function TransactionsPage({ transactions }) {
    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Transactions</h1>
            <div className="card">
                <table>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Amount</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.slice().reverse().map((t) => (
                            <tr key={t.id}>
                                <td>{t.type}</td>
                                <td>{t.description}</td>
                                <td>${t.amount}</td>
                                <td>{t.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ---------- Main App ----------
function App() {
    const [currentPage, setCurrentPage] = useState('login');
    const [user, setUser] = useState(null);

    const [farmers, setFarmers] = useState(initialFarmers);
    const [kitchens, setKitchens] = useState(initialKitchens);
    const [stores, setStores] = useState(initialStores);
    const [marketers, setMarketers] = useState(initialMarketers);
    const [investments, setInvestments] = useState(initialInvestments);
    const [productions, setProductions] = useState(initialProductions);
    const [sales, setSales] = useState(initialSales);
    const [transactions, setTransactions] = useState(initialTransactions);

    const login = (username) => {
        setUser({ username });
        setCurrentPage('dashboard');
    };

    const register = (username) => {
        setUser({ username });
        setCurrentPage('dashboard');
    };

    const logout = () => {
        setUser(null);
        setCurrentPage('login');
    };

    const createEntity = (type, data) => {
        const id = Date.now() + Math.random();
        let description = `${type} registered: ${data.name}`;

        switch (type) {
            case 'Farmer':
                setFarmers([...farmers, { id, name: data.name, produce: data.produce, status: 'Active' }]);
                break;
            case 'Kitchen':
                setKitchens([...kitchens, { id, name: data.name, cuisine: data.cuisine, status: 'Active' }]);
                break;
            case 'Store':
                setStores([...stores, { id, name: data.name, location: data.location, status: 'Active' }]);
                break;
            case 'Marketer':
                setMarketers([...marketers, { id, name: data.name, specialty: data.specialty, status: 'Active' }]);
                break;
            default:
                break;
        }

        setTransactions([...transactions, { id, type: 'Registration', description, amount: 0, date: new Date().toLocaleDateString() }]);
    };

    const updateEntity = (type, id, data) => {
        switch (type) {
            case 'Farmer':
                setFarmers(farmers.map(f => f.id === id ? { ...f, ...data } : f));
                break;
            case 'Kitchen':
                setKitchens(kitchens.map(k => k.id === id ? { ...k, ...data } : k));
                break;
            case 'Store':
                setStores(stores.map(s => s.id === id ? { ...s, ...data } : s));
                break;
            case 'Marketer':
                setMarketers(marketers.map(m => m.id === id ? { ...m, ...data } : m));
                break;
            default:
                break;
        }
    };

    const deleteEntity = (type, id) => {
        switch (type) {
            case 'Farmer':
                setFarmers(farmers.filter(f => f.id !== id));
                break;
            case 'Kitchen':
                setKitchens(kitchens.filter(k => k.id !== id));
                break;
            case 'Store':
                setStores(stores.filter(s => s.id !== id));
                break;
            case 'Marketer':
                setMarketers(marketers.filter(m => m.id !== id));
                break;
            default:
                break;
        }
    };

    const invest = (investorName, farmerId, amount) => {
        const farmer = farmers.find((f) => f.id === Number(farmerId));
        const totalReturn = amount * 1.2;
        const newInvestment = {
            id: Date.now() + Math.random(),
            investorName,
            farmerId: Number(farmerId),
            amount: Number(amount),
            totalReturn,
            paidBack: 0,
            status: 'active',
        };
        setInvestments([...investments, newInvestment]);
        setTransactions([...transactions, {
            id: Date.now() + Math.random(),
            type: 'Investment',
            description: `${investorName} invested $${amount} in ${farmer?.name || 'Unknown Farmer'}`,
            amount: Number(amount),
            date: new Date().toLocaleDateString(),
        }]);
    };

    const deleteInvestment = (id) => {
        setInvestments(investments.filter(inv => inv.id !== id));
    };

    const recordProduction = (farmerId, produce, quantity, unit) => {
        const farmer = farmers.find((f) => f.id === Number(farmerId));
        const newProduction = {
            id: Date.now() + Math.random(),
            farmerId: Number(farmerId),
            produce,
            quantity: Number(quantity),
            unit,
            status: 'Harvested',
        };
        setProductions([...productions, newProduction]);
        setTransactions([...transactions, {
            id: Date.now() + Math.random(),
            type: 'Production',
            description: `${farmer?.name || 'Farmer'} produced ${quantity}${unit} of ${produce}`,
            amount: 0,
            date: new Date().toLocaleDateString(),
        }]);
    };

    const deleteProduction = (id) => {
        setProductions(productions.filter(p => p.id !== id));
    };

    const recordSale = (productionId, storeId, marketerId, quantity, unitPrice) => {
        const production = productions.find((p) => p.id === Number(productionId));
        const store = stores.find((s) => s.id === Number(storeId));
        const marketer = marketers.find((m) => m.id === Number(marketerId));
        const total = Number(quantity) * Number(unitPrice);

        const marketerCommission = total * 0.1;
        const farmerProfit = total * 0.4;
        let investorRepayment = total * 0.5;

        const farmerInvestment = investments.find(
            (inv) => inv.farmerId === production?.farmerId && inv.status === 'active'
        );

        let updatedInvestments = investments;
        let investorId = null;

        if (farmerInvestment) {
            investorId = farmerInvestment.id;
            const remaining = farmerInvestment.totalReturn - farmerInvestment.paidBack;
            if (investorRepayment > remaining) investorRepayment = remaining;

            updatedInvestments = investments.map((inv) => {
                if (inv.id === investorId) {
                    const newPaidBack = inv.paidBack + investorRepayment;
                    return {
                        ...inv,
                        paidBack: newPaidBack,
                        status: newPaidBack >= inv.totalReturn ? 'completed' : 'active',
                    };
                }
                return inv;
            });
            setInvestments(updatedInvestments);
        } else {
            investorRepayment = 0;
        }

        const newSale = {
            id: Date.now() + Math.random(),
            productionId: Number(productionId),
            storeId: Number(storeId),
            marketerId: Number(marketerId),
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
            total,
            marketerCommission,
            farmerProfit,
            investorRepayment,
            date: new Date().toLocaleDateString(),
        };

        setSales([...sales, newSale]);

        const newTransactions = [
            {
                id: Date.now() + Math.random(),
                type: 'Sale',
                description: `Sale of ${quantity} ${production?.unit || 'units'} from ${production?.produce || 'produce'} at ${store?.name || 'Store'}`,
                amount: total,
                date: new Date().toLocaleDateString(),
            },
            {
                id: Date.now() + Math.random(),
                type: 'Marketer Commission',
                description: `${marketer?.name || 'Marketer'} earned commission`,
                amount: marketerCommission,
                date: new Date().toLocaleDateString(),
            },
            {
                id: Date.now() + Math.random(),
                type: 'Farmer Profit',
                description: `${production?.farmerId ? farmers.find((f) => f.id === production.farmerId)?.name : 'Farmer'} earned profit`,
                amount: farmerProfit,
                date: new Date().toLocaleDateString(),
            },
        ];

        if (investorRepayment > 0) {
            newTransactions.push({
                id: Date.now() + Math.random(),
                type: 'Investor Repayment',
                description: `Repayment for investment #${investorId}`,
                amount: investorRepayment,
                date: new Date().toLocaleDateString(),
            });
        }

        setTransactions([...transactions, ...newTransactions]);
    };

    const deleteSale = (id) => {
        setSales(sales.filter(s => s.id !== id));
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'login':
                return <LoginPage onLogin={login} onGoRegister={() => setCurrentPage('register')} />;
            case 'register':
                return <RegisterPage onRegister={register} onGoLogin={() => setCurrentPage('login')} />;
            case 'dashboard':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <Dashboard investments={investments} sales={sales} transactions={transactions} farmers={farmers} />
                    </Layout>
                );
            case 'entities':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <EntitiesPage
                            farmers={farmers}
                            kitchens={kitchens}
                            stores={stores}
                            marketers={marketers}
                            createEntity={createEntity}
                            updateEntity={updateEntity}
                            deleteEntity={deleteEntity}
                        />
                    </Layout>
                );
            case 'investments':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <InvestmentsPage
                            farmers={farmers}
                            investments={investments}
                            invest={invest}
                            deleteInvestment={deleteInvestment}
                        />
                    </Layout>
                );
            case 'production':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <ProductionPage
                            farmers={farmers}
                            productions={productions}
                            recordProduction={recordProduction}
                            deleteProduction={deleteProduction}
                        />
                    </Layout>
                );
            case 'sales':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <SalesPage
                            productions={productions}
                            stores={stores}
                            marketers={marketers}
                            farmers={farmers}
                            sales={sales}
                            recordSale={recordSale}
                            deleteSale={deleteSale}
                        />
                    </Layout>
                );
            case 'transactions':
                return (
                    <Layout user={user} onNavigate={setCurrentPage} onLogout={logout}>
                        <TransactionsPage transactions={transactions} />
                    </Layout>
                );
            default:
                return <LoginPage onLogin={login} onGoRegister={() => setCurrentPage('register')} />;
        }
    };

    return <div>{renderPage()}</div>;
}

export default App;