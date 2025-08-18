import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  // console.log(showPass);
  return (
    <div className="max-w-md mx-auto mt-28">
      <h3 className="text-3xl font-bold mb-10"> Please register here</h3>

      <form className="flex flex-col  gap-y-4">
        <input
          className="input focus:cursor-pointer focus:border-red-600  border-2"
          placeholder="Email"
          type="email"
          name="email"
        />
        <div className="relative">
          <input
            placeholder="password "
            className="input focus:cursor-pointer focus:border-red-600 border-2 "
            type={showPass ? "text" : "password"}
            name="password"
          />
          <div
            onClick={() => setShowPass(!showPass)}
            className="absolute top-3 right-36 text-xl "
          >
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </div>
        </div>
        <div>
          <div className="relative">
            <input
              placeholder="Confirmed Password"
              className="input focus:cursor-pointer focus:border-red-600 border-2 "
              type={showPass ? "text" : "password"}
              name="confirmedPassword"
            />
            <div
              onClick={() => setShowPass(!showPass)}
              className="absolute top-3 right-36 text-xl "
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="border-2 border-r-green-600 shadow-lg py-2 px-4  bg-red-300 text-white text-xl font-bold hover:cursor-pointer w-fit"
        >
          Login
        </button>
      </form>

      <div>
        <p>
          Don't have an account? Please
          <Link
            to="/register"
            className="text-red-600 text-xl font-bold hover:cursor-pointer underline ml-2"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
