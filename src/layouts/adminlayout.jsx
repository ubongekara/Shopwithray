import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3, Boxes, ClipboardList, LayoutDashboard, LogOut, Mail,
  Menu, MessageSquareText, Package, Settings, Users, X,
} from "lucide-react";
import { notifyAuthChanged } from "../api";

const links = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Inventory", to: "/admin/inventory", icon: Boxes },
  { label: "Orders", to: "/admin/orders", icon: ClipboardList },
  { label: "Customers", to: "/admin/customers", icon: Users },
  { label: "Reviews", to: "/admin/reviews", icon: MessageSquareText },
  { label: "Contact Messages", to: "/admin/messages", icon: Mail },
  { label: "Settings", to: "/admin/settings", icon: Settings },
];

export default function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const user = (() => {
    try { return JSON.parse(localStorage.getItem("ray_user") || "null"); }
    catch { return null; }
  })();

  const signOut = () => {
    localStorage.removeItem("ray_token");
    localStorage.removeItem("ray_user");
    notifyAuthChanged();
    navigate("/login", { replace: true });
  };

  return <div className="min-h-screen bg-[#f7f7f6] text-[#171717] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
    <aside className="hidden min-h-screen border-r border-[#e5e5e3] bg-white lg:flex lg:flex-col">
      <div className="flex h-[76px] items-center gap-3 border-b border-[#ececea] px-6">
        <span className="grid size-9 place-items-center bg-black text-white"><BarChart3 className="size-4" /></span>
        <div><p className="text-xl font-extrabold italic tracking-tight">Ray.</p><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#6f6259]">Store management</p></div>
      </div>
      <div className="px-4 pt-7"><p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.19em] text-[#777774]">Workspace</p><AdminNavigation onNavigate={() => setMobileMenuOpen(false)} /></div>
      <div className="mt-auto border-t border-[#ececea] p-4">
        <div className="mb-3 flex items-center gap-3 px-2"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eee9e4] text-xs font-bold uppercase text-[#3d1f00]">{user?.name?.slice(0, 1) || "R"}</span><div className="min-w-0"><p className="truncate text-xs font-bold">{user?.name || "Store owner"}</p><p className="truncate text-[10px] text-[#6b6b68]">{user?.email || "Administrator"}</p></div></div>
        <button onClick={signOut} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-[#565653] hover:bg-[#f4f4f2] hover:text-black"><LogOut className="size-4" />Sign out</button>
      </div>
    </aside>

    <div className="min-w-0">
      <header className="sticky top-0 z-40 flex h-[64px] items-center justify-between border-b border-[#e5e5e3] bg-white/95 px-4 backdrop-blur sm:px-6 lg:h-[76px] lg:px-9">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileMenuOpen(open => !open)} aria-label={mobileMenuOpen ? "Close admin menu" : "Open admin menu"} aria-expanded={mobileMenuOpen} className="grid size-9 place-items-center border border-[#e2e2df] text-[#242422] lg:hidden">{mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}</button>
          <div className="lg:hidden"><p className="text-lg font-extrabold italic leading-none">Ray.</p><p className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-[#6f6259]">Admin workspace</p></div>
          <p className="hidden text-xs font-medium text-[#686865] lg:block">Store operations <span className="mx-2 text-gray-300">/</span> <span className="font-bold text-black">Administration</span></p>
        </div>
        <div className="flex items-center gap-3"><span className="hidden text-right sm:block"><span className="block text-xs font-bold">{user?.name || "Store owner"}</span><span className="mt-0.5 block text-[10px] capitalize text-[#6b6b68]">{user?.role || "admin"} account</span></span><span className="grid size-9 place-items-center rounded-full bg-black text-xs font-bold uppercase text-white">{user?.name?.slice(0, 1) || "R"}</span><button onClick={signOut} aria-label="Sign out" className="ml-1 grid size-9 place-items-center border border-[#e2e2df] text-[#555] hover:border-black hover:text-black lg:hidden"><LogOut className="size-4" /></button></div>
      </header>

      {mobileMenuOpen && <div className="fixed inset-0 top-[64px] z-30 bg-black/25 lg:hidden" onClick={() => setMobileMenuOpen(false)} />}
      <aside className={`fixed bottom-0 left-0 top-[64px] z-40 w-[min(82vw,300px)] border-r border-[#e5e5e3] bg-white px-4 py-5 shadow-xl transition-transform lg:hidden ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.19em] text-[#777774]">Workspace</p><AdminNavigation onNavigate={() => setMobileMenuOpen(false)} />
        <div className="mt-6 border-t border-[#ececea] pt-4"><button onClick={signOut} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-[#565653]"><LogOut className="size-4" />Sign out</button></div>
      </aside>

      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-9"><Outlet /></main>
    </div>
  </div>;
}

function AdminNavigation({ onNavigate }) {
  return <nav aria-label="Admin navigation" className="space-y-1">
    {links.map(({ label, to, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={onNavigate} className={({ isActive }) => `flex items-center gap-3 border-l-2 px-3 py-3 text-xs font-semibold transition-colors ${isActive ? "border-[#3d1f00] bg-[#f4f1ee] text-[#3d1f00]" : "border-transparent text-[#565653] hover:bg-[#f7f7f6] hover:text-black"}`}><Icon className="size-4 shrink-0" /><span>{label}</span></NavLink>)}
  </nav>;
}
