import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { ALL_PRODUCTS } from "./shop";
import { apiRequest } from "../api";
import { useCart } from "../cartcontext";

const SIZES = ["S", "M", "L", "XL", "XXL"];
const formatPrice = value => `₦${Number(String(value).replace(/[^0-9.-]/g, "")).toLocaleString()}`;
const SAMPLE_REVIEWS = {
  blackdesignshirt: [
    { name: "Jordan A.", date: "May 12, 2026", rating: 4, text: "The fit is exactly what I wanted. The fabric feels great and the shape holds up." },
    { name: "Tobi K.", date: "April 28, 2026", rating: 4, text: "Really nice shirt and the quality is solid. I would happily order another color." },
  ],
  stonebaggyjeans: [
    { name: "Maya O.", date: "June 3, 2026", rating: 4, text: "Great relaxed fit and the wash looks even better in person." },
  ],
  "ash-hoodie": [
    { name: "Sam R.", date: "March 19, 2026", rating: 4, text: "Soft inside, roomy fit, and perfect for everyday wear." },
  ],
  twopieceset: [
    { name: "Nneka E.", date: "February 8, 2026", rating: 4, text: "The set fits comfortably and looks put together with almost no effort." },
    { name: "David M.", date: "January 22, 2026", rating: 4, text: "Good quality and the sizing was accurate for me." },
  ],
};

export default function ProductDetail() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const localProduct = ALL_PRODUCTS.find(product => product.id === productId);
  const [product, setProduct] = useState(localProduct ? { ...localProduct, price: formatPrice(localProduct.price) } : null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS[productId] || []);

  useEffect(() => {
    let active = true;
    const local = ALL_PRODUCTS.find(item => item.id === productId);
    setProduct(local ? { ...local, price: formatPrice(local.price) } : null);
    setSelectedSize("M");
    setQuantity(1);
    setAdded(false);
    setReviews(SAMPLE_REVIEWS[productId] || []);
    apiRequest(`/products/${encodeURIComponent(productId)}`)
      .then(({ product: remote }) => {
        if (!active) return;
        const currentProduct = ALL_PRODUCTS.find(item => item.id === productId);
        if (currentProduct) setProduct({ ...currentProduct, h1: remote.name, price: formatPrice(remote.price), category: remote.category, badge: remote.badge });
      })
      .catch(() => {});
    apiRequest(`/products/${encodeURIComponent(productId)}/reviews`)
      .then(({ reviews: productReviews }) => {
        if (active && Array.isArray(productReviews)) {
          setReviews(productReviews.map(review => ({
            ...review,
            date: new Date(review.date).toLocaleDateString(),
          })));
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, [productId]);

  const averageRating = reviews.length
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : null;

  if (!product) {
    return <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center"><h1 className="font-head text-2xl font-bold uppercase">Product not found</h1><Link to="/shop" className="mt-4 text-sm font-bold underline">Back to shop</Link></main>;
  }

  const addProductToCart = () => {
    addToCart(product, quantity, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black"><ArrowLeft className="size-4" /> Back to shop</Link>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pt-12 md:pb-24 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-14 items-start">
        <div className="relative overflow-hidden bg-gray-50 border border-gray-100 rounded-2xl md:col-start-1 md:row-start-1 md:max-w-[520px]">
          <img src={product.image} alt={product.h1} className="w-full max-h-[680px] aspect-[4/5] object-cover" />
          {product.badge && <span className="absolute top-4 left-4 bg-black/85 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{product.badge}</span>}
        </div>

        <div className="min-w-0 py-2 md:col-start-2 md:row-start-1">
          <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#3d1f00]">{product.category || "RAY Collection"}</p>
          <h1 className="mt-3 font-head text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-tight text-black">{product.h1}</h1>
          <p className="mt-5 text-2xl font-bold text-black">{product.price}</p>
          <div className="mt-4 flex items-center gap-2 text-sm">
            {averageRating ? <><span className="flex text-amber-500">{Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-4 ${index < Math.round(Number(averageRating)) ? "fill-current" : ""}`} />)}</span><span className="text-gray-600">{averageRating} ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span></> : <span className="text-gray-500">No reviews yet</span>}
          </div>

          <p className="mt-6 text-sm leading-7 text-gray-600">{product.h1} is made for everyday wear, with a considered fit and a comfortable feel. Pair it with your favorite RAY pieces for an easy, confident look.</p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-3"><h2 className="text-xs font-bold uppercase tracking-wider">Choose size</h2><span className="text-xs text-gray-500">Size guide</span></div>
            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              {SIZES.map(size => <button key={size} type="button" onClick={() => setSelectedSize(size)} aria-pressed={selectedSize === size} className={`h-11 w-12 sm:w-14 shrink-0 border text-xs font-bold transition-colors ${selectedSize === size ? "border-[#3d1f00] bg-[#3d1f00] text-white" : "border-gray-300 bg-white text-black hover:border-[#3d1f00] hover:text-[#3d1f00]"}`}>{size}</button>)}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="h-12 flex items-center border border-gray-300 bg-white">
              <button type="button" onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Decrease quantity" className="h-full px-3 text-[#3d1f00] hover:bg-gray-50"><Minus className="size-4" /></button>
              <span aria-live="polite" className="w-9 text-center text-sm font-bold">{quantity}</span>
              <button type="button" onClick={() => setQuantity(value => value + 1)} aria-label="Increase quantity" className="h-full px-3 text-[#3d1f00] hover:bg-gray-50"><Plus className="size-4" /></button>
            </div>
            <button type="button" onClick={addProductToCart} className="h-12 flex-1 flex items-center justify-center gap-2 bg-black px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#3d1f00] transition-colors"><ShoppingBag className="size-4" /> {added ? "Added to Bag" : "Add to Bag"}</button>
          </div>
          <p className="mt-3 text-xs text-gray-500">Size {selectedSize} · Quantity {quantity}</p>

          <div className="mt-9 border-t border-gray-200 pt-6">
            <h2 className="font-head text-sm font-bold uppercase tracking-wider">About this product</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">Designed with RAY’s signature relaxed streetwear feel, this piece brings together comfort, quality, and an easy-to-style silhouette. Wear it on its own or build it into your everyday rotation.</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600"><li>• Comfortable everyday fit</li><li>• Carefully selected fabric and finish</li><li>• Style it your way with the RAY collection</li></ul>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-100 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-gray-200 pb-6">
            <div><span className="text-[11px] font-bold uppercase tracking-widest text-[#3d1f00]">Customer feedback</span><h2 className="mt-1 font-head text-2xl md:text-3xl font-extrabold uppercase">Buyer Reviews</h2></div>
            {averageRating && <p className="text-sm text-gray-600">{averageRating} out of 5 · {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p>}
          </div>
          {reviews.length ? <div className="divide-y divide-gray-200">{reviews.map((review, index) => <article key={`${review.name}-${index}`} className="py-6"><div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-3"><h3 className="text-sm font-bold">{review.name}</h3><span className="rounded-full bg-white border border-gray-200 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#3d1f00]">Demo review</span></div><time className="text-xs text-gray-500">{review.date}</time></div><div className="mt-2 flex text-amber-500">{Array.from({ length: 5 }, (_, star) => <Star key={star} className={`size-3.5 ${star < review.rating ? "fill-current" : ""}`} />)}</div><p className="mt-3 text-sm leading-6 text-gray-600">{review.text}</p></article>)}</div> : <p className="mt-8 rounded-xl border border-gray-200 bg-white px-6 py-16 text-center text-sm text-gray-500">No reviews yet. Be the first to share your thoughts on this product.</p>}
        </div>
      </section>
    </main>
  );
}
