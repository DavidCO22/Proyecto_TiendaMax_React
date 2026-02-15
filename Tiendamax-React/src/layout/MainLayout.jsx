import { useAuth } from "../auth/useAuth";
import { Navbar } from "../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {

    const {loadong} = useAuth()

    return(
        <>
            <Navbar />
            {loadong?
                <p>Loading...</p> :
                <Outlet />
            }
        </>
    )
}