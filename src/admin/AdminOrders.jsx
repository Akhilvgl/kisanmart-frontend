import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        api.get("/admin/orders")
            .then(res => setOrders(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <>
            <Navbar title="All Orders" />

            <div className="container mt-4">
                {orders.map(order => (
                    <div key={order.orderId} className="card mb-3 p-3">
                        <strong>Order ID: {order.orderId}</strong>
                        <p>Status: {order.status}</p>
                        <p>Total: ₹{order.totalAmount}</p>

                        <ul className="list-group mt-2">
                            {order.items.map((item, i) => (
                                <li key={i} className="list-group-item">
                                    {item.productName} × {item.quantity}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </>
    );
}

export default AdminOrders;
