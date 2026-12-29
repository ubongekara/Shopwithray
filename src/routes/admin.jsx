import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Archive, ArrowRight, Check, ChevronDown, CircleAlert, ClipboardList,
  LoaderCircle, Mail, Package, Pencil, Plus, RefreshCw,
  Search, Star, Trash2, Users, X,
} from "lucide-react";
import { apiRequest, getToken } from "../api";

const money = value => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(Number(value) || 0);
const formatDate = value => new Date(value).toLocaleString("en-NG", {
  dateStyle: "medium", timeStyle: "short",
});
const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
const inputStyle = "mt-1.5 w-full border border-[#dededb] bg-white px-3.5 py-3 text-sm text-[#171717] outline-none placeholder:text-[#8a8a86] focus:border-black";

const pageInfo = {
  overview: ["Store overview", "Dashboard", "Today at a glance across your catalog and orders."],
  products: ["Catalog management", "Products", "Manage product details, pricing, images, and visibility."],
  inventory: ["Stock control", "Inventory", "Review current stock and update available quantities."],
  orders: ["Order fulfillment", "Orders", "Review customer purchases and update their status."],
  customers: ["Customer directory", "Customers", "Customer accounts and their completed order activity."],
  reviews: ["Customer feedback", "Reviews", "Read published product reviews and moderate content."],
  messages: ["Customer care", "Contact messages", "Messages sent through the storefront contact form."],
  settings: ["Administrator profile", "Settings", "Manage the profile attached to your administrator account."],
};

function SectionHeading({ eyebrow, title, detail, action }) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div><p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#68452f]">{eyebrow}</p><h1 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1><p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#5f5f5b]">{detail}</p></div>{action}
  </div>;
}

function Metric({ label, value, note, icon: Icon }) {
  return <article className="border border-[#e3e3e0] bg-white p-5 sm:p-6"><div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#686864]">{label}</p><p className="mt-3 text-3xl font-extrabold tracking-tight">{value}</p><p className="mt-1 text-xs text-[#686864]">{note}</p></div><span className="grid size-10 place-items-center bg-[#f2efec] text-[#58351f]"><Icon className="size-5" /></span></div></article>;
}

export default function AdminDashboard({ page = "overview" }) {
  const [data, setData] = useState({ products: [], orders: [], customers: [], reviews: [], messages: [] });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [settingsUser, setSettingsUser] = useState(null);

  const load = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const token = getToken();
      const [products, orders, customers, reviews, messages] = await Promise.all([
        apiRequest("/products/admin/all", { token }),
        apiRequest("/orders/admin", { token }),
        apiRequest("/customers/admin", { token }),
        apiRequest("/reviews/admin", { token }),
        apiRequest("/contact/admin", { token }),
      ]);
      setData({ products: products.products, orders: orders.orders, customers: customers.customers, reviews: reviews.reviews, messages: messages.messages });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void load(); }, 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  useEffect(() => {
    if (page !== "settings") return;
    let active = true;
    apiRequest("/auth/me", { token: getToken() })
      .then(({ user }) => { if (active) setSettingsUser(user); })
      .catch(requestError => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, [page]);

  const notify = message => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  };

  const saveProduct = async form => {
    setSaving(true);
    try {
      const token = getToken();
      if (editing?.id) {
        await apiRequest(`/products/admin/${encodeURIComponent(editing.id)}`, { method: "PUT", token, body: JSON.stringify(form) });
        notify("Product updated.");
      } else {
        await apiRequest("/products/admin", { method: "POST", token, body: JSON.stringify(form) });
        notify("Product added to the catalog.");
      }
      setEditing(null);
      await load(true);
    } finally {
      setSaving(false);
    }
  };

  const deactivateProduct = async product => {
    if (!window.confirm(`Deactivate ${product.name}? It will be hidden from the store and retained in past orders.`)) return;
    setBusyId(product.id);
    setError("");
    try {
      await apiRequest(`/products/admin/${encodeURIComponent(product.id)}`, { method: "DELETE", token: getToken() });
      setData(current => ({ ...current, products: current.products.map(item => item.id === product.id ? { ...item, isActive: false } : item) }));
      notify("Product deactivated.");
    } catch (requestError) { setError(requestError.message); }
    finally { setBusyId(""); }
  };

  const updateProduct = async product => {
    setBusyId(product.id);
    setError("");
    try {
      const { product: updated } = await apiRequest(`/products/admin/${encodeURIComponent(product.id)}`, {
        method: "PUT", token: getToken(), body: JSON.stringify(product),
      });
      setData(current => ({ ...current, products: current.products.map(item => item.id === updated.id ? updated : item) }));
      notify("Stock updated.");
    } catch (requestError) { setError(requestError.message); }
    finally { setBusyId(""); }
  };

  const updateOrder = async (order, status) => {
    setBusyId(order.id);
    setError("");
    try {
      const { order: updated } = await apiRequest(`/orders/admin/${order.id}/status`, { method: "PATCH", token: getToken(), body: JSON.stringify({ status }) });
      setData(current => ({ ...current, orders: current.orders.map(item => item.id === updated.id ? { ...item, ...updated } : item) }));
      notify(`Order updated to ${status}.`);
    } catch (requestError) { setError(requestError.message); }
    finally { setBusyId(""); }
  };

  const deleteReview = async review => {
    if (!window.confirm(`Remove the review from ${review.reviewerName}?`)) return;
    setBusyId(review.id);
    setError("");
    try {
      await apiRequest(`/reviews/admin/${review.id}`, { method: "DELETE", token: getToken() });
      setData(current => ({ ...current, reviews: current.reviews.filter(item => item.id !== review.id) }));
      notify("Review removed.");
    } catch (requestError) { setError(requestError.message); }
    finally { setBusyId(""); }
  };

  const title = pageInfo[page] || pageInfo.overview;
  const query = search.trim().toLowerCase();
  const filteredProducts = useMemo(() => data.products.filter(product => !query || [product.name, product.id, product.category].some(value => String(value || "").toLowerCase().includes(query))), [data.products, query]);
  const filteredCustomers = useMemo(() => data.customers.filter(customer => !query || [customer.name, customer.email].some(value => String(value || "").toLowerCase().includes(query))), [data.customers, query]);
  const filteredReviews = useMemo(() => data.reviews.filter(review => !query || [review.productName, review.reviewerName, review.text].some(value => String(value || "").toLowerCase().includes(query))), [data.reviews, query]);

  return <div className="min-w-0">
    <SectionHeading eyebrow={title[0]} title={title[1]} detail={title[2]} action={<button type="button" onClick={() => load(true)} disabled={refreshing || loading} className="inline-flex min-h-10 items-center gap-2 border border-[#dcdcd8] bg-white px-3.5 text-xs font-bold text-[#383835] hover:border-black disabled:opacity-50"><RefreshCw className={`size-3.5 ${refreshing ? "animate-spin" : ""}`} />Refresh</button>} />
    {error && <Alert message={error} onClose={() => setError("")} />}
    {notice && <div role="status" className="mb-5 flex items-center gap-2 border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-900"><Check className="size-4" />{notice}</div>}
    {loading ? <Loading /> : <>
      {page === "overview" && <Overview data={data} />}
      {page === "products" && <ProductsPage products={filteredProducts} search={search} setSearch={setSearch} onAdd={() => setEditing({})} onEdit={setEditing} onDeactivate={deactivateProduct} busyId={busyId} />}
      {page === "inventory" && <InventoryPage products={filteredProducts} search={search} setSearch={setSearch} busyId={busyId} onSave={updateProduct} />}
      {page === "orders" && <OrdersPage orders={data.orders} busyId={busyId} onStatus={updateOrder} />}
      {page === "customers" && <CustomersPage customers={filteredCustomers} search={search} setSearch={setSearch} />}
      {page === "reviews" && <ReviewsPage reviews={filteredReviews} search={search} setSearch={setSearch} busyId={busyId} onDelete={deleteReview} />}
      {page === "messages" && <MessagesPage messages={data.messages} />}
      {page === "settings" && <SettingsPage user={settingsUser} onSaved={user => { setSettingsUser(user); localStorage.setItem("ray_user", JSON.stringify(user)); notify("Administrator profile updated."); }} onError={setError} />}
    </>}
    {editing && <ProductForm key={editing.id || "new"} product={editing.id ? { ...editing, price: String(editing.price), stock: String(editing.stock), sortOrder: String(editing.sortOrder || 0) } : null} saving={saving} onClose={() => setEditing(null)} onSave={saveProduct} />}
  </div>;
}

function Overview({ data }) {
  const pending = data.orders.filter(order => ["pending", "processing"].includes(order.status)).length;
  const active = data.products.filter(product => product.isActive).length;
  const value = data.orders.filter(order => order.status !== "cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0);
  return <>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Metric label="Active products" value={active} note={`${data.products.length - active} inactive`} icon={Package} />
      <Metric label="Orders to process" value={pending} note="Pending or processing" icon={ClipboardList} />
      <Metric label="Customers" value={data.customers.length} note="Registered customer accounts" icon={Users} />
      <Metric label="Reviews" value={data.reviews.length} note="Published product reviews" icon={Star} />
    </div>
    <div className="mt-5 grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
      <section className="border border-[#e3e3e0] bg-white">
        <div className="flex items-center justify-between border-b border-[#ececea] px-5 py-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#73736f]">Latest activity</p><h2 className="mt-1 text-sm font-bold">Recent orders</h2></div><Link to="/admin/orders" className="inline-flex items-center gap-1 text-xs font-bold text-[#53331e]">View all <ArrowRight className="size-3.5" /></Link></div>
        {data.orders.length ? <div className="divide-y divide-[#f0f0ee]">{data.orders.slice(0, 5).map(order => <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><div><p className="text-sm font-bold">#{order.id.slice(0, 8).toUpperCase()} <span className="font-normal text-[#5f5f5b]">· {order.customerName || "Customer"}</span></p><p className="mt-1 text-xs text-[#70706c]">{formatDate(order.createdAt)}</p></div><div className="text-right"><p className="text-sm font-bold">{money(order.total)}</p><Status status={order.status} /></div></div>)}</div> : <Empty title="No orders yet" detail="Customer orders will appear here after checkout." />}
      </section>
      <section className="border border-[#e3e3e0] bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#73736f]">Store activity</p><h2 className="mt-1 text-sm font-bold">Order value</h2><p className="mt-5 text-3xl font-extrabold">{money(value)}</p><p className="mt-1 text-xs leading-5 text-[#686864]">Placed order value excluding cancelled orders.</p><div className="mt-5 space-y-2"><QuickLink to="/admin/inventory" icon={Package} label="Review inventory" /><QuickLink to="/admin/messages" icon={Mail} label={`${data.messages.length} contact messages`} /></div></section>
    </div>
  </>;
}

function QuickLink({ to, icon: Icon, label }) {
  return <Link to={to} className="flex min-h-11 items-center justify-between border border-[#e2e2df] px-3 text-xs font-semibold text-[#333] hover:border-black"><span className="flex items-center gap-2"><Icon className="size-4 text-[#5a3821]" />{label}</span><ArrowRight className="size-3.5" /></Link>;
}

function ProductsPage({ products, search, setSearch, onAdd, onEdit, onDeactivate, busyId }) {
  return <>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><SearchBox value={search} onChange={setSearch} placeholder="Search products, IDs, or categories" /><button onClick={onAdd} className="inline-flex min-h-10 items-center gap-2 bg-black px-4 text-xs font-bold text-white hover:bg-[#3d1f00]"><Plus className="size-4" />Add product</button></div>
    <ProductTable products={products} onEdit={onEdit} onDeactivate={onDeactivate} busyId={busyId} />
  </>;
}

function InventoryPage({ products, search, setSearch, busyId, onSave }) {
  return <>
    <div className="mb-4"><SearchBox value={search} onChange={setSearch} placeholder="Find inventory by product or category" /></div>
    {!products.length ? <Empty title="No inventory to show" detail="Products added to your catalog will appear here." /> : <div className="overflow-hidden border border-[#e3e3e0] bg-white"><div className="hidden grid-cols-[minmax(0,1.5fr)_0.6fr_0.7fr_1fr] gap-4 border-b border-[#e7e7e4] bg-[#f5f5f3] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#62625e] sm:grid"><span>Product</span><span>Category</span><span>Availability</span><span>Stock quantity</span></div><div className="divide-y divide-[#ededeb]">{products.map(product => <InventoryRow key={`${product.id}-${product.stock}`} product={product} busy={busyId === product.id} onSave={onSave} />)}</div></div>}
  </>;
}

function InventoryRow({ product, busy, onSave }) {
  const [stock, setStock] = useState(String(product.stock ?? 0));
  const dirty = Number(stock) !== Number(product.stock);
  const low = Number(product.stock) <= 5;
  const save = () => onSave({ ...product, stock: Number(stock) });
  return <div className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(0,1.5fr)_0.6fr_0.7fr_1fr] sm:items-center sm:gap-4">
    <div><p className="text-sm font-bold">{product.name}</p><p className="mt-0.5 text-xs text-[#73736f]">{product.id}</p></div><p className="text-xs text-[#5f5f5b]">{product.category}</p><div><Status status={!product.isActive ? "inactive" : low ? "low stock" : "in stock"} /></div>
    <div className="flex items-center gap-2"><label className="sr-only" htmlFor={`stock-${product.id}`}>Stock quantity for {product.name}</label><input id={`stock-${product.id}`} type="number" min="0" step="1" value={stock} onChange={event => setStock(event.target.value)} className="h-10 w-24 border border-[#dededb] px-3 text-sm outline-none focus:border-black" /><button onClick={save} disabled={!dirty || busy || !product.isActive || stock === "" || Number(stock) < 0} className="inline-flex h-10 items-center gap-2 bg-black px-3 text-xs font-bold text-white disabled:cursor-not-allowed disabled:bg-[#d7d7d4]"><Check className="size-3.5" />{busy ? "Saving" : "Save"}</button></div>
  </div>;
}

function OrdersPage({ orders, busyId, onStatus }) {
  return !orders.length ? <Empty title="No customer orders yet" detail="Orders will appear here when customers complete checkout." /> : <div className="space-y-3">{orders.map(order => <article key={order.id} className="border border-[#e3e3e0] bg-white p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ededeb] pb-4"><div><h2 className="text-sm font-extrabold">Order #{order.id.slice(0, 8).toUpperCase()}</h2><p className="mt-1 text-xs text-[#5f5f5b]">{order.customerName || "Customer"} · {order.customerEmail || ""}</p><p className="mt-1 text-[11px] text-[#777773]">{formatDate(order.createdAt)}</p></div><div className="flex items-center gap-2"><Status status={order.status} /><span className="text-sm font-extrabold">{money(order.total)}</span></div></div><ul className="divide-y divide-[#f0f0ee]">{(order.items || []).map((item, index) => <li key={`${item.id}-${index}`} className="flex flex-wrap justify-between gap-3 py-3 text-xs"><span className="font-semibold">{item.name}<span className="ml-2 font-normal text-[#666662]">{item.size} · Qty {item.quantity}</span></span><span className="text-[#5f5f5b]">{money(Number(item.price) * item.quantity)}</span></li>)}</ul><div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ededeb] pt-3"><span className="text-[10px] font-bold uppercase tracking-wider text-[#666662]">Change order status</span><label className="relative"><span className="sr-only">Order status</span><select disabled={busyId === order.id} value={order.status} onChange={event => onStatus(order, event.target.value)} className="h-10 min-w-40 appearance-none border border-[#dededb] bg-white pl-3 pr-9 text-xs font-bold capitalize outline-none focus:border-black">{statuses.map(status => <option key={status} value={status}>{status}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-3 size-3.5" /></label></div></article>)}</div>;
}

function CustomersPage({ customers, search, setSearch }) {
  return <><div className="mb-4"><SearchBox value={search} onChange={setSearch} placeholder="Search customer name or email" /></div>{!customers.length ? <Empty title="No customer accounts found" detail="Registered customer accounts will appear here." /> : <div className="overflow-x-auto border border-[#e3e3e0] bg-white"><table className="w-full min-w-[680px] border-collapse text-left"><thead className="bg-[#f5f5f3] text-[10px] font-bold uppercase tracking-wider text-[#62625e]"><tr><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Orders</th><th className="px-4 py-3">Order value</th></tr></thead><tbody className="divide-y divide-[#ededeb]">{customers.map(customer => <tr key={customer.id} className="text-sm"><td className="px-4 py-4"><p className="font-bold">{customer.name}</p><a className="mt-1 inline-block text-xs text-[#565653] underline underline-offset-2" href={`mailto:${customer.email}`}>{customer.email}</a></td><td className="px-4 py-4 text-xs text-[#5f5f5b]">{formatDate(customer.createdAt)}</td><td className="px-4 py-4 font-semibold">{customer.orderCount}</td><td className="px-4 py-4 font-semibold">{money(customer.totalSpent)}</td></tr>)}</tbody></table></div>}</>;
}

function ReviewsPage({ reviews, search, setSearch, busyId, onDelete }) {
  return <><div className="mb-4"><SearchBox value={search} onChange={setSearch} placeholder="Search reviews, products, or customers" /></div>{!reviews.length ? <Empty title="No reviews found" detail="Customer product reviews will appear here." /> : <div className="space-y-3">{reviews.map(review => <article key={review.id} className="border border-[#e3e3e0] bg-white p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><p className="text-sm font-bold">{review.productName}</p><p className="mt-1 text-xs text-[#5e5e5a]">{review.reviewerName} · {formatDate(review.createdAt)}</p><div className="mt-2 flex items-center gap-1 text-[#68452f]" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-3.5 ${index < review.rating ? "fill-current" : "text-[#d6d6d2]"}`} />)}<span className="ml-1 text-xs font-bold">{review.rating}/5</span>{review.isDemo && <span className="ml-2 border border-[#dededb] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#666662]">Demo</span>}</div></div><button onClick={() => onDelete(review)} disabled={busyId === review.id} className="inline-flex min-h-9 items-center gap-2 border border-[#dededb] px-3 text-xs font-semibold text-[#575753] hover:border-red-300 hover:text-red-800 disabled:opacity-50"><Trash2 className="size-3.5" />Remove</button></div><p className="mt-4 border-l-2 border-[#bba38f] pl-3 text-sm leading-6 text-[#3e3e3b]">{review.text}</p></article>)}</div>}</>;
}

function MessagesPage({ messages }) {
  return !messages.length ? <Empty title="No contact messages" detail="Messages sent through the storefront contact form will appear here." /> : <div className="space-y-3">{messages.map(message => <article key={message.id} className="border border-[#e3e3e0] bg-white p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-sm font-bold">{message.subject || "General enquiry"}</h2><p className="mt-1 text-xs text-[#5f5f5b]">{message.name} · <a className="underline underline-offset-2" href={`mailto:${message.email}`}>{message.email}</a></p></div><time className="text-[11px] text-[#686864]">{formatDate(message.createdAt)}</time></div><p className="mt-4 whitespace-pre-wrap border-l-2 border-[#bba38f] pl-3 text-sm leading-6 text-[#3e3e3b]">{message.message}</p><a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject || "Your message to RAY"}`)}`} className="mt-4 inline-flex min-h-9 items-center gap-2 text-xs font-bold text-[#55341e] underline underline-offset-4"><Mail className="size-3.5" />Reply by email</a></article>)}</div>;
}

function SettingsPage({ user, onSaved, onError }) {
  if (!user) return <Loading />;
  return <SettingsProfile user={user} onSaved={onSaved} onError={onError} />;
}

function SettingsProfile({ user, onSaved, onError }) {
  const [form, setForm] = useState(() => ({ name: user.name || "", email: user.email || "" }));
  const [saving, setSaving] = useState(false);
  const submit = async event => {
    event.preventDefault();
    setSaving(true);
    onError("");
    try {
      const { user: updated } = await apiRequest("/auth/me", { method: "PATCH", token: getToken(), body: JSON.stringify(form) });
      onSaved(updated);
    } catch (error) { onError(error.message); }
    finally { setSaving(false); }
  };
  return <section className="max-w-2xl border border-[#e3e3e0] bg-white p-5 sm:p-7"><div className="mb-5 border-b border-[#ededeb] pb-4"><h2 className="text-sm font-bold">Administrator profile</h2><p className="mt-1 text-xs leading-5 text-[#666662]">Update the name and email address on your owner account.</p></div><form onSubmit={submit} className="space-y-4"><label className="block text-xs font-bold text-[#383835]">Full name<input required minLength="2" className={inputStyle} value={form.name} onChange={event => setForm(current => ({ ...current, name: event.target.value }))} /></label><label className="block text-xs font-bold text-[#383835]">Email address<input required type="email" className={inputStyle} value={form.email} onChange={event => setForm(current => ({ ...current, email: event.target.value }))} /></label><div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ededeb] pt-4"><p className="text-xs text-[#666662]">Role: <span className="font-bold capitalize text-[#333]">{user.role}</span></p><button disabled={saving} className="inline-flex min-h-10 items-center gap-2 bg-black px-4 text-xs font-bold text-white disabled:opacity-60">{saving && <LoaderCircle className="size-3.5 animate-spin" />}{saving ? "Saving..." : "Save profile"}</button></div></form></section>;
}

function ProductForm({ product, saving, onClose, onSave }) {
  const initial = product || { id: "", name: "", price: "", category: "", badge: "", image: "", stock: "0", sortOrder: "0", isActive: true };
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async event => {
    event.preventDefault();
    setError("");
    try { await onSave({ ...form, price: Number(form.price), stock: Number(form.stock), sortOrder: Number(form.sortOrder) || 0 }); }
    catch (requestError) { setError(requestError.message); }
  };
  return <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-5" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section role="dialog" aria-modal="true" aria-labelledby="product-form-title" className="max-h-[94vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl"><div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#ededeb] bg-white px-5 py-4 sm:px-7"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#68452f]">Catalog</p><h2 id="product-form-title" className="mt-1 text-xl font-extrabold">{product ? "Edit product" : "Add product"}</h2></div><button type="button" onClick={onClose} aria-label="Close form" className="grid size-10 place-items-center border border-[#dededb]"><X className="size-4" /></button></div><form onSubmit={submit} className="space-y-4 p-5 sm:p-7">{error && <Alert message={error} onClose={() => setError("")} />}<div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold">Product name<input className={inputStyle} required name="name" value={form.name} onChange={change} /></label><label className="text-xs font-bold">Product ID / slug<input className={inputStyle} required pattern="[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*" name="id" value={form.id} onChange={change} /></label><label className="text-xs font-bold">Price (NGN)<input className={inputStyle} required min="0" step="0.01" type="number" name="price" value={form.price} onChange={change} /></label><label className="text-xs font-bold">Category<input className={inputStyle} required name="category" value={form.category} onChange={change} /></label><label className="text-xs font-bold">Stock<input className={inputStyle} required min="0" step="1" type="number" name="stock" value={form.stock} onChange={change} /></label><label className="text-xs font-bold">Badge<input className={inputStyle} name="badge" value={form.badge || ""} onChange={change} /></label><label className="text-xs font-bold sm:col-span-2">Image URL<input className={inputStyle} type="url" name="image" value={form.image || ""} onChange={change} /></label></div>{product && <label className="flex items-center gap-3 border border-[#e3e3e0] p-3 text-sm font-semibold"><input type="checkbox" checked={Boolean(form.isActive)} onChange={event => setForm(current => ({ ...current, isActive: event.target.checked }))} className="size-4 accent-black" />Visible in storefront</label>}<div className="flex justify-end gap-3 border-t border-[#ededeb] pt-4"><button type="button" onClick={onClose} className="min-h-10 border border-[#dededb] px-4 text-xs font-bold">Cancel</button><button disabled={saving} className="inline-flex min-h-10 items-center gap-2 bg-black px-4 text-xs font-bold text-white disabled:opacity-60">{saving && <LoaderCircle className="size-3.5 animate-spin" />}{saving ? "Saving..." : "Save product"}</button></div></form></section></div>;
}

function ProductTable({ products, onEdit, onDeactivate, busyId }) {
  if (!products.length) return <Empty title="No products found" detail="Try another search or add a product to your catalog." />;
  return <div className="overflow-hidden border border-[#e3e3e0] bg-white"><div className="hidden grid-cols-[minmax(0,1.7fr)_0.7fr_0.7fr_0.6fr_0.7fr_auto] gap-3 border-b border-[#e7e7e4] bg-[#f5f5f3] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#62625e] md:grid"><span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span>Visibility</span><span>Actions</span></div><div className="divide-y divide-[#ededeb]">{products.map(product => <article key={product.id} className="grid gap-3 p-4 md:grid-cols-[minmax(0,1.7fr)_0.7fr_0.7fr_0.6fr_0.7fr_auto] md:items-center md:gap-3"><div className="flex min-w-0 items-center gap-3">{product.image ? <img src={product.image} alt="" className="size-11 shrink-0 border border-[#ededeb] object-cover" /> : <span className="grid size-11 shrink-0 place-items-center bg-[#f1f1ef] text-[#757570]"><Package className="size-4" /></span>}<div className="min-w-0"><p className="truncate text-sm font-bold">{product.name}</p><p className="mt-0.5 truncate text-[11px] text-[#71716d]">{product.id}{product.badge ? ` · ${product.badge}` : ""}</p></div></div><p className="text-xs text-[#4e4e4a]"><span className="mr-1 text-[10px] text-[#74746f] md:hidden">Category</span>{product.category}</p><p className="text-sm font-bold">{money(product.price)}</p><p className="text-xs"><span className="mr-1 text-[10px] text-[#74746f] md:hidden">Stock</span>{product.stock}</p><p><Status status={product.isActive ? "active" : "inactive"} /></p><div className="flex items-center gap-1 border-t border-[#ededeb] pt-2 md:border-0 md:pt-0"><button onClick={() => onEdit(product)} aria-label={`Edit ${product.name}`} className="grid size-9 place-items-center border border-[#dededb] hover:border-black"><Pencil className="size-3.5" /></button>{product.isActive && <button disabled={busyId === product.id} onClick={() => onDeactivate(product)} aria-label={`Deactivate ${product.name}`} className="grid size-9 place-items-center border border-[#dededb] text-[#575753] hover:border-red-300 hover:text-red-800"><Trash2 className="size-3.5" /></button>}</div></article>)}</div></div>;
}

function SearchBox({ value, onChange, placeholder }) {
  return <label className="flex min-h-10 min-w-[min(100%,320px)] flex-1 items-center gap-2 border border-[#dededb] bg-white px-3"><Search className="size-4 shrink-0 text-[#777773]" /><span className="sr-only">Search list</span><input value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 py-2 text-sm text-black outline-none placeholder:text-[#858580]" /></label>;
}

function Status({ status }) {
  const color = ["active", "delivered", "in stock"].includes(status) ? "border-green-200 bg-green-50 text-green-900" : ["inactive", "cancelled"].includes(status) ? "border-[#dededb] bg-[#f1f1ef] text-[#62625e]" : status === "shipped" ? "border-blue-200 bg-blue-50 text-blue-900" : status === "low stock" ? "border-amber-200 bg-amber-50 text-amber-900" : "border-[#e4dacf] bg-[#f6f1ed] text-[#57371f]";
  return <span className={`inline-flex border px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${color}`}>{status}</span>;
}

function Empty({ title, detail }) {
  return <div className="border border-dashed border-[#d9d9d5] bg-white px-5 py-12 text-center"><span className="mx-auto grid size-10 place-items-center bg-[#f4f4f2] text-[#72726e]"><Archive className="size-4" /></span><h2 className="mt-4 text-sm font-bold">{title}</h2><p className="mx-auto mt-1 max-w-md text-sm leading-6 text-[#666662]">{detail}</p></div>;
}

function Loading() {
  return <div className="grid min-h-64 place-items-center border border-[#e3e3e0] bg-white"><p className="flex items-center gap-2 text-xs font-bold text-[#5e5e5a]"><LoaderCircle className="size-4 animate-spin" />Loading store data</p></div>;
}

function Alert({ message, onClose }) {
  return <div role="alert" className="mb-5 flex items-start gap-2 border border-red-200 bg-red-50 p-3.5 text-sm leading-5 text-red-900"><CircleAlert className="mt-0.5 size-4 shrink-0" /><span>{message}</span><button type="button" aria-label="Dismiss error" className="ml-auto" onClick={onClose}><X className="size-4" /></button></div>;
}
