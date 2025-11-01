import { Outlet } from "react-router-dom";
import { UserProvider } from "./UserContext";

function UserProviderWrapper() {
    return (
        <UserProvider>
            <Outlet />
        </UserProvider>
    )
}

export default UserProviderWrapper;