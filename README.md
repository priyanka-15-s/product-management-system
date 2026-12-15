# Product Management System

A full-stack web application built using **React.js, Vite, Node.js, and Express.js** to manage product inventory efficiently.

## Project Overview

The Product Management System allows users to add, view, update, delete, search, and filter product details through a simple and responsive interface.

Product information is stored in a JSON file on the backend, so data remains available even after refreshing the application.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js
- REST API
- CORS

### Data Storage
- JSON file

## Features

- Add new products
- View all products
- Edit existing product details
- Delete products
- Search products by name or product code
- Filter products by category
- Filter products by status
- Form validation
- Prevent duplicate product codes
- Store product information in a JSON file
- Responsive user interface

## Product Details

Each product contains:

- Product ID
- Product Name
- Product Code
- Category
- Brand
- Purchase Price
- Selling Price
- Quantity
- Unit
- Description
- Status

## Project Structure

```text
product-management-system/
│
├── src/
│   ├── components/
│   │   └── ProductForm.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   ├── data/
│   │   └── products.json
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/priyanka-15-s/product-management-system.git
```

### 2. Open the Project

```bash
cd product-management-system
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

### 5. Start the Backend Server

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open a second terminal in the project root:

```bash
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

Keep both servers running while using the application.

## REST API Endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get a product by ID |
| POST | /api/products | Add a new product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

## Data Storage

Product information is stored in:

```text
server/data/products.json
```

The backend automatically creates the data folder and JSON file if they do not exist.

## Future Enhancements

- MongoDB database integration
- User authentication and authorization
- Product image upload
- Dashboard with inventory statistics
- Export product reports to Excel or PDF

## Author

**Priyanka**

GitHub: [priyanka-15-s](https://github.com/priyanka-15-s)

## Repository

[Product Management System – GitHub](https://github.com/priyanka-15-s/product-management-system)
