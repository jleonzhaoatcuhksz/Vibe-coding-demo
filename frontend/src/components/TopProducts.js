import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import './TopProducts.css';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1'];

function TopProducts({ data }) {
  const pieData = data.slice(0, 5).map(item => ({
    name: item.name,
    value: item.sales,
    sales: item.sales,
    orders: item.orders
  }));

  const getCategoryColor = (category) => {
    const colors = {
      'Electronics': '#3b82f6',
      'Accessories': '#10b981',
      'Furniture': '#f59e0b'
    };
    return colors[category] || '#64748b';
  };

  return (
    <div className="top-products">
      <div className="top-products-content">
        <div className="products-chart">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `$${value.toLocaleString()}`}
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
        
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Sales</th>
                <th>Orders</th>
              </tr>
            </thead>
            <tbody>
              {data.map((product, index) => (
                <tr key={index}>
                  <td className="product-name">{product.name}</td>
                  <td>
                    <span 
                      className="category-badge"
                      style={{ background: `${getCategoryColor(product.category)}20`, color: getCategoryColor(product.category) }}
                    >
                      {product.category}
                    </span>
                  </td>
                  <td className="product-sales">${product.sales.toLocaleString()}</td>
                  <td className="product-orders">{product.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TopProducts;
