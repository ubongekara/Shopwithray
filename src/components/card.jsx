import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "../wishlistcontext";
import { useCart } from "../cartcontext"; // 1. Import useCart

export default function Card({ image, h1, id, price, badge }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart(); // 2. Consume addToCart function

  // Construct object matching what Wishlist and Cart need
  const product = { id, h1, price, image, badge };
  const isLiked = isInWishlist(id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-4/5 overflow-hidden bg-slate-50">
        <img
          src={image}
          alt={h1}
          className="w-full cursor-pointer h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Wishlist Button */}
        <button
          aria-label="Add to Wishlist"
          onClick={() => toggleWishlist(product)}
          className={`${
            isLiked
              ? "bg-[#030303] text-white"
              : "bg-white/80 text-black hover:bg-white"
          } absolute cursor-pointer top-3 right-3 p-2.5 rounded-full backdrop-blur-md shadow-sm transition-all duration-200`}
        >
          <Heart className={`size-4 ${isLiked ? "fill-white" : ""}`} />
        </button>

        {/* Quick Badge */}
        {badge && (
          <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {badge}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col grow justify-between bg-white">
        <div>
          <h3 className="font-head text-base font-bold text-black group-hover:text-[#3d1f00] transition-colors leading-snug">
            {h1}
          </h3>
          <p className="font-body text-black font-semibold text-md mt-1.5">
            {price}
          </p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart} // 3. Attach onClick handler
          className="mt-5 cursor-pointer w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 px-4 hover:bg-[#3d1f00] active:scale-[0.98] transition-all duration-200 uppercase text-xs tracking-wider shadow-sm"
        >
          <ShoppingBag className="size-3.5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
