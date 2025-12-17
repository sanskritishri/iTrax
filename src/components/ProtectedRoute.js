import { auth } from "../firebase/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    // Listen to Firebase login state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setLoggedInUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="text-center p-6 text-lg font-semibold">
        Loading...
      </div>
    );
  }

  // If not logged in → go back to login page
  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → show dashboard (children)
  return children;
}
