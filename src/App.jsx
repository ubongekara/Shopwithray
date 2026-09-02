import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Nav from "./components/nav";
import HomePage from "./routes/homepage";
import Login from "./routes/login";
import ScrollToTop from "./components/scrolltotop";
import Shop from "./routes/shop";
import Footer from "./components/footer";
import Contact from "./routes/contact";
import WishList from "./routes/wishlist";
import { CartProvider } from "./cartcontext";
import { WishlistProvider } from "./wishlistcontext";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CartProvider>
        <WishlistProvider>
          <Nav />
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/shop" element={<Shop />}></Route>
            <Route path="/wishlist" element={<WishList />}></Route>
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
