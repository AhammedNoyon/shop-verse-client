import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { MdOutlineClose } from "react-icons/md";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  // console.log(open);
  return (
    <>
      <div className="flex justify-between items-center bg-red-200 ">
        <div className="flex items-center gap-2 md:gap-x-5">
          <div className="lg:hidden text-3xl" onClick={() => setOpen(!open)}>
            {open ? <MdOutlineClose /> : <IoMenu />}
          </div>

          <h3 className=" text-3xl md:text-5xl font-semibold">Shop Verse</h3>
        </div>

        <div
          className={`flex flex-col lg:flex-row items-center md:gap-6 text-lg md:text-xl absolute lg:block  bg-red-200 
            ${open ? "top-11 w-full h-full " : "-top-36 lg:top-0"}
            `}
        >
          <Link className="hover:text-green-500 hover:underline">Shop</Link>
          <Link className="hover:text-green-500 hover:underline">About</Link>
          <Link className="hover:text-green-500 hover:underline">Contact</Link>
        </div>

        <div>
          <Link>
            <button className="text-xl font-bold bg-red-400 px-3 py-2 rounded-lg text-white">
              Login
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
