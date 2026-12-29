import { BrowserRouter, Routes, Route } from "react-router-dom";
import StorefrontLayout from "./layouts/storefrontlayout";
import AdminLayout from "./layouts/adminlayout";
import HomePage from "./routes/homepage";
import Login from "./routes/login";
import ScrollToTop from "./components/scrolltotop";
import Shop from "./routes/shop";
import Contact from "./routes/contact";
import WishList from "./routes/wishlist";
import Signup from "./routes/signup";
import ProductDetail from "./routes/productdetail";
import { CartProvider } from "./cartcontext";
import { WishlistProvider } from "./wishlistcontext";
import RequireAuth from "./components/requireauth";
import RequireAdmin from "./components/requireadmin";
import { Dashboard, TrackOrder, Notifications } from "./routes/account";
import AdminDashboard from "./routes/admin";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CartProvider>
        <WishlistProvider>
          <Routes>
            <Route element={<StorefrontLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
              <Route path="/wishlist" element={<WishList />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/account/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
              <Route path="/account/track-order" element={<RequireAuth><TrackOrder /></RequireAuth>} />
              <Route path="/account/notifications" element={<RequireAuth><Notifications /></RequireAuth>} />
            </Route>
            <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
              <Route index element={<AdminDashboard page="overview" />} />
              <Route path="products" element={<AdminDashboard page="products" />} />
              <Route path="inventory" element={<AdminDashboard page="inventory" />} />
              <Route path="orders" element={<AdminDashboard page="orders" />} />
              <Route path="customers" element={<AdminDashboard page="customers" />} />
              <Route path="reviews" element={<AdminDashboard page="reviews" />} />
              <Route path="messages" element={<AdminDashboard page="messages" />} />
              <Route path="settings" element={<AdminDashboard page="settings" />} />
            </Route>
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
