import Signup from "./signup";
import Login from "./login";
import { useState } from "react";

export default function Registerbox() {
  const [sign, setSign] = useState();
  const handleSign = () => {
    setSign(!sign);
  };
  return (
    <div>
      <div className=" w-140 absolute left-1/2 top-1/2 -translate-1/2">
        <div className="backdrop-blur-xl w-full bg-cyan-900/30 border-1 border-cyan-400 pt-8 rounded-lg shadow-2xl overflow-hidden">
          <div className="px-15 pb-8">
            <h2 className="text-white text-4xl font-medium block text-center pb-8">
              {!sign ? "Sign Up" : "Login"}
            </h2>
            {!sign ? <Signup /> : <Login />}
          </div>
          <button
            onClick={handleSign}
            className="bg-white w-full text-3xl text-cyan-500 py-4 rounded-[50%] rounded-bl-none rounded-br-none"
          >
            {!sign ? "Login" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}

// background: transparent;
// background-size: cover;
// height: 100vh;
// width: 100%;
// backdrop-filter: blur(30px);
