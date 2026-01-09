import { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function FarmerDashboard() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });
  
  const [image, setImage] = useState(null);
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const imageInputRef = useRef(null);



   useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const res = await api.get("/farmer/products");
        if (!ignore) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

   const fetchProducts = async () => {
    try {
      const res = await api.get("/farmer/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submitProduct = async () => {
    if (!form.name || !form.category || !form.price || !form.quantity) {
      alert("Please fill all fields.");
      return;
    }

    const data = new FormData();
    data.append("name", form.name);
    data.append("category", form.category);
    data.append("price", form.price);
    data.append("quantity", form.quantity);
    if (image) data.append("image", image);

    try {
      if (editingId) {
        await api.put(`/farmer/product/${editingId}`, data);
        alert("Product updated!");
      } else {
        if (!image) {
          alert("Please select an image for the new product.");
          return;
        }
        await api.post("/farmer/product", data);
        alert("Product added!");
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Failed to submit product");
    }
  };

  const editProduct = (product) => {
    setForm({
    name: product.name,
    category: product.category,
    price: product.price,
    quantity: product.quantity,
  });

  setImage(null);
  setEditingId(product.id);
  };

  const cancelEdit = () => {
    resetForm();
  };

  const resetForm = () => {
    setForm({ name: "", category: "", price: "", quantity: "" });
  setImage(null);
  setEditingId(null);

  if (imageInputRef.current) {
    imageInputRef.current.value = "";
  }
  
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to inactivate this product?")) return;

    try {
      await api.delete(`/farmer/product/${id}`);
      alert("Product inactivated!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Failed to inactive product");
    }
  };

  return (
    <>
      <Navbar title="Farmer Dashboard" />

      <div className="container mt-4">
        <h3>Welcome Farmer</h3>
    
        <hr />

        <h4>{editingId ? "Edit Product" : "Add Product"}</h4>

        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleInputChange}
          />
        </div>

        <div className="mb-3">
          <label>Category</label>
          <input
            type="text"
            className="form-control"
            name="category"
            value={form.category}
            onChange={handleInputChange}
          />
        </div>

        <div className="mb-3">
          <label>Price per Kg (₹)</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={form.price}
            onChange={handleInputChange}
          />
        </div>

        <div className="mb-3">
          <label>Quantity</label>
          <input
            type="number"
            className="form-control"
            name="quantity"
            value={form.quantity}
            onChange={handleInputChange}
          />
        </div>

        <div className="mb-3">
          <label>Product Image </label>
          <input
            type="file"
            className="form-control"
            ref={imageInputRef}
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={submitProduct}>
            {editingId ? "Update Product" : "Add Product"}
          </button>

          {editingId && (
            <button className="btn btn-secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>

        <hr />
        <h4>My Products</h4>
        {products.length === 0 && <p>No products yet.</p>}

        <div className="mt-4">
          {products.map((p) => (
            <div key={p.id} className="card mb-4 shadow-sm product-card">
              <div className="row g-0">
                
                {/* Image section */}
                <div className="col-md-4 d-flex align-items-center justify-content-center p-3">
                  {p.imagePath ? (
                    <img
                      src={`http://localhost:8080${p.imagePath}`}
                      alt={p.name}
                      className="img-fluid product-image"
                    />
                  ) : (
                    <div className="text-muted">No Image</div>
                  )}
                </div>

                {/* Details section */}
                <div className="col-md-8">
                  <div className="card-body">
                    <h4 className="card-title">{p.name}</h4>
                    <p className="text-muted mb-1">Category: {p.category}</p>

                    <h5 className="text-success mt-2">₹{p.price}/kg</h5>

                    <p className="mb-1">Quantity: {p.quantity}</p>
                    <p>
                      Status:{" "}
                      <span className={p.active ? "text-success" : "text-danger"}>
                        {p.active ? "Active" : "Inactive"}
                      </span>
                    </p>

                    <div className="d-flex gap-2 mt-3">
                      <button
                        className="btn btn-warning"
                         disabled={!p.active || editingId !== null}
                        onClick={() => editProduct(p)}
                      >
                        Edit
                      </button>

                      {p.active && (
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteProduct(p.id)}
                        >
                          Inactivate
                        </button>
                      )}

                      {!p.active && (
                        <button
                          className="btn btn-success"
                          onClick={async () => {
                            try {
                              await api.put(`/farmer/product/${p.id}/activate`);
                              alert("Product reactivated");
                              fetchProducts();
                            } catch {
                              alert("Failed to reactivate product");
                            }
                          }}
                        >
                          Reactivate
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>




      </div>
    </>
  );
}

export default FarmerDashboard;
