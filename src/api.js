const API_BASE = import.meta.env.VITE_API_URL || "";

export async function apiRequest(path, { token, ...options } = {}) {
  const response = await fetch(`${API_BASE}/api${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(data.message || "Unable to complete your request.");
  return data;
}

export const getToken = () => localStorage.getItem("ray_token");

export function notifyAuthChanged() {
  window.dispatchEvent(new Event("ray-auth-change"));
}

export function getStorageOwner() {
  const token = getToken();
  if (!token) return "guest";
  try {
    const user = JSON.parse(localStorage.getItem("ray_user") || "null");
    if (user?.id !== undefined && user?.id !== null) return `user-${user.id}`;
  } catch {
    // Use the current token as a fallback for older sessions without user data.
  }
  return `session-${token}`;
}
