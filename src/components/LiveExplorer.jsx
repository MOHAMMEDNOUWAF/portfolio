import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './LiveExplorer.css';

// Mock raw dataset
const rawData = [
  { id: 1, date: '2026-05-01', category: 'Fast Food', region: 'North', revenue: 1200, orders: 45 },
  { id: 2, date: '2026-05-01', category: 'Healthy', region: 'South', revenue: 800, orders: 20 },
  { id: 3, date: '2026-05-02', category: 'Fast Food', region: 'South', revenue: 1500, orders: 55 },
  { id: 4, date: '2026-05-02', category: 'Desserts', region: 'East', revenue: 600, orders: 30 },
  { id: 5, date: '2026-05-03', category: 'Healthy', region: 'North', revenue: 1100, orders: 25 },
  { id: 6, date: '2026-05-03', category: 'Fast Food', region: 'West', revenue: 2100, orders: 85 },
  { id: 7, date: '2026-05-04', category: 'Desserts', region: 'North', revenue: 400, orders: 15 },
  { id: 8, date: '2026-05-04', category: 'Healthy', region: 'West', revenue: 1300, orders: 35 },
];

const COLORS = ['#E84A5F', '#FECEA8', '#99B898', '#FF847C', '#2A363B'];

const LiveExplorer = () => {
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  // Filter data dynamically based on user selections
  const filteredData = useMemo(() => {
    return rawData.filter(d => 
      (filterRegion === 'All' || d.region === filterRegion) &&
      (filterCategory === 'All' || d.category === filterCategory)
    );
  }, [filterRegion, filterCategory]);

  // Aggregate Data for Bar Chart (Revenue by Date)
  const revenueByDate = useMemo(() => {
    const agg = {};
    filteredData.forEach(d => {
      agg[d.date] = (agg[d.date] || 0) + d.revenue;
    });
    return Object.keys(agg).map(k => ({ date: k, revenue: agg[k] }));
  }, [filteredData]);

  // Aggregate Data for Pie Chart (Orders by Category)
  const ordersByCategory = useMemo(() => {
    const agg = {};
    filteredData.forEach(d => {
      agg[d.category] = (agg[d.category] || 0) + d.orders;
    });
    return Object.keys(agg).map(k => ({ name: k, value: agg[k] }));
  }, [filteredData]);

  // KPIs
  const totalRevenue = filteredData.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = filteredData.reduce((sum, d) => sum + d.orders, 0);

  return (
    <div className="live-explorer">
      <div className="explorer-sidebar glass">
        <h3>Dashboard Filters</h3>
        <p>Slice the data instantly.</p>

        <div className="filter-group">
          <label>Region</label>
          <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)}>
            <option value="All">All Regions</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="West">West</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Food Category</label>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Fast Food">Fast Food</option>
            <option value="Healthy">Healthy</option>
            <option value="Desserts">Desserts</option>
          </select>
        </div>

        <div className="kpi-board">
          <div className="kpi-item">
            <span className="kpi-label">Total Revenue</span>
            <span className="kpi-value">${totalRevenue.toLocaleString()}</span>
          </div>
          <div className="kpi-item">
            <span className="kpi-label">Total Orders</span>
            <span className="kpi-value">{totalOrders}</span>
          </div>
        </div>
      </div>

      <div className="explorer-main">
        <div className="explorer-chart-box glass">
          <h4>Revenue Trend</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueByDate}>
              <XAxis dataKey="date" stroke="#999" tick={{ fontSize: 12 }} />
              <YAxis stroke="#999" tick={{ fontSize: 12 }} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1a1a' }} />
              <Bar dataKey="revenue" fill="#FECEA8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="explorer-chart-box glass">
          <h4>Category Split</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={ordersByCategory} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                {ordersByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
             {ordersByCategory.map((entry, index) => (
                <span key={entry.name} style={{ color: COLORS[index % COLORS.length] }}>■ {entry.name}</span>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveExplorer;
