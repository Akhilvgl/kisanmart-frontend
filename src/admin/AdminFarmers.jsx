import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";


function AdminFarmers() {

    const [farmers, setFarmers] = useState([]);

    

    const loadFarmers = () => {
        api.get("/admin/farmers")
            .then(res => setFarmers(res.data))
            .catch(err => console.error("Failed to load farmers", err));
    };

    useEffect(() => {

        loadFarmers();

    }, []);

    const updateStatus = (id, status) => {
        api.put(`/admin/farmer/${id}/status`, null, {
            params: { status }
        })
        .then(() => loadFarmers())
        .catch(err => console.error("Failed to update status", err));
    };

    return (
        <>
            <Navbar title="Manage Farmers" />

            <div className="container mt-4">
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {farmers.map(f => (
                            <tr key={f.id}>
                                <td>{f.id}</td>
                                <td>{f.email}</td>
                                <td>{f.status}</td>
                                <td>
                                    {f.status === "ACTIVE" ? (
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => updateStatus(f.id, "DISABLED")}
                                        >
                                            Disable
                                        </button>
                                    ) : (
                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={() => updateStatus(f.id, "ACTIVE")}
                                        >
                                            Enable
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default AdminFarmers;