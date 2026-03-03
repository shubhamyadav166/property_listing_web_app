import { Outlet } from "react-router-dom";
import Navbar from "./componensts/Navbar";
import Footer from "./componensts/footer/Footer";

const Layout = () => {
    return (
        <div className="relative">
            <Navbar />

            {/* 👇 Page content will render here */}
            <Outlet />

            <Footer />
        </div>
    );
};
export default Layout;