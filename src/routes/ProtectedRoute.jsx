import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }){

    const token = localStorage.getItem("token");

    let isAuthorized = false;

    if(token){

        try{

            const payload = JSON.parse(atob(token.split(".")[1]));
            const role = payload.role;

            if(!allowedRoles || allowedRoles.includes(role)){
                isAuthorized = true;
            }

        } catch {
            localStorage.removeItem("token");
        }
    }

    if (!isAuthorized){
         return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;