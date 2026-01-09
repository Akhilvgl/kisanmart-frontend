import Navbar from "../components/Navbar";
import ProductList from "../user/ProductList";

function UserDashboard(){

    return (
        <>
            <Navbar title="User Dashboard" />
             <div className="container mt-4">
                <h3>Welcome User</h3>
            </div>
            <ProductList />
        </>

    );
}

export default UserDashboard;