
import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import "./App.css";

const API_URL = "http://localhost:5000/api/products";

function App() {
  const emptyForm = {
    name: "",
    code: "",
    category: "",
    brand: "",
    purchasePrice: "",
    sellingPrice: "",
    quantity: "",
    unit: "Pieces",
    description: "",
    status: "Active"
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

  // Get products from Express backend
  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Unable to load products");
      }
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      setMessage("Cannot connect to backend. Check the server.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.code.trim() ||
      !form.category ||
      form.purchasePrice === "" ||
      form.sellingPrice === "" ||
      form.quantity === ""
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    const purchase = Number(form.purchasePrice);
    const selling = Number(form.sellingPrice);
    const quantity = Number(form.quantity);

    if (
      !Number.isFinite(purchase) ||
      !Number.isFinite(selling) ||
      !Number.isInteger(quantity) ||
      purchase <= 0 ||
      selling <= 0 ||
      quantity < 0
    ) {
      setMessage("Enter valid prices and quantity.");
      return;
    }

    try {
      const url = editing ? `${API_URL}/${editId}` : API_URL;
      const method = editing ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      setMessage(data.message);
      setForm(emptyForm);
      setEditing(false);
      setEditId(null);

      await fetchProducts();
    } catch (error) {
      setMessage("Unable to connect to backend.");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setForm({ ...product });
    setEditing(true);
    setEditId(product.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete product
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Delete failed.");
          return;
        }

        setMessage(data.message);
        await fetchProducts();
      } catch (error) {
        setMessage("Unable to connect to backend.");
      }
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditing(false);
    setEditId(null);
    setMessage("");
  };

  // Search and filter products
  const filteredProducts = products.filter((p) => {
    const searchMatch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      categoryFilter === "All" || p.category === categoryFilter;

    const statusMatch =
      statusFilter === "All" || p.status === statusFilter;

    return searchMatch && categoryMatch && statusMatch;
  });

  return (
    <div className="container">
      <header className="header">
        <h1>Product Management System</h1>
        <p>Manage your products easily</p>
      </header>

      <ProductForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        editing={editing}
        onCancel={handleCancel}
      />

      {message && <p className="message">{message}</p>}

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by name or code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Grocery">Grocery</option>
          <option value="Others">Others</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="table-section">
        <h2>Product List ({filteredProducts.length})</h2>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Name</th>
                <th>Code</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Purchase Price</th>
                <th>Selling Price</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="12">No products found.</td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.productId}</td>
                    <td>{p.name}</td>
                    <td>{p.code}</td>
                    <td>{p.category}</td>
                    <td>{p.brand || "-"}</td>
                    <td>₹{p.purchasePrice}</td>
                    <td>₹{p.sellingPrice}</td>
                    <td>{p.quantity}</td>
                    <td>{p.unit}</td>
                    <td>{p.description || "-"}</td>
                    <td>{p.status}</td>
                    <td>
                      <button onClick={() => handleEdit(p)}>Edit</button>
                      <button onClick={() => handleDelete(p.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
