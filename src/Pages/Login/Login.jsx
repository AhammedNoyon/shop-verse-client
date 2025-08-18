import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  // console.log(showPass);

  // collect value of register form for create user with firebase

  const handleSubmit = (event) => {
    event.preventDefault();
    // console.log("register button clicked");

    const form = new FormData(event.target);

    const email = form.get("email");
    const password = form.get("password");
    const confirmedPass = form.get("confirmedPass");

    console.log({
      email,
      password,
      confirmedPass,
    });
  };

  return (
    <div className="max-w-md mx-auto mt-28">
      <h3 className="text-3xl font-bold mb-10"> Please register here</h3>

      <form onSubmit={handleSubmit} className="flex flex-col  gap-y-4">
        <input
          required
          className="input focus:cursor-pointer focus:border-red-600  border-2"
          placeholder="Email"
          type="email"
          name="email"
        />
        <div className="relative">
          <input
            required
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
              required
              placeholder="Confirmed Password"
              className="input focus:cursor-pointer focus:border-red-600 border-2 "
              type={showPass ? "text" : "password"}
              name="confirmedPass"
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
