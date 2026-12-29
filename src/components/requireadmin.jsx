import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { apiRequest, getToken } from "../api";

export default function RequireAdmin({ children }) {
  const [state, setState] = useState(() => getToken() ? "checking" : "signed-out");

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    let active = true;
    apiRequest("/auth/me", { token })
      .then(({ user }) => {
        if (!active) return;
        localStorage.setItem("ray_user", JSON.stringify(user));
        setState(user.role === "admin" ? "allowed" : "forbidden");
      })
      .catch(() => {
        if (active) setState("signed-out");
      });

    return () => { active = false; };
  }, []);

  if (state === "checking") {
    return <main className="grid min-h-[60vh] place-items-center px-5"><p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Checking administrator access...</p></main>;
  }
  if (state === "signed-out") return <Navigate to="/login" replace state={{ from: "/admin" }} />;
  if (state === "forbidden") return <Navigate to="/account/dashboard" replace />;
  return children;
}
