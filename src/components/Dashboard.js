import { useEffect, useState } from "react";
import { auth, realtimeDb } from "../firebase/firebaseConfig";
import { ref, onValue } from "firebase/database";
import { useNavigate } from "react-router-dom";

import { 
  FaMapMarkedAlt, 
  FaUserPlus, 
  FaHistory, 
  FaBell, 
  FaFileAlt, 
  FaCog,
  FaHeadset,
  FaHome
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  // Fetch user details (Name for greeting)
  useEffect(() => {
    const user = auth.currentUser;

    if (user) {
      onValue(ref(realtimeDb, "users/" + user.uid), (snapshot) => {
        const data = snapshot.val();
        if (data?.name) setName(data.name);
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white animate-fadeIn">

      {/* TOP HEADER GRADIENT */}
      <div className="bg-gradient-to-br from-[#dff6e4] to-[#b7e3d0] p-8 rounded-b-3xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Good Evening{ name ? `, ${name}` : "" } 👋
        </h1>
        <p className="text-gray-700 text-lg">Welcome to iTrax</p>
      </div>

      {/* QUICK ACTIONS GRID */}
      <div className="p-6 grid grid-cols-2 gap-5">

        {/* Live Tracking */}
      
        <div
          onClick={() => navigate("/dashboard/live-tracking")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition active:scale-95"
        >
          <FaMapMarkedAlt size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Live Tracking</p>
        </div>


        {/* Add Member */}
        <div
          onClick={() => navigate("/dashboard/add-member")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition"
        >
          <FaUserPlus size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Add Member</p>
        </div>

        {/* Location History */}
        <div
           onClick={() => navigate("/dashboard/history")}
           className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition active:scale-95"
       >
     
          <FaHistory size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Location History</p>
        </div>

        {/* Alerts */}
        <div
          onClick={() => navigate("/dashboard/history")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition"
        >
          <FaBell size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Alerts</p>
        </div>

        {/* Reports */}
        <div
          onClick={() => navigate("/dashboard/reports")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition"
        >
          <FaFileAlt size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Reports</p>
        </div>

        {/* Settings */}
        <div
          onClick={() => navigate("/dashboard/settings")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition"
        >
          <FaCog size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Settings</p>
        </div>

        {/* Support */}
        <div
          onClick={() => navigate("/dashboard/support")}
          className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center cursor-pointer hover:shadow-xl transition col-span-2"
        >
          <FaHeadset size={30} className="text-[#2A8D68]" />
          <p className="mt-3 text-gray-800 font-medium">Support</p>
        </div>

      </div>

      {/* BOTTOM NAVIGATION BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg py-3 flex justify-around items-center rounded-t-3xl">

        <div className="flex flex-col items-center text-[#2A8D68]">
          <FaHome size={22} />
          <p className="text-xs mt-1">Home</p>
        </div>

        <div className="flex flex-col items-center text-gray-500">
          <FaBell size={22} />
          <p className="text-xs mt-1">Alerts</p>
        </div>

        <div className="flex flex-col items-center text-gray-500">
          <FaFileAlt size={22} />
          <p className="text-xs mt-1">Reports</p>
        </div>

        <div className="flex flex-col items-center text-gray-500">
          <FaCog size={22} />
          <p className="text-xs mt-1">Settings</p>
        </div>

      </div>
    </div>
  );
}
