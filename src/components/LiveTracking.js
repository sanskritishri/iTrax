import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import { auth, firestoreDb } from "../firebase/firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

// Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function LiveTracking() {
  const [ip, setIp] = useState("");
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLocate = async () => {
    if (!ip) {
      alert("Enter IP address");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Fetch location from IP API
      const res = await fetch(`https://ipapi.co/${ip}/json/`);
      const data = await res.json();

      if (data.error) {
        alert("Invalid IP address");
        setLoading(false);
        return;
      }

      const locationData = {
        lat: data.latitude,
        lng: data.longitude,
        city: data.city,
        country: data.country_name,
      };

      // 2️⃣ Show on map
      setLocation(locationData);

      // 3️⃣ SAVE TO FIRESTORE 🔥
      const user = auth.currentUser;

      if (user) {
        await addDoc(collection(firestoreDb, "ip_searches"), {
          uid: user.uid,
          ip: ip,
          lat: locationData.lat,
          lng: locationData.lng,
          city: locationData.city,
          country: locationData.country,
          createdAt: serverTimestamp(),
        });
      }

    } catch (error) {
      console.error(error);
      alert("Failed to fetch location");
    }

    setLoading(false);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-white">

      {/* Header */}
      <div className="p-4 text-lg font-semibold shadow">
        Live Tracking (IP-based)
      </div>

      {/* IP Input */}
      <div className="p-4 space-y-3">
        <input
          type="text"
          placeholder="Enter IP address (e.g. 8.8.8.8)"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="w-full border rounded-lg p-3 outline-none"
        />

        <button
          onClick={handleLocate}
          className="w-full bg-[#2A8D68] text-white p-3 rounded-lg font-medium"
        >
          {loading ? "Locating..." : "Locate on Map"}
        </button>
      </div>

      {/* MAP */}
      <div className="flex-1">
        {location ? (
          <MapContainer
            center={[location.lat, location.lng]}
            zoom={10}
            className="h-full w-full"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[location.lat, location.lng]}>
              <Popup>
                {location.city}, {location.country}
              </Popup>
            </Marker>
          </MapContainer>
        ) : (
          <div className="h-full bg-gray-200 flex items-center justify-center text-gray-500">
            Enter IP to view location on map
          </div>
        )}
      </div>

    </div>
  );
}
