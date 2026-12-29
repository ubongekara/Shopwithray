import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, getToken } from "../api";

const shell = "mx-auto max-w-5xl px-4 py-12 sm:px-6";
const card = "border border-gray-200 bg-white p-5 sm:p-7";
const money = (value) => `₦${Number(value || 0).toLocaleString("en-NG")}`;

export function Dashboard() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ray_user") || "null");
    } catch {
      return null;
    }
  });
  const [summary, setSummary] = useState({ orders: 0, unread: 0 });
  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/auth/me", { token: getToken() }),
      apiRequest("/orders", { token: getToken() }),
      apiRequest("/notifications", { token: getToken() }),
    ])
      .then(([me, orders, notifications]) => {
        if (active) {
          setUser(me.user);
          localStorage.setItem("ray_user", JSON.stringify(me.user));
          setSummary({
            orders: orders.orders.length,
            unread: notifications.notifications.filter((n) => !n.readAt).length,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return (
    <main className={shell}>
      <p className="text-xs font-bold uppercase tracking-widest text-[#3d1f00]">
        My account
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome{user?.name ? `, ${user.name}` : " back"}.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className={card}>
          <p className="text-sm text-gray-500">Orders</p>
          <p className="mt-2 text-3xl font-bold">{summary.orders}</p>
          <Link
            className="mt-4 inline-block text-sm font-bold underline"
            to="/account/track-order"
          >
            Track an order
          </Link>
        </div>
        <div className={card}>
          <p className="text-sm text-gray-500">Unread notifications</p>
          <p className="mt-2 text-3xl font-bold">{summary.unread}</p>
          <Link
            className="mt-4 inline-block text-sm font-bold underline"
            to="/account/notifications"
          >
            View notifications
          </Link>
        </div>
      </div>
      <section className={`${card} mt-4`}>
        <h2 className="font-bold uppercase">Account details</h2>
        <p className="mt-3 text-sm">{user?.name || ""}</p>
        <p className="text-sm text-gray-600">{user?.email || ""}</p>
      </section>
    </main>
  );
}

export function TrackOrder() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    apiRequest("/orders", { token: getToken() })
      .then((data) => setOrders(data.orders))
      .catch((e) => setError(e.message));
  }, []);
  return (
    <main className={shell}>
      <p className="text-xs font-bold uppercase tracking-widest text-[#3d1f00]">
        My account
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase">Track Order</h1>
      <p className="mt-2 text-gray-600">
        Your order status updates will appear here.
      </p>
      {error && (
        <p role="alert" className="mt-6 text-red-700">
          {error}
        </p>
      )}
      {!error && !orders.length && (
        <div className={`${card} mt-8 text-center`}>
          <h2 className="font-bold">No orders yet</h2>
          <p className="mt-2 text-sm text-gray-600">
            Orders you place will show here with their current status.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-block bg-black px-5 py-3 text-xs font-bold uppercase text-white"
          >
            Shop now
          </Link>
        </div>
      )}
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <article key={order.id} className={card}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold">
                  Order #{order.id.slice(0, 8).toUpperCase()}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold">{money(order.total)}</p>
                <span className="mt-1 inline-block border border-gray-300 px-2 py-1 text-xs capitalize">
                  {order.status}
                </span>
              </div>
            </div>
            <ul className="mt-4 divide-y divide-gray-100">
              {order.items.map((item, i) => (
                <li
                  key={`${item.id}-${i}`}
                  className="flex justify-between py-2 text-sm"
                >
                  <span>
                    {item.name} · Size {item.size} × {item.quantity}
                  </span>
                  <span>{money(Number(item.price) * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </main>
  );
}

export function Notifications() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const load = () =>
    apiRequest("/notifications", { token: getToken() })
      .then((data) => setItems(data.notifications))
      .catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);
  const markAll = async () => {
    await apiRequest("/notifications/read-all", {
      method: "PATCH",
      token: getToken(),
    });
    await load();
  };
  const markRead = async (id) => {
    await apiRequest(`/notifications/${id}/read`, {
      method: "PATCH",
      token: getToken(),
    });
    await load();
  };
  return (
    <main className={shell}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#3d1f00]">
            My account
          </p>
          <h1 className="mt-2 text-3xl font-extrabold uppercase">
            Notifications
          </h1>
        </div>
        {items.some((item) => !item.readAt) && (
          <button onClick={markAll} className="text-sm font-bold underline">
            Mark all as read
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-6 text-red-700">
          {error}
        </p>
      )}
      {!error && !items.length && (
        <div className={`${card} mt-8 text-center`}>
          <p className="font-bold">No notifications yet</p>
          <p className="mt-2 text-sm text-gray-600">
            Order updates and account messages will appear here.
          </p>
        </div>
      )}
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <article
            key={item.id}
            className={`${card} ${item.readAt ? "" : "border-l-4 border-l-[#3d1f00]"}`}
          >
            <div className="flex justify-between gap-4">
              <div>
                <h2 className="font-bold">{item.title}</h2>
                <p className="mt-2 text-sm text-gray-600">{item.body}</p>
                <time className="mt-3 block text-xs text-gray-400">
                  {new Date(item.createdAt).toLocaleString()}
                </time>
              </div>
              {!item.readAt && (
                <button
                  onClick={() => markRead(item.id)}
                  className="shrink-0 text-xs font-bold underline"
                >
                  Mark read
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
