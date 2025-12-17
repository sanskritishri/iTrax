import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, realtimeDb } from "../firebase/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { FaGoogle, FaEnvelope, FaLock } from "react-icons/fa";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!email || !password || !confirmPass)
      return alert("All fields are required");

    if (password !== confirmPass)
      return alert("Passwords do not match");

    try {
      // Create user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // Save initial user data (name will be added during onboarding)
      await set(ref(realtimeDb, "users/" + user.uid), {
        email,
        uid: user.uid,
        onboardingCompleted: false
      });

      // Go to onboarding
      navigate("/onboarding/welcome");

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Google Signup
  const googleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);

      await set(ref(realtimeDb, "users/" + res.user.uid), {
        email: res.user.email,
        name: res.user.displayName,
        uid: res.user.uid,
        onboardingCompleted: false
      });

      navigate("/onboarding/welcome");
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 animate-fadeIn">
      
      {/* GRADIENT CARD */}
      <div className="w-full max-w-md bg-gradient-to-br from-[#dff6e4] to-[#b7e3d0] rounded-3xl p-8 shadow-xl animate-slideUp">

        <h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">
          Create Account
        </h2>

        {/* EMAIL */}
        <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
          <FaEnvelope className="text-gray-500 mr-3" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-lg outline-none"
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
          <FaLock className="text-gray-500 mr-3" />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-lg outline-none"
          />
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
          <FaLock className="text-gray-500 mr-3" />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            className="w-full text-lg outline-none"
          />
        </div>

        {/* CONTINUE */}
        <button
          onClick={handleSignup}
          className="w-full bg-[#2A8D68] hover:bg-[#24795a] text-white text-lg py-3 rounded-xl transition flex justify-center items-center"
        >
          Continue →
        </button>

        <div className="text-center text-gray-600 mt-6 mb-3">or</div>

        {/* GOOGLE SIGNUP */}
        <button
          onClick={googleSignup}
          className="w-full bg-white text-gray-700 text-lg py-3 rounded-xl flex justify-center items-center gap-3 shadow-sm"
        >
          <FaGoogle /> Sign up with Google
        </button>

        {/* LOGIN */}
        <p className="text-center mt-6 text-gray-700">
          Already have an account?{" "}
          <span
            className="text-[#2A8D68] font-semibold cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
