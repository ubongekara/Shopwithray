import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail(""); // Reset input field
  };

  return (
    <footer className="bg-[#000000] text-[#fcfaf7] pt-16 pb-12 border-t border-white/10">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-6 mb-16 pb-12 border-b border-white/10 text-center">
        <h2 className="font-head text-2xl md:text-3xl font-bold uppercase tracking-wider text-white">
          Join the Ray. Community
        </h2>
        <p className="font-body text-sm tracking-wider text-[#F4EFEA]/80 mt-2 max-w-md mx-auto">
          Subscribe to get exclusive drops, early access, and secret offers
          straight to your inbox.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-white/5 border border-white/20 text-white placeholder:text-gray-500 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-white text-black hover:bg-[#3d1f00] hover:text-white font-bold py-3 px-6 text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Grid Columns */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Column 1: Brand Info */}
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="text-2xl md:text-3xl font-extrabold italic tracking-wider text-white"
          >
            Ray.
          </Link>
          <p className="font-body tracking-wider text-sm text-[#F4EFEA]/80 leading-relaxed max-w-xs">
            Unapologetic styles for those who stand out.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-head text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="flex flex-col tracking-wider gap-2 font-body text-sm text-[#F4EFEA]/80">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-white transition-colors">
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/collections"
                className="hover:text-white transition-colors"
              >
                Collections
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-head text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="flex flex-col tracking-wider gap-2 font-body text-sm text-[#F4EFEA]/80">
            <li>support@raystyle.com</li>
            <li>+1 (555) 019-2834</li>
            <li>Mon - Fri: 9am - 6pm</li>
          </ul>
        </div>

        {/* Column 4: Socials */}
        <div className="flex flex-col gap-3">
          <h3 className="font-head text-sm font-bold uppercase tracking-wider text-white">
            Socials
          </h3>
          <ul className="flex flex-col tracking-wider gap-2 font-body text-sm text-[#F4EFEA]/80">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                X / Twitter
              </a>
            </li>
            <li>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar: Copyright */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 text-center">
        <p className="font-body text-xs text-[#F4EFEA]/60">
          © {new Date().getFullYear()} Ray. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
