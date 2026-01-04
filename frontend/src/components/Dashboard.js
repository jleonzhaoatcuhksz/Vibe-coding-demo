import React, { useState, useEffect } from 'react';
import SummaryCards from './SummaryCards';
import MonthlySalesChart from './MonthlySalesChart';
import TopProducts from './TopProducts';
import CustomerDemographics from './CustomerDemographics';
import './Dashboard.css';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [monthlySales, setMonthlySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [demographics, setDemographics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [summaryRes, salesRes, productsRes, demographicsRes] = await Promise.all([
          fetch('http://localhost:5000/api/dashboard-summary'),
          fetch('http://localhost:5000/api/monthly-sales'),
          fetch('http://localhost:5000/api/top-products'),
          fetch('http://localhost:5000/api/demographics')
        ]);

        const [summaryData, salesData, productsData, demographicsData] = await Promise.all([
          summaryRes.json(),
          salesRes.json(),
          productsRes.json(),
          demographicsRes.json()
        ]);

        setSummary(summaryData);
        setMonthlySales(salesData);
        setTopProducts(productsData);
        setDemographics(demographicsData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Sales Dashboard</h1>
        <p className="dashboard-subtitle">Real-time analytics and insights</p>
      </header>

      <SummaryCards summary={summary} />

      <div className="dashboard-grid">
        <div className="dashboard-card dashboard-card-large">
          <h2>Monthly Sales</h2>
          <MonthlySalesChart data={monthlySales} />
        </div>

        <div className="dashboard-card dashboard-card-medium">
          <h2>Customer Demographics</h2>
          <CustomerDemographics data={demographics} />
        </div>

        <div className="dashboard-card dashboard-card-full">
          <h2>Top Products</h2>
          <TopProducts data={topProducts} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
