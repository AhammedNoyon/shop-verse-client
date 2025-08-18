import React from "react";

const Register = () => {
  return (
    <div>
      <h3> Please register here</h3>

      <form>
        <input type="email" name="email" />
        <input type="password" name="password" />
        <input type="password" name="confirmedPassword" />
      </form>
    </div>
  );
};

export default Register;
