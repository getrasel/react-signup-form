import React, { useState } from "react";

export default function Signup() {
  const [formdata, setFormdata] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value });
  };
  const validate = () => {
    const validation = {};
    if (!formdata.username.trim()) validation.username = "Username is required";
    if (!formdata.email) {
      validation.email = "email is required";
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      validation.email = "email is invalid";
    }
    if (!formdata.password) {
      validation.password = "password is required";
    } else if (formdata.password < 4) {
      validation.password = "Password must be at least 4 characters";
    }
    if (formdata.confirmpassword !== formdata.password) {
      validation.confirmpassword = "password do not match";
    }

    return validation;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate();
    setErrors(error);
    if (Object.keys(error).length === 0) {
      const exitingUsers = JSON.parse(localStorage.getItem("users")) || [];

      const duplicate = exitingUsers.find(
        (u) => u.username === formdata.username
      );

      if (duplicate) {
        setErrors({ username: "Username already taken" });
        return;
      }
      const updateUsers = [...exitingUsers, formdata];

      localStorage.setItem("users", JSON.stringify(updateUsers));

      setErrors({
        success: "Signup Successfully Done",
      });
      setFormdata({
        username: "",
        password: "",
        email: "",
        confirmpassword: "",
      });

      // setUsers([...users, formdata]); without localstorage
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="username"
          value={formdata.username}
          onChange={handleChange}
          placeholder="Username"
          className="input-style"
        />
        {errors.username && (
          <p className="pb-2 text-cyan-300">{errors.username}</p>
        )}
        <input
          type="email"
          name="email"
          value={formdata.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="input-style"
        />
        {errors.email && <p className="pb-2 text-cyan-300">{errors.email}</p>}
        <input
          type="password"
          name="password"
          value={formdata.password}
          onChange={handleChange}
          placeholder="Password"
          className="input-style"
        />
        {errors.password && (
          <p className="pb-2 text-cyan-300">{errors.password}</p>
        )}
        <input
          type="password"
          name="confirmpassword"
          value={formdata.confirmpassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          className="input-style"
        />
        {errors.confirmpassword && (
          <p className="pb-2 text-cyan-300">{errors.confirmpassword}</p>
        )}
        <button
          type="submit"
          className="w-full text-center bg-cyan-500 text-white py-3 px-5 rounded-full text-lg"
        >
          Sign Up
        </button>
        {errors.success && (
          <h3 className="text-cyan-300 text-lg">{errors.success}</h3>
        )}
      </form>
    </div>
  );
}
