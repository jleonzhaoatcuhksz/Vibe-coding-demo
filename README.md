# Sales Dashboard

A modern, interactive sales dashboard built with React and Python Flask.

## Features

- **Monthly Sales Visualization**: Bar chart showing sales trends throughout the year
- **Top Products**: Detailed table and pie chart of best-selling products
- **Customer Demographics**: Visual breakdown of age groups, gender, location, and customer segments
- **Summary Cards**: Key metrics including total sales, orders, average order value, and growth rate
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

### Frontend
- React 18
- Recharts (for data visualization)
- CSS3 with responsive design

### Backend
- Python Flask
- Flask-CORS (for cross-origin requests)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python 3.8+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node.js dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
├── backend/
│   ├── app.py              # Flask application with API endpoints
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js          # Main dashboard component
│   │   │   ├── Dashboard.css        # Dashboard styles
│   │   │   ├── SummaryCards.js      # Summary cards component
│   │   │   ├── SummaryCards.css
│   │   │   ├── MonthlySalesChart.js # Monthly sales chart
│   │   │   ├── MonthlySalesChart.css
│   │   │   ├── TopProducts.js       # Top products component
│   │   │   ├── TopProducts.css
│   │   │   ├── CustomerDemographics.js  # Demographics component
│   │   │   └── CustomerDemographics.css
│   │   ├── App.js          # Main App component
│   │   ├── App.css
│   │   ├── index.js        # Entry point
│   │   └── index.css
│   └── package.json        # Node.js dependencies
└── README.md
```

## API Endpoints

- `GET /api/dashboard-summary` - Returns dashboard summary metrics
- `GET /api/monthly-sales` - Returns monthly sales data
- `GET /api/top-products` - Returns top products data
- `GET /api/demographics` - Returns customer demographics data

## Customization

### Adding New Data

1. Update the data generation functions in `backend/app.py`
2. The data will automatically reflect in the frontend

### Styling

- Global styles are in `frontend/src/index.css`
- Component-specific styles are in their respective CSS files
- Color scheme can be easily customized in the CSS files

### Adding New Charts

1. Install additional chart types from Recharts
2. Create a new component in `frontend/src/components/`
3. Import and use the component in `Dashboard.js`

## License

MIT
