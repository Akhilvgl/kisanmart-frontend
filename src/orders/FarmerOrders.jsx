import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function FarmerOrders() {
  const [items, setItems] = useState([]);

  const loadOrders = () => {
    api.get("/farmer/orders")
      .then(res => setItems(res.data))
      .catch(err => console.error("Failed to load farmer orders", err));
  };

   useEffect(() => {
    loadOrders();
  }, []);

  return (
    <>
      <Navbar title="Orders for My Products" />

      <div className="container mt-4">
        <h3>Orders</h3>

        {items.length === 0 && <p>No orders yet</p>}

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Payment</th>
              <th>Status</th>
              <th>User</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.orderId}</td>
                <td>{item.productName}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price * item.quantity}</td>
                <td>{item.paymentMode}</td>
                <td>
                   <select
                    className="form-select"
                    value={item.status}
                    disabled={item.status === "DELIVERED"} // so no edit after that
                    onChange={(e) => {
                      api.put(
                        `/farmer/orders/${item.orderId}/status`,
                        null,
                        { params: { status: e.target.value } }
                      ).then(() => {
                        loadOrders();
                      });
                    }}
                  >
                    <option value="PLACED" disabled>PLACED</option>
                    <option value="PAID" disabled>PAID</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="DELIVERED">DELIVERED</option>
                  </select>
                </td>

                <td>{item.userEmail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default FarmerOrders;
