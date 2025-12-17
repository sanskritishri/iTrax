import { useEffect, useState } from "react";
import { auth, firestoreDb } from "../firebase/firebaseConfig";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      const q = query(
        collection(firestoreDb, "ip_searches"),
        where("uid", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const unsubscribeData = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setHistory(data);
        setLoading(false);
      });

      // cleanup Firestore listener
      return () => unsubscribeData();
    });

    // cleanup auth listener
    return () => unsubscribeAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading history...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <h2 className="text-xl font-semibold mb-4">Location History</h2>

      {history.length === 0 ? (
        <p className="text-gray-500">No searches yet</p>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-3 shadow-sm"
            >
              <p className="font-medium">IP: {item.ip}</p>
              <p className="text-sm text-gray-600">
                {item.city}, {item.country}
              </p>
              <p className="text-xs text-gray-400">
                Lat: {item.lat}, Lng: {item.lng}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
