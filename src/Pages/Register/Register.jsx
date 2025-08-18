import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = () => {
  // show and hide password by icon click
  const [showPass, setShowPass] = useState(false);

  // collect value of register form for create user with firebase

  const handleSubmit = (event) => {
    event.preventDefault();
    // console.log("register button clicked");

    const form = new FormData(event.target);

    const name = form.get("name");
    const Photo = form.get("Photo");
    const email = form.get("email");
    const password = form.get("password");

    console.log({
      name,
      Photo,
      email,
      password,
    });
  };

  return (
    <div>
      <div className="max-w-md mx-auto mt-28">
        <h3 className="text-3xl font-bold mb-10"> Please register here</h3>

        <form onSubmit={handleSubmit} className="flex flex-col  gap-y-4">
          <input
            required
            className="input focus:cursor-pointer focus:border-red-600  border-2"
            placeholder="Name"
            type="text"
            name="name"
          />
          <input
            required
            className="input focus:cursor-pointer focus:border-red-600  border-2"
            placeholder="Photo Url"
            type="url"
            name="Photo"
          />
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
          <div className="flex items-center  gap-x-4">
            <input type="checkbox" name="checked" />
            <p className="text-lg font-medium">Accept terms and conditions</p>
          </div>
          <button
            type="submit"
            className="border-2 hover:shadow-2xl hover:border-green-600 shadow-lg py-2 px-4  bg-red-300 text-white text-xl font-bold hover:cursor-pointer w-fit"
          >
            Register
          </button>
        </form>

        <div>
          <p>
            Already have an account? Please
            <Link
              to="/login"
              className="text-red-600 text-xl font-bold hover:cursor-pointer underline ml-2"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
