from flask import Flask, jsonify
from flask_cors import CORS
import random
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Sample data for the dashboard
def generate_monthly_sales():
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
              'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    data = []
    for i, month in enumerate(months):
        base = 50000 + (i * 2000)  # Growing trend
        variation = random.uniform(-10000, 15000)
        sales = max(30000, base + variation)
        data.append({
            'month': month,
            'sales': round(sales, 2),
            'orders': int(sales / random.uniform(100, 200))
        })
    return data

def generate_top_products():
    products = [
        {'name': 'Premium Headphones', 'sales': 125000, 'orders': 250, 'category': 'Electronics'},
        {'name': 'Smart Watch Pro', 'sales': 98000, 'orders': 196, 'category': 'Electronics'},
        {'name': 'Laptop Stand', 'sales': 87500, 'orders': 350, 'category': 'Accessories'},
        {'name': 'Wireless Keyboard', 'sales': 72000, 'orders': 240, 'category': 'Accessories'},
        {'name': 'Gaming Mouse', 'sales': 65000, 'orders': 325, 'category': 'Electronics'},
        {'name': 'Monitor Light Bar', 'sales': 54000, 'orders': 270, 'category': 'Accessories'},
        {'name': 'USB-C Hub', 'sales': 48000, 'orders': 400, 'category': 'Accessories'},
        {'name': 'Portable Speaker', 'sales': 42000, 'orders': 140, 'category': 'Electronics'},
        {'name': 'Webcam HD', 'sales': 38000, 'orders': 95, 'category': 'Electronics'},
        {'name': 'Ergonomic Chair', 'sales': 35000, 'orders': 50, 'category': 'Furniture'},
    ]
    return products

def generate_customer_demographics():
    return {
        'age_groups': {
            '18-24': 15,
            '25-34': 32,
            '35-44': 28,
            '45-54': 15,
            '55+': 10
        },
        'gender_distribution': {
            'Male': 52,
            'Female': 45,
            'Other': 3
        },
        'location_distribution': {
            'North America': 45,
            'Europe': 30,
            'Asia': 15,
            'Others': 10
        },
        'customer_segments': {
            'New': 25,
            'Returning': 50,
            'Loyal': 25
        }
    }

@app.route('/api/monthly-sales', methods=['GET'])
def get_monthly_sales():
    return jsonify(generate_monthly_sales())

@app.route('/api/top-products', methods=['GET'])
def get_top_products():
    return jsonify(generate_top_products())

@app.route('/api/demographics', methods=['GET'])
def get_demographics():
    return jsonify(generate_customer_demographics())

@app.route('/api/dashboard-summary', methods=['GET'])
def get_dashboard_summary():
    monthly_sales = generate_monthly_sales()
    total_sales = sum(item['sales'] for item in monthly_sales)
    total_orders = sum(item['orders'] for item in monthly_sales)
    
    return jsonify({
        'total_sales': round(total_sales, 2),
        'total_orders': total_orders,
        'avg_order_value': round(total_sales / total_orders, 2),
        'growth_rate': '+12.5%'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
