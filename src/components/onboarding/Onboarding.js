import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../../firebase/firebaseConfig";
import { auth } from "../../firebase/firebaseConfig";
import { ref, set } from "firebase/database";

export default function Onboarding() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState("English");

  const navigate = useNavigate();

  // Save onboarding details
  const saveDetails = async () => {
    if (!name || !phone) {
      alert("Please fill all fields");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      alert("Login first!");
      navigate("/login");
      return;
    }

    await set(ref(db, "users/" + user.uid + "/profile"), {
      name,
      phone,
      language,
    });

    navigate("/dashboard");
  };

  const LanguageCard = ({ label }) => (
    <div
      onClick={() => setLanguage(label)}
      className={`cursor-pointer p-4 rounded-2xl border mb-3 text-lg transition 
        ${
          language === label
            ? "bg-[#E4F3EB] border-[#8AC5A4] text-[#3A7F63]"
            : "bg-[#F8FAF9] border-[#E1EDE7] text-gray-600"
        }`}
    >
      {label}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)]">

        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">
          Welcome to iTrax
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Let's personalize your experience
        </p>

        {/* NAME */}
        <div className="mb-5">
          <label className="block text-gray-600 mb-2">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 rounded-2xl bg-[#E9F5EE] border border-[#D6EDE3]
                       placeholder-gray-500 text-gray-700 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* PHONE */}
        <div className="mb-5">
          <label className="block text-gray-600 mb-2">Phone Number</label>
          <input
            type="text"
            placeholder="Enter your phone"
            className="w-full p-3 rounded-2xl bg-[#E9F5EE] border border-[#D6EDE3]
                       placeholder-gray-500 text-gray-700 outline-none"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* LANGUAGE */}
        <label className="block text-gray-600 mb-2">Choose Language</label>
        <LanguageCard label="English" />
        <LanguageCard label="Hindi" />
        <LanguageCard label="Hinglish" />

        {/* CONTINUE BUTTON */}
        <button
          onClick={saveDetails}
          className="w-full py-3 mt-5 rounded-full bg-[#4A8F76] hover:bg-[#3D7A65]
                     text-white text-lg font-medium transition-all shadow-md"
        >
          Continue →
        </button>

      </div>

    </div>
  );
}
