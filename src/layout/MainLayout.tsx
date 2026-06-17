import Footer from "@/components/share/Footer/Footer";
import Navbar from "@/components/share/Navbar/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            <div className="p-4" style={{ height: 'calc(100vh - 105px)', overflow: 'auto' }}>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default MainLayout;