import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { useWishlist } from "../wishlistcontext";
import { useCart } from "../cartcontext";
import CartDrawer from "./cartdrawer";
import { apiRequest, getToken, notifyAuthChanged } from "../api";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);
  const [user, setUser] = useState(() => { try { return getToken() ? JSON.parse(localStorage.getItem("ray_user") || "null") : null; } catch { return null; } });

  const navigate = useNavigate();
  const { wishlist } = useWishlist();
  const { totalItems } = useCart();

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    apiRequest("/auth/me", { token }).then(({ user: currentUser }) => {
      setUser(currentUser);
      localStorage.setItem("ray_user", JSON.stringify(currentUser));
    }).catch(() => {
      localStorage.removeItem("ray_token");
      localStorage.removeItem("ray_user");
      notifyAuthChanged();
      setUser(null);
    });
  }, []);

  const logout = () => {
    localStorage.removeItem("ray_token");
    localStorage.removeItem("ray_user");
    notifyAuthChanged();
    setUser(null);
    setAccountOpen(false);
    navigate("/login", { replace: true });
  };

  const navList = [
    { title: "Home", href: "/" },
    { title: "Shop", href: "/shop" },
    { title: "WishList", href: "/wishlist" },
    { title: "Contact", href: "/contact" },
  ];

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Directs user to the shop page with query parameter
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-black hover:text-black focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>

            <Link
              to="/"
              className="text-2xl font-extrabold italic tracking-wider text-black"
            >
              Ray.
            </Link>
          </div>

          <ul className="hidden md:flex items-center gap-8">
            {navList.map((item) => (
              <li key={item.title}>
                <Link
                  to={item.href}
                  className="text-md font-medium text-black hover:text-[#3d1f00] transition-colors duration-200"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5 text-gray-700">
            {/* Search Trigger Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hover:text-black transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="size-5" />
            </button>

            {user ? <div className="relative">
              <button onClick={() => setAccountOpen(open => !open)} className="hover:text-black transition-colors" aria-label="Account menu" aria-expanded={accountOpen}>
                <User className="size-5" />
              </button>
              {accountOpen && <div className="absolute right-0 top-10 z-[60] w-56 border border-gray-200 bg-white p-2 shadow-xl">
                <div className="border-b border-gray-100 px-3 py-2"><p className="truncate text-sm font-bold">{user.name}</p><p className="truncate text-xs text-gray-500">{user.email}</p></div>
                {[["Dashboard", "/account/dashboard"], ["Track Order", "/account/track-order"], ["Notifications", "/account/notifications"]].map(([label, href]) => <Link key={href} to={href} onClick={() => setAccountOpen(false)} className="block px-3 py-2.5 text-sm hover:bg-gray-50 hover:text-[#3d1f00]">{label}</Link>)}
                {user.role === "admin" && <Link to="/admin" onClick={() => setAccountOpen(false)} className="block px-3 py-2.5 text-sm font-bold text-[#3d1f00] hover:bg-gray-50">Admin Dashboard</Link>}
                <button onClick={logout} className="w-full border-t border-gray-100 px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50">Log Out</button>
              </div>}
            </div> : <Link to="/login" className="hover:text-black transition-colors" aria-label="Account"><User className="size-5" /></Link>}

            <Link
              to="/wishlist"
              className="hover:text-black relative hidden sm:block transition-colors"
              aria-label="Wishlist"
            >
              <Heart
                className={`size-5 ${
                  wishlist.length > 0 ? "fill-black text-black" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <div className="absolute -top-1.5 -right-2 bg-black text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {wishlist.length}
                </div>
              )}
            </Link>

            {/* Cart Icon with Live Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative hover:text-black transition-colors cursor-pointer"
              aria-label="Cart"
            >
              <ShoppingCart className="size-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-black text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-3">
            {navList.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-black hover:text-[#3d1f00] py-1"
              >
                {item.title}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 flex gap-6 sm:hidden text-gray-700">
              {!user && <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 text-sm font-medium"><User className="size-4" /> Account</Link>}
              <Link
                to="/wishlist"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <Heart className="size-4" /> Wishlist ({wishlist.length})
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Full-Width Search Bar Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-start bg-black/40 backdrop-blur-sm transition-all">
          <div className="w-full bg-white border-b border-gray-200 px-4 sm:px-8 py-6 shadow-xl animate-in slide-in-from-top duration-300">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3d1f00]">
                  Search Catalogue
                </span>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 text-gray-400 hover:text-black transition-colors cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="size-6" />
                </button>
              </div>

              <form
                onSubmit={handleSearchSubmit}
                className="relative flex items-center"
              >
                <Search className="absolute left-4 size-5 text-gray-400" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search t-shirts, hoodies, caps, sneakers..."
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 text-sm font-medium text-black placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-2 p-2 bg-black text-white hover:bg-[#3d1f00] transition-colors cursor-pointer"
                  aria-label="Submit search"
                >
                  <ArrowRight className="size-4" />
                </button>
              </form>

              <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                <span className="font-semibold text-black uppercase tracking-wider text-[10px]">
                  Popular:
                </span>
                <button
                  onClick={() => {
                    navigate("/shop?search=hoodies");
                    setIsSearchOpen(false);
                  }}
                  className="hover:text-[#3d1f00] hover:underline cursor-pointer"
                >
                  Hoodies
                </button>
                <span>•</span>
                <button
                  onClick={() => {
                    navigate("/shop?search=tees");
                    setIsSearchOpen(false);
                  }}
                  className="hover:text-[#3d1f00] hover:underline cursor-pointer"
                >
                  Graphic Tees
                </button>
                <span>•</span>
                <button
                  onClick={() => {
                    navigate("/shop?search=outerwear");
                    setIsSearchOpen(false);
                  }}
                  className="hover:text-[#3d1f00] hover:underline cursor-pointer"
                >
                  Outerwear
                </button>
              </div>
            </div>
          </div>

          {/* Click outside backdrop to close */}
          <div
            className="flex-1 cursor-pointer"
            onClick={() => setIsSearchOpen(false)}
          />
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default Nav;
