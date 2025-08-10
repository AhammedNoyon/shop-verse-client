import { Outlet } from "react-router-dom";
import Navbar from "../../Reusable/Navbar/Navbar";
import Footer from "../../Reusable/Footer/Footer";

const MainLayouts = () => {
  return (
    <>
      <div className="w-full mx-auto">
        <Navbar />
      </div>

      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayouts;
