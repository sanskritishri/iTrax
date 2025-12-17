import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"; // your existing logo

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white animate-fadeIn">
      <div className="flex flex-col items-center">
        
        {/* Logo */}
        <img 
          src={logo} 
          alt="iTrax Logo"
          className="w-28 h-28 mb-4 animate-pop"
        />

        {/* App Name */}
        <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
          iTrax
        </h1>

      </div>
    </div>
  );
}
