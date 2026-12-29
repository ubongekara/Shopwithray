import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../cartcontext";
import { apiRequest, getToken } from "../api";
import { useState } from "react";
import { getCatalogImage } from "../data/productimages";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, updateQuantity, totalItems, getSubtotal, clearCart } =
    useCart();
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [checkingOut, setCheckingOut] = useState(false);

  const checkout = async () => {
    const token = getToken();
    if (!token) {
      window.location.assign("/login");
      return;
    }
    setCheckingOut(true);
    setCheckoutMessage("");
    try {
      const result = await apiRequest("/orders", { token, method: "POST", body: JSON.stringify({ items: cart.map(({ id, size, quantity }) => ({ id, size, quantity })) }) });
      setCheckoutMessage(`Order ${result.order.id.slice(0, 8)} received.`);
      clearCart();
    } catch (error) { setCheckoutMessage(error.message); }
    finally { setCheckingOut(false); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="size-5 text-black" />
              <h2 className="font-head text-lg font-bold uppercase tracking-wider text-black">
                Your Bag ({totalItems})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-black transition-colors"
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="size-12 text-gray-300 mb-3" />
                <p className="font-head text-sm font-bold uppercase tracking-wider text-slate-900">
                  Your bag is empty
                </p>
                <p className="font-body text-xs text-slate-500 mt-1">
                  Explore our latest drops and add items to your cart.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 pb-4 border-b border-gray-100"
                >
                  <img
                    src={item.image || getCatalogImage(item.id)}
                    alt={item.h1}
                    className="w-20 h-24 object-cover rounded bg-gray-50 flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-head text-xs font-bold uppercase text-black line-clamp-1">
                          {item.h1}
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-gray-400 hover:text-red-500 transition-colors ml-2"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                        Size: {item.size}
                      </p>
                      <p className="font-head text-xs font-bold text-black mt-1">
                        {item.price}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          className="p-1 hover:bg-gray-100 text-gray-600 transition-colors"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="px-3 text-xs font-bold text-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          className="p-1 hover:bg-gray-100 text-gray-600 transition-colors"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-gray-100 bg-slate-50 space-y-4">
              <div className="flex justify-between items-center text-sm font-bold uppercase">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-black text-base">
                  ₦{getSubtotal().toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-gray-500">
                Shipping and taxes calculated at checkout.
              </p>
              {checkoutMessage && <p role="status" className="text-xs text-gray-700">{checkoutMessage}</p>}
              <button onClick={checkout} disabled={checkingOut} className="w-full bg-black text-white font-bold py-3.5 uppercase text-xs tracking-wider hover:bg-slate-800 active:scale-[0.98] transition-all">
                {checkingOut ? "Processing..." : "Proceed to Checkout"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
