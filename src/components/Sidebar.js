import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <div className="sidebar">
      <h2>AFCTA</h2>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        Dashboard
      </NavLink>
      <NavLink to="/entities" className={({ isActive }) => (isActive ? 'active' : '')}>
        Entities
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
      <button onClick={logout}>Logout ({user?.username})</button>
    </div>
  );
}