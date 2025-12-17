import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, realtimeDb } from "../firebase/firebaseConfig";
import {
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { FaGoogle, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const navigate = useNavigate();

  // Recaptcha
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        { size: "invisible" },
        auth
      );
    }
  };

  const sendOTP = async () => {
    if (phone.length !== 10) return alert("Enter a valid 10-digit number");

    setupRecaptcha();

    try {
      const result = await signInWithPhoneNumber(
        auth,
        "+91" + phone,
        window.recaptchaVerifier
      );

      window.confirmationResult = result;
      setIsOtpSent(true);
      alert("OTP Sent!");
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    }
  };

  const verifyOTP = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      const res = await window.confirmationResult.confirm(otp);
      const user = res.user;

      await set(ref(realtimeDb, "users/" + user.uid), {
        phone,
        uid: user.uid,
      });

      navigate("/onboarding/welcome");
    } catch (err) {
      alert("Invalid OTP");
    }
  };

  // Google Login
  const googleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);

      await set(ref(realtimeDb, "users/" + res.user.uid), {
        name: res.user.displayName,
        email: res.user.email,
      });

      navigate("/onboarding/welcome");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 animate-fadeIn">
      
      {/* BEAUTIFUL GRADIENT CARD */}
      <div className="w-full max-w-md bg-gradient-to-br from-[#dff6e4] to-[#b7e3d0] rounded-3xl p-8 shadow-xl animate-slideUp">

        {/* TITLE */}
        <h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">
          Login
        </h2>

        {!isOtpSent ? (
          <>
            {/* PHONE INPUT */}
            <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
              <FaPhoneAlt className="text-gray-500 mr-3" />
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-lg outline-none"
              />
            </div>

            {/* SEND OTP BUTTON */}
            <button
              onClick={sendOTP}
              className="w-full bg-[#2A8D68] hover:bg-[#24795a] text-white text-lg py-3 rounded-xl mt-2 transition flex justify-center items-center gap-2"
            >
              Continue →
            </button>
          </>
        ) : (
          <>
            {/* OTP INPUT */}
            <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full text-lg outline-none"
              />
            </div>

            {/* VERIFY BUTTON */}
            <button
              onClick={verifyOTP}
              className="w-full bg-[#2A8D68] hover:bg-[#24795a] text-white text-lg py-3 rounded-xl transition"
            >
              Verify →
            </button>
          </>
        )}

        {/* DIVIDER */}
        <div className="text-center text-gray-500 mt-6 mb-3">or</div>

        {/* EMAIL LOGIN */}
        <button
          onClick={() => navigate("/email-login")}
          className="w-full bg-white text-gray-700 text-lg py-3 rounded-xl flex justify-center items-center gap-3 mb-3 shadow-sm"
        >
          <FaEnvelope /> Continue with Email
        </button>

        {/* GOOGLE LOGIN */}
        <button
          onClick={googleLogin}
          className="w-full bg-white text-gray-700 text-lg py-3 rounded-xl flex justify-center items-center gap-3 shadow-sm"
        >
          <FaGoogle /> Sign in with Google
        </button>

        {/* SIGNUP LINK */}
        <p className="text-center mt-6 text-gray-700">
          New to iTrax?{" "}
          <span
            className="text-[#2A8D68] font-semibold cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Create account
          </span>
        </p>
      </div>

      <div id="recaptcha-container"></div>
    </div>
  );
}
