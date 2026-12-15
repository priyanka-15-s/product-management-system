
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// JSON file for storing products
const dataFolder = path.join(__dirname, "data");
const filePath = path.join(dataFolder, "products.json");

// Create data folder and file if they don't exist
if (!fs.existsSync(dataFolder)) {
  fs.mkdirSync(dataFolder);
}

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}

// Read products
const getProducts = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

// Save products
const saveProducts = (products) => {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
};

// GET all products
app.get("/api/products", (req, res) => {
  res.json(getProducts());
});

// GET product by ID
app.get("/api/products/:id", (req, res) => {
  const products = getProducts();
  const product = products.find(
    (p) => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// POST - Add product
app.post("/api/products", (req, res) => {
  const products = getProducts();
  const {
    name, code, category, purchasePrice, sellingPrice, quantity
  } = req.body;

  if (
    !name?.trim() ||
    !code?.trim() ||
    !category ||
    purchasePrice === "" ||
    sellingPrice === "" ||
    quantity === "" ||
    purchasePrice == null ||
    sellingPrice == null ||
    quantity == null
  ) {
    return res.status(400).json({
      message: "Please fill all required fields"
    });
  }

  const purchase = Number(purchasePrice);
  const selling = Number(sellingPrice);
  const qty = Number(quantity);

  if (
    !Number.isFinite(purchase) ||
    !Number.isFinite(selling) ||
    !Number.isInteger(qty) ||
    purchase <= 0 ||
    selling <= 0 ||
    qty < 0
  ) {
    return res.status(400).json({
      message: "Enter valid prices and quantity"
    });
  }

  const duplicate = products.some(
    (p) => p.code.toLowerCase() === code.trim().toLowerCase()
  );

  if (duplicate) {
    return res.status(400).json({
      message: "Product code already exists"
    });
  }

  const newProduct = {
    ...req.body,
    id: Date.now(),
    productId: "PRD-" + Date.now()
  };

  products.push(newProduct);
  saveProducts(products);

  res.status(201).json({
    message: "Product added successfully",
    product: newProduct
  });
});

// PUT - Update product
app.put("/api/products/:id", (req, res) => {
  const products = getProducts();
  const id = Number(req.params.id);

  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  const updated = { ...products[index], ...req.body };

  const {
    name, code, category, purchasePrice, sellingPrice, quantity
  } = updated;

  const purchase = Number(purchasePrice);
  const selling = Number(sellingPrice);
  const qty = Number(quantity);

  if (
    !name?.trim() ||
    !code?.trim() ||
    !category ||
    purchasePrice === "" ||
    sellingPrice === "" ||
    quantity === "" ||
    purchasePrice == null ||
    sellingPrice == null ||
    quantity == null ||
    !Number.isFinite(purchase) ||
    !Number.isFinite(selling) ||
    !Number.isInteger(qty) ||
    purchase <= 0 ||
    selling <= 0 ||
    qty < 0
  ) {
    return res.status(400).json({
      message: "Please enter valid product details"
    });
  }

  const duplicate = products.some(
    (p) =>
      p.code.toLowerCase() === code.trim().toLowerCase() &&
      p.id !== id
  );

  if (duplicate) {
    return res.status(400).json({
      message: "Product code already exists"
    });
  }

  products[index] = updated;
  saveProducts(products);

  res.json({
    message: "Product updated successfully",
    product: updated
  });
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  const products = getProducts();
  const id = Number(req.params.id);

  const updatedProducts = products.filter((p) => p.id !== id);

  if (updatedProducts.length === products.length) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  saveProducts(updatedProducts);

  res.json({
    message: "Product deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
