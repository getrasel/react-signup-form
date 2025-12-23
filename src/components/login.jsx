import React, { useState } from "react";

export default function Login({ users }) {
  const [formdata, setFormdata] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value });
    console.log(formdata);
  };
  const validate = () => {
    const error = {};
    if (!formdata.username.trim()) error.username = "username is required";
    if (!formdata.password) error.password = "password is required";
    return error;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const validated = validate();
    setErrors(validated);
    if (Object.keys(validated).length === 0) {
      const exitingUsers = JSON.parse(localStorage.getItem("users")) || [];

      const user = exitingUsers.find(
        (u) =>
          u.username === formdata.username && u.password === formdata.password
      );

      if (user) {
        localStorage.setItem("LoggedInUser", JSON.stringify(user));
        setErrors({ uname: formdata.username });
        setFormdata({
          username: "",
          password: "",
        });
      } else {
        setErrors({ invalid: "Invalid username or password" });
      }
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="username"
          onChange={handleChange}
          value={formdata.username}
          placeholder="Username"
          className="input-style"
        />
        {errors.username && (
          <p className="pb-2 text-cyan-300">{errors.username}</p>
        )}
        <input
          type="password"
          name="password"
          onChange={handleChange}
          value={formdata.password}
          placeholder="Password"
          className="input-style"
        />
        {errors.password && (
          <p className="pb-2 text-cyan-300">{errors.password}</p>
        )}
        <button
          type="submit"
          className="w-full text-center bg-cyan-500 text-white py-3 px-5 rounded-full text-lg"
        >
          Login
        </button>
        {errors.invalid && (
          <h3 className="text-cyan-300 text-lg">{errors.invalid}</h3>
        )}
        {errors.uname && (
          <h3 className="text-cyan-300 text-xl">Username: {errors.uname}</h3>
        )}
      </form>
    </div>
  );
}
