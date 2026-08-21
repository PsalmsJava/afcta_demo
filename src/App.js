import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

const AppContext = createContext();

// ---------- Initial Seed Data ----------
const initialBranches = [
    'Africa Kitchen',
    'Sports',
    'Farmers',
    'Stores',
    'Marketers',
    'Schools',
];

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

// ---------- App Provider ----------
function AppProvider({ children }) {
    const [farmers, setFarmers] = useState(initialFarmers);
    const [kitchens, setKitchens] = useState(initialKitchens);
    const [stores, setStores] = useState(initialStores);
    const [marketers, setMarketers] = useState(initialMarketers);
    const [investments, setInvestments] = useState(initialInvestments);
    const [productions, setProductions] = useState(initialProductions);
    const [sales, setSales] = useState(initialSales);
    const [transactions, setTransactions] = useState(initialTransactions);

    const branches = initialBranches;

    // Register any entity type
    const registerEntity = (type, data) => {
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

        setTransactions([
            ...transactions,
            {
                id: Date.now() + Math.random(),
                type: 'Registration',
                description,
                amount: 0,
                date: new Date().toLocaleDateString(),
            },
        ]);
    };

    // Investor invests in a farmer
    const invest = (investorName, farmerId, amount) => {
        const farmer = farmers.find((f) => f.id === Number(farmerId));
        const totalReturn = amount * 1.2; // 20% return for demo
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
        setTransactions([
            ...transactions,
            {
                id: Date.now() + Math.random(),
                type: 'Investment',
                description: `${investorName} invested $${amount} in ${farmer?.name || 'Unknown Farmer'}`,
                amount: Number(amount),
                date: new Date().toLocaleDateString(),
            },
        ]);
    };

    // Farmer records a production/harvest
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
        setTransactions([
            ...transactions,
            {
                id: Date.now() + Math.random(),
                type: 'Production',
                description: `${farmer?.name || 'Farmer'} produced ${quantity}${unit} of ${produce}`,
                amount: 0,
                date: new Date().toLocaleDateString(),
            },
        ]);
    };

    // Record a sale from a production through a store by a marketer
    const recordSale = (productionId, storeId, marketerId, quantity, unitPrice) => {
        const production = productions.find((p) => p.id === Number(productionId));
        const store = stores.find((s) => s.id === Number(storeId));
        const marketer = marketers.find((m) => m.id === Number(marketerId));
        const total = Number(quantity) * Number(unitPrice);

        // Distribution percentages (demo)
        const marketerCommission = total * 0.1;
        const farmerProfit = total * 0.4;
        let investorRepayment = total * 0.5;

        // Find active investment for the farmer of this production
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

    const value = {
        branches,
        farmers,
        kitchens,
        stores,
        marketers,
        investments,
        productions,
        sales,
        transactions,
        registerEntity,
        invest,
        recordProduction,
        recordSale,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ---------- Layout ----------
function Layout({ children }) {
    return (
        <div className="app">
            <div className="sidebar">
                <h2>AFCTA Demo</h2>
                <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                    Dashboard
                </NavLink>
                <NavLink to="/entities" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Register Entities
                </NavLink>
                <NavLink to="/investments" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Investments
                </NavLink>
                <NavLink to="/production" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Production
                </NavLink>
                <NavLink to="/sales" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Sales
                </NavLink>
                <NavLink to="/transactions" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Transactions
                </NavLink>
            </div>
            <div className="main">{children}</div>
        </div>
    );
}

// ---------- Dashboard ----------
function Dashboard() {
    const { farmers, investments, sales, transactions } = useContext(AppContext);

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
                <div className="stat">
                    <h3>Total Invested</h3>
                    <p>${totalInvested}</p>
                </div>
                <div className="stat">
                    <h3>Total Repaid</h3>
                    <p>${totalRepaid}</p>
                </div>
                <div className="stat">
                    <h3>Total Sales</h3>
                    <p>${totalSales}</p>
                </div>
                <div className="stat">
                    <h3>Farmer Profit</h3>
                    <p>${totalFarmerProfit}</p>
                </div>
                <div className="stat">
                    <h3>Active Farmers</h3>
                    <p>{activeFarmers}</p>
                </div>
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

// ---------- Entities Registration ----------
function EntitiesPage() {
    const { branches, farmers, kitchens, stores, marketers, registerEntity } =
        useContext(AppContext);
    const [type, setType] = useState('Farmer');
    const [form, setForm] = useState({
        name: '',
        produce: '',
        cuisine: '',
        location: '',
        specialty: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        registerEntity(type, form);
        setForm({ name: '', produce: '', cuisine: '', location: '', specialty: '' });
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Register Entities</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>New Registration</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Entity Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option>Farmer</option>
                            <option>Kitchen</option>
                            <option>Store</option>
                            <option>Marketer</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {type === 'Farmer' && (
                        <div className="form-group">
                            <label>Produce</label>
                            <input
                                name="produce"
                                value={form.produce}
                                onChange={handleChange}
                                placeholder="e.g., Maize"
                            />
                        </div>
                    )}
                    {type === 'Kitchen' && (
                        <div className="form-group">
                            <label>Cuisine</label>
                            <input
                                name="cuisine"
                                value={form.cuisine}
                                onChange={handleChange}
                                placeholder="e.g., Continental"
                            />
                        </div>
                    )}
                    {type === 'Store' && (
                        <div className="form-group">
                            <label>Location</label>
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                placeholder="e.g., Main Market"
                            />
                        </div>
                    )}
                    {type === 'Marketer' && (
                        <div className="form-group">
                            <label>Specialty</label>
                            <input
                                name="specialty"
                                value={form.specialty}
                                onChange={handleChange}
                                placeholder="e.g., Fresh Produce"
                            />
                        </div>
                    )}

                    <button type="submit">Register {type}</button>
                </form>
            </div>

            <div className="card">
                <h2>Registered Farmers</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Produce</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {farmers.map((f) => (
                            <tr key={f.id}>
                                <td>{f.name}</td>
                                <td>{f.produce}</td>
                                <td>
                                    <span className="badge active">{f.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="card">
                <h2>Registered Kitchens</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Cuisine</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {kitchens.map((k) => (
                            <tr key={k.id}>
                                <td>{k.name}</td>
                                <td>{k.cuisine}</td>
                                <td>
                                    <span className="badge active">{k.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="card">
                <h2>Registered Stores</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stores.map((s) => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.location}</td>
                                <td>
                                    <span className="badge active">{s.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="card">
                <h2>Registered Marketers</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Specialty</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marketers.map((m) => (
                            <tr key={m.id}>
                                <td>{m.name}</td>
                                <td>{m.specialty}</td>
                                <td>
                                    <span className="badge active">{m.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ---------- Investments ----------
function InvestmentsPage() {
    const { farmers, investments, invest } = useContext(AppContext);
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
                        <input
                            value={investorName}
                            onChange={(e) => setInvestorName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Farmer</label>
                        <select
                            value={farmerId}
                            onChange={(e) => setFarmerId(e.target.value)}
                            required
                        >
                            <option value="">Select Farmer</option>
                            {farmers.map((f) => (
                                <option key={f.id} value={f.id}>
                                    {f.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Amount ($)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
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
                        </tr>
                    </thead>
                    <tbody>
                        {investments.map((inv) => {
                            const farmer = farmers.find((f) => f.id === inv.farmerId);
                            const progress = Math.min(
                                100,
                                (inv.paidBack / inv.totalReturn) * 100
                            );
                            return (
                                <tr key={inv.id}>
                                    <td>{inv.investorName}</td>
                                    <td>{farmer?.name || 'Unknown'}</td>
                                    <td>${inv.amount}</td>
                                    <td>${inv.totalReturn}</td>
                                    <td>${inv.paidBack}</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div
                                                className="progress-fill"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </td>
                                    <td>
                                        <span
                                            className={`badge ${inv.status === 'active' ? 'active' : 'completed'
                                                }`}
                                        >
                                            {inv.status}
                                        </span>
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

// ---------- Production ----------
function ProductionPage() {
    const { farmers, productions, recordProduction } = useContext(AppContext);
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
                        <select
                            value={farmerId}
                            onChange={(e) => setFarmerId(e.target.value)}
                            required
                        >
                            <option value="">Select Farmer</option>
                            {farmers.map((f) => (
                                <option key={f.id} value={f.id}>
                                    {f.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Produce</label>
                        <input
                            value={produce}
                            onChange={(e) => setProduce(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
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
                                    <td>
                                        <span className="badge active">{p.status}</span>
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

// ---------- Sales ----------
function SalesPage() {
    const {
        productions,
        stores,
        marketers,
        farmers,
        sales,
        recordSale,
    } = useContext(AppContext);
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
                        <select
                            value={productionId}
                            onChange={(e) => setProductionId(e.target.value)}
                            required
                        >
                            <option value="">Select Production</option>
                            {productions.map((p) => (
                                <option key={p.id} value={p.id}>
                                    #{p.id} - {p.produce} ({p.quantity} {p.unit})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Store (FlexHub Store)</label>
                        <select
                            value={storeId}
                            onChange={(e) => setStoreId(e.target.value)}
                            required
                        >
                            <option value="">Select Store</option>
                            {stores.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Marketer</label>
                        <select
                            value={marketerId}
                            onChange={(e) => setMarketerId(e.target.value)}
                            required
                        >
                            <option value="">Select Marketer</option>
                            {marketers.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Quantity Sold</label>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Unit Price ($)</label>
                        <input
                            type="number"
                            value={unitPrice}
                            onChange={(e) => setUnitPrice(e.target.value)}
                            required
                        />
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
                        </tr>
                    </thead>
                    <tbody>
                        {sales.map((s) => {
                            const production = productions.find(
                                (p) => p.id === s.productionId
                            );
                            const store = stores.find((st) => st.id === s.storeId);
                            const marketer = marketers.find((m) => m.id === s.marketerId);
                            const farmer = farmers.find(
                                (f) => f.id === production?.farmerId
                            );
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
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ---------- Transactions ----------
function TransactionsPage() {
    const { transactions } = useContext(AppContext);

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
                        {transactions
                            .slice()
                            .reverse()
                            .map((t) => (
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
    return (
        <Router>
            <AppProvider>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/entities" element={<EntitiesPage />} />
                        <Route path="/investments" element={<InvestmentsPage />} />
                        <Route path="/production" element={<ProductionPage />} />
                        <Route path="/sales" element={<SalesPage />} />
                        <Route path="/transactions" element={<TransactionsPage />} />
                    </Routes>
                </Layout>
            </AppProvider>
        </Router>
    );
}

export default App;