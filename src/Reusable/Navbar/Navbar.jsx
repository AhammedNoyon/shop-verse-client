import { useContext, useState } from "react";
import { IoMenu } from "react-icons/io5";
import { MdOutlineClose, MdOutlineShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  // console.log(open);
  const { name } = useContext(AuthContext);
  console.log(name);

  const menuItems = (
    <>
      <Link to="/shop" className="hover:text-green-500 hover:underline">
        Shop
      </Link>
      <Link to="/about" className="hover:text-green-500 hover:underline">
        About
      </Link>
      <Link to="/contact" className="hover:text-green-500 hover:underline">
        Contact
      </Link>
    </>
  );
  return (
    <>
      <div className="flex justify-between items-center bg-red-200 py-4">
        <div className="flex items-center gap-2 md:gap-x-5">
          <div className="lg:hidden text-3xl" onClick={() => setOpen(!open)}>
            {open ? <MdOutlineClose /> : <IoMenu />}
          </div>

          <Link to="/">
            <h3 className=" text-3xl md:text-5xl font-semibold">Shop Verse</h3>
          </Link>
        </div>

        <div
          className={`flex flex-col lg:flex-row items-center md:gap-6 text-lg md:text-xl absolute lg:block  bg-red-200 
            ${open ? "top-[75px] w-full h-full z-50" : "-top-36 lg:top-0"}
            `}
        >
          {menuItems}
        </div>

        <div className="flex items-center gap-x-4 md:gap-x-8">
          <div className="text-3xl text-red-500 font-bold">
            <MdOutlineShoppingCart />
          </div>
          <div>
            <Link to="/login">
              <button className="text-xl font-bold bg-red-400 px-3 py-2 rounded-lg text-white">
                Login
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
