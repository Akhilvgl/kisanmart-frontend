import { useEffect, useState } from "react";
import api from "../api/axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState({});
  const [paymentMode, setPaymentMode] = useState("COD");

  

   // Load products on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/user/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error loading products", err);
      }
    };

    fetchProducts();
  }, []);

  // Place order function
  const placeOrder = async (productId) => {
    try {
      const orderedQuantity = quantity[productId] || 1;

      // API call
      await api.post("/user/orders/place", {
        items: [
          {
            productId,
            quantity: orderedQuantity,
          },
        ],
        paymentMode,
      });

      // Update quantity locally
      setProducts((prevProducts) =>
        prevProducts
          .map((p) =>
            p.id === productId
              ? { ...p, quantity: p.quantity - orderedQuantity }
              : p
          )
          .filter((p) => p.quantity > 0) // 🔥 removes product if quantity = 0
      );

      // Reset quantity input for this product to 1
      setQuantity((prevQty) => ({ ...prevQty, [productId]: 1 }));

      alert("Order placed successfully");
    } catch (err) {
      alert(err.response?.data || "Order failed");
    }
  };

  return (
    <div className="container-fluid mt-5 px-5">
      <h3 className="text-center fw-bold mb-4">Available Products</h3>

      <div className="row">
        {products.map((product) => (
          <div className="col-xl-6 col-lg-6 col-md-12 mb-4" key={product.id}>
            <div className="card h-100 shadow-sm">
              <div className="row g-0">
                {/* Image */}
                <div className="col-md-5">
                  <img
                    src={`http://localhost:8080${product.imagePath}`}
                    alt={product.name}
                    className="img-fluid h-100 w-100"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Details */}
                <div className="col-md-7">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <p className="mb-1">Category: {product.category}</p>
                    <p className="mb-1 fw-bold text-success">
                      Price: ₹{product.price}/kg
                    </p>
                    <p className="text-muted">Available: {product.quantity}</p>

                    {/* Quantity input */}
                    <label className="fw-bold mt-2">Required Quantity</label>
                    <input
                      type="number"
                      min="1"
                      max={product.quantity}
                      className="form-control mb-2"
                      value={quantity[product.id] || 1}
                      onChange={(e) =>
                        setQuantity({
                          ...quantity,
                          [product.id]: Math.min(
                            Math.max(Number(e.target.value), 1),
                            product.quantity
                          ),
                        })
                      }
                      disabled={product.quantity === 0} // Disable if out of stock
                    />

                    {/* Payment method */}
                    <label className="fw-bold">Payment Method</label>
                    <select
                      className="form-select mb-3"
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      disabled={product.quantity === 0} // Disable if out of stock
                    >
                      <option value="COD">Cash on Delivery</option>
                      <option value="UPI">UPI</option>
                      <option value="CARD">Card</option>
                    </select>

                    {/* Place order button */}
                    <button
                      className="btn btn-success mt-auto w-100"
                      onClick={() => placeOrder(product.id)}
                      disabled={product.quantity === 0} // Disable if out of stock
                    >
                      {product.quantity === 0 ? "Out of Stock" : "Place Order"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <p className="text-center">No products available.</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
