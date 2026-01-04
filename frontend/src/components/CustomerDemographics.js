import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import './CustomerDemographics.css';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

function CustomerDemographics({ data }) {
  const ageData = Object.entries(data.age_groups).map(([key, value]) => ({
    name: key,
    value
  }));

  const genderData = Object.entries(data.gender_distribution).map(([key, value]) => ({
    name: key,
    value
  }));

  const locationData = Object.entries(data.location_distribution).map(([key, value]) => ({
    name: key,
    value
  }));

  const segmentData = Object.entries(data.customer_segments).map(([key, value]) => ({
    name: key,
    value
  }));

  const renderChart = (chartData, title) => (
    <div className="demographic-chart">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
            outerRadius={70}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `${value}%`}
            contentStyle={{
              background: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="customer-demographics">
      <div className="demographics-grid">
        {renderChart(ageData, 'Age Distribution')}
        {renderChart(genderData, 'Gender Distribution')}
      </div>
      <div className="demographics-grid">
        {renderChart(locationData, 'Location Distribution')}
        {renderChart(segmentData, 'Customer Segments')}
      </div>
    </div>
  );
}

export default CustomerDemographics;
