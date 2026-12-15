
function ProductForm({ form, setForm, onSubmit, editing, onCancel }) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  return (
    <div className="form-card">

      <h2>{editing ? "Edit Product" : "Add New Product"}</h2>

      <form onSubmit={onSubmit}>

        <div className="form-grid">

          <div>
            <label>Product Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div>
            <label>Product Code *</label>
            <input
              type="text"
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="Enter product code"
              required
            />
          </div>

          <div>
            <label>Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Grocery">Grocery</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Enter brand"
            />
          </div>

          <div>
            <label>Purchase Price *</label>
            <input
              type="number"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div>
            <label>Selling Price *</label>
            <input
              type="number"
              name="sellingPrice"
              value={form.sellingPrice}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div>
            <label>Quantity *</label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              min="0"
              step="1"
              required
            />
          </div>

          <div>
            <label>Unit</label>
            <select
              name="unit"
              value={form.unit}
              onChange={handleChange}
            >
              <option value="Pieces">Pieces</option>
              <option value="Kg">Kg</option>
              <option value="Litre">Litre</option>
            </select>
          </div>

          <div>
            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="3"
            />
          </div>

        </div>

        <div className="form-buttons">

          <button type="submit" className="primary-btn">
            {editing ? "Update Product" : "Add Product"}
          </button>

          {editing && (
            <button
              type="button"
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}

        </div>

      </form>
    </div>
  );
}

export default ProductForm;
