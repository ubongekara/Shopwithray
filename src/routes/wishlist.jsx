import { useWishlist } from "../wishlistcontext";
import Card from "../components/card";

export default function WishList() {
  const { wishlist } = useWishlist();

  return (
    <main className="py-12 px-4 max-w-7xl mx-auto min-h-[60vh]">
      <h1 className="font-head text-3xl font-extrabold uppercase mb-8">
        My Wishlist
      </h1>
      {wishlist.length === 0 ? (
        <p className="text-gray-500">Your wishlist is currently empty.</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              h1={item.h1}
              price={item.price}
              image={item.image}
              badge={item.badge}
            />
          ))}
        </div>
      )}
    </main>
  );
}
