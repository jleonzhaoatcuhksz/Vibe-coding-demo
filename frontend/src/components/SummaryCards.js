import React from 'react';
import './SummaryCards.css';

function SummaryCards({ summary }) {
  const cards = [
    {
      title: 'Total Sales',
      value: `$${summary.total_sales.toLocaleString()}`,
      icon: '💰',
      color: 'blue'
    },
    {
      title: 'Total Orders',
      value: summary.total_orders.toLocaleString(),
      icon: '📦',
      color: 'green'
    },
    {
      title: 'Avg Order Value',
      value: `$${summary.avg_order_value.toLocaleString()}`,
      icon: '📊',
      color: 'purple'
    },
    {
      title: 'Growth Rate',
      value: summary.growth_rate,
      icon: '📈',
      color: 'orange'
    }
  ];

  return (
    <div className="summary-cards">
      {cards.map((card, index) => (
        <div key={index} className={`summary-card summary-card-${card.color}`}>
          <div className="summary-card-icon">{card.icon}</div>
          <div className="summary-card-content">
            <p className="summary-card-title">{card.title}</p>
            <p className="summary-card-value">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
