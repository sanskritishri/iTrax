import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function EmailLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    if (!email || !password) return alert("Please fill all fields");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

  <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)]">

    <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">
      Login with Email
    </h2>

    {/* EMAIL */}
    <div className="flex items-center rounded-2xl mb-4 px-4 py-3 
                    bg-[#E9F5EE] border border-[#D6EDE3]">
      <FaEnvelope className="text-[#4A8F76] mr-3" />
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full bg-transparent text-gray-700 placeholder-gray-500 
                   text-lg outline-none"
      />
    </div>

    {/* PASSWORD */}
    <div className="flex items-center rounded-2xl mb-4 px-4 py-3 
                    bg-[#E9F5EE] border border-[#D6EDE3]">
      <FaLock className="text-[#4A8F76] mr-3" />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full bg-transparent text-gray-700 placeholder-gray-500 
                   text-lg outline-none"
      />
    </div>

    {/* BUTTON – SOFT MINT */}
    <button
      onClick={loginUser}
      className="w-full py-3 rounded-full 
                 bg-[#4A8F76] hover:bg-[#3D7A65] 
                 text-white text-lg font-medium 
                 transition-all shadow-md"
    >
      Login
    </button>

    <p className="text-center mt-5 text-gray-600">
      Don’t have an account?{" "}
      <span
        className="text-blue-600 cursor-pointer"
        onClick={() => navigate('/signup')}
      >
        Sign up
      </span>
    </p>

  </div>

</div>
  );
}
