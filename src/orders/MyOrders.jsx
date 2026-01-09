import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function MyOrders(){

    const [orders, setOrders] = useState([]);

    const loadOrders = () => {
    api.get("/user/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error("Failed to load orders", err));
  };

  useEffect(() => {
    loadOrders();

    const interval = setInterval(loadOrders, 5000); 
    return () => clearInterval(interval);
  }, []);

    return (

        <>

        <Navbar title="My Orders" />

        <div className="container mt-4">
            <h3>My Orders</h3>

            {orders.length === 0 && (
                <p>No orders found</p>
            )}

            {orders.map(order => (
                <div key={order.orderId} className="card mb-3 p-3">
                    
                    <div className="d-flex justify-content-between">
                        
                        <strong>Order ID: {order.orderId}</strong>
                        <span>Status: <strong>{order.status}</strong></span>
                    </div>

                    <p className="mb-1">Payment: {order.paymentMode}</p>
                    <p className="mb-2">Total: ₹{order.totalAmount}</p>

                    <hr />

                    <h6>Items</h6>
                    <ul className="list-group">

                        {order.items.map((item, index) => (

                            <li key={index} className="list-group-item d-flex justify-content-between" >

                                <span>

                                    {item.productName} x {item.quantity}
                                </span>

                                <span>

                                    ₹{item.priceAtPurchase * item.quantity}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>

        </>
    );

}

export default MyOrders;