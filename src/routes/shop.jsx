import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { apiRequest } from "../api";
import Card from "../components/card";
import {
  Search,
  SlidersHorizontal,
  Grid2X2,
  Grid3X3,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Import all your asset images
import shirt1 from "../assets/shirt 1.jpg";
import shirt2 from "../assets/shirt2.jpg";
import shirt4 from "../assets/shirt4.jpg";
import ashhoodie from "../assets/ashhoodie.jpg";
import twopiece2 from "../assets/ashtwopiece2.jpg";
import ashcamo from "../assets/ashcamojean.jpg";
import whitejersey from "../assets/whitejersey.jpg";
import greenjersey from "../assets/greenjersey.jpg";
import collarneck from "../assets/collarneck1.jpg";
import camobaggy from "../assets/camobaggy.jpg";
import blackshort from "../assets/blackclotheshort.jpg";
import whitehoodie from "../assets/essentialhoodie.jpg";
import blackhoodie from "../assets/blackhoodie.jpg";
import ashjeans from "../assets/ashjeanshort.jpg";
import bluejeans from "../assets/bluejeanshort.jpg";
import redhoodie from "../assets/redhoodie.jpg";
import stonejeans from "../assets/stonebaggyjean.jpg";
import twopiece1 from "../assets/ashtwopiece.jpg";
import stoneshirt from "../assets/stoneshirt.jpg";
import offhandshirt from "../assets/offhandshirt1.jpg";
import offhandshirt2 from "../assets/offhandshirt2.jpg";
import bluebaggy from "../assets/bluebaggy.jpg";
import blackjoggers from "../assets/blackjoggers.jpg";

// Full catalog array with updated categories
export const ALL_PRODUCTS = [
  {
    id: "blackdesignshirt",
    h1: "RAY Black Design Shirt",
    price: "₦28,000",
    image: shirt1,
    category: "Shirts",
    badge: "New Drop",
  },
  {
    id: "stonebaggyjeans",
    h1: "RAY Stone Baggy Jeans",
    price: "₦35,000",
    image: stonejeans,
    category: "Denim",
    badge: "New Drop",
  },
  {
    id: "twopieceset",
    h1: "RAY Two-Piece Set",
    price: "₦60,000",
    image: twopiece1,
    category: "Sets",
    badge: "New Drop",
  },
  {
    id: "ash-hoodie",
    h1: "RAY Ash Oversized Hoodie",
    price: "₦35,000",
    image: ashhoodie,
    category: "Hoodies",
    badge: "New Drop",
  },
  {
    id: "black-hoodie",
    h1: "RAY TrapStar Black Hoodie",
    price: "₦35,000",
    image: blackhoodie,
    category: "Hoodies",
    badge: "Best Seller",
  },
  {
    id: "ash-jean-shorts",
    h1: "RAY Ash Denim Shorts",
    price: "₦22,000",
    image: ashjeans,
    category: "Shorts",
    badge: "Limited Edition",
  },
  {
    id: "blue-jean-shorts",
    h1: "RAY Classic Blue Denim Shorts",
    price: "₦22,000",
    image: bluejeans,
    category: "Shorts",
  },
  {
    id: "red-hoodie",
    h1: "RAY Signature Red Hoodie",
    price: "₦35,000",
    image: redhoodie,
    category: "Hoodies",
    badge: "Trending",
  },
  {
    id: "patternedshirt",
    h1: "RAY Patterned Knit Shirt",
    price: "₦25,000",
    image: shirt2,
    category: "Shirts",
    badge: "New Drop",
  },
  {
    id: "whiteoutside",
    h1: "RAY White Out Side",
    price: "₦30,000",
    image: shirt4,
    category: "Shirts",
  },
  {
    id: "blackjoggers",
    h1: "RAY Black Joggers",
    price: "₦35,000",
    image: blackjoggers,
    category: "Bottoms",
  },
  {
    id: "plainblue",
    h1: "RAY Plain Blue Baggy Jean",
    price: "₦40,000",
    image: bluebaggy,
    category: "Denim",
  },
  {
    id: "offhandhopeshirt",
    h1: "RAY Hope Offhand Shirt",
    price: "₦25,000",
    image: offhandshirt2,
    category: "Shirts",
  },
  {
    id: "stoneshirt",
    h1: "RAY Stone Boxy Shirt",
    price: "₦27,000",
    image: stoneshirt,
    category: "Shirts",
  },
  {
    id: "ash-two-piece",
    h1: "RAY Ash Two-Piece Set",
    price: "₦45,000",
    image: twopiece2,
    category: "Sets",
    badge: "New Drop",
  },
  {
    id: "ash-camo-top",
    h1: "RAY Ash Camo Pants",
    price: "₦25,000",
    image: ashcamo,
    category: "Bottoms",
    badge: "Trending",
  },
  {
    id: "white-jersey",
    h1: "RAY Signature White Jersey",
    price: "₦28,000",
    image: whitejersey,
    category: "Shirts",
    badge: "Best Seller",
  },
  {
    id: "green-jersey",
    h1: "RAY Vintage Green Jersey",
    price: "₦28,000",
    image: greenjersey,
    category: "Shirts",
  },
  {
    id: "collar-neck-top",
    h1: "RAY Collar Neck Polo",
    price: "₦24,000",
    image: collarneck,
    category: "Shirts",
  },
  {
    id: "camo-baggy-pants",
    h1: "RAY Classic Camo Baggy Pants",
    price: "₦32,000",
    image: camobaggy,
    category: "Bottoms",
    badge: "Limited Edition",
  },
  {
    id: "black-shorts",
    h1: "RAY Essential Black Shorts",
    price: "₦20,000",
    image: blackshort,
    category: "Shorts",
  },
  {
    id: "essential-white-hoodie",
    h1: "RAY Essential White Hoodie",
    price: "₦35,000",
    image: whitehoodie,
    category: "Hoodies",
    badge: "Popular",
  },
  {
    id: "offhandshirt1",
    h1: "RAY Classic Offhand Shirt",
    price: "₦26,000",
    image: offhandshirt,
    category: "Shirts",
  },
];

const CATEGORIES = [
  "All",
  "Shirts",
  "Shorts",
  "Denim",
  "Bottoms",
  "Hoodies",
  "Sets",
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [products, setProducts] = useState(ALL_PRODUCTS);
  const [catalogError, setCatalogError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [gridColumns, setGridColumns] = useState(4);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let active = true;
    apiRequest("/products")
      .then(({ products: remoteProducts }) => {
        if (!active) return;
        const localProducts = new Map(ALL_PRODUCTS.map(product => [product.id, product]));
        setProducts(remoteProducts.map(product => ({
          ...localProducts.get(product.id),
          id: product.id,
          h1: product.name,
          price: `₦${Number(product.price).toLocaleString()}`,
          category: product.category,
          badge: product.badge,
        })).filter(product => product.image));
        setCatalogError("");
      })
      .catch(error => { if (active) setCatalogError(error.message); });
    return () => { active = false; };
  }, []);

  // Reset to Page 1 whenever search query or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  // Filter products dynamically based on search and category tab
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.h1
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  // Only paginate if we are on "All" category AND there is no search query active
  const isPaginated = selectedCategory === "All" && searchQuery === "";
  const halfLength = Math.ceil(filteredProducts.length / 2);

  const paginatedProducts = useMemo(() => {
    if (!isPaginated) {
      return filteredProducts; // Display all items at once for specific categories / search
    }
    return currentPage === 1
      ? filteredProducts.slice(0, halfLength)
      : filteredProducts.slice(halfLength);
  }, [filteredProducts, currentPage, halfLength, isPaginated]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const catalogElement = document.getElementById("product-catalog-start");
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="font-body text-xs md:text-sm text-[#3d1f00] font-bold mb-2 tracking-widest uppercase">
            Full Catalog
          </span>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-slate-950">
            Shop All Collections
          </h1>
          <p className="font-body text-slate-700 tracking-wider mt-3 text-sm md:text-base max-w-lg leading-relaxed">
            Explore our complete lineup of heavyweight cuts, premium streetwear
            essentials, and tailored fits.
          </p>
        </div>
      </section>

      {/* Control Bar */}
      <section
        id="product-catalog-start"
        className="max-w-7xl mx-auto px-4 py-8"
      >
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 uppercase tracking-wider whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-black text-white shadow-xs"
                    : "bg-slate-100 text-[#3d1f00] hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar & Grid View Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-body text-black placeholder:text-slate-400 focus:outline-none focus:border-black transition-colors"
              />
              <Search className="size-4 text-[#3d1f00] absolute left-3 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            {/* Layout Toggle */}
            <div className="hidden lg:flex items-center border border-slate-200 rounded-lg p-1 bg-slate-50">
              <button
                onClick={() => setGridColumns(3)}
                className={`p-1.5 rounded cursor-pointer ${
                  gridColumns === 3
                    ? "bg-white shadow-xs text-black"
                    : "text-slate-400"
                }`}
                aria-label="3 columns"
              >
                <Grid2X2 className="size-4" />
              </button>
              <button
                onClick={() => setGridColumns(4)}
                className={`p-1.5 rounded cursor-pointer ${
                  gridColumns === 4
                    ? "bg-white shadow-xs text-black"
                    : "text-slate-400"
                }`}
                aria-label="4 columns"
              >
                <Grid3X3 className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Meta & Page Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 mb-6">
          {catalogError && <p role="status" className="text-xs text-amber-700">Showing saved catalog because the shop service is unavailable.</p>}
          <div className="flex items-center gap-3">
            <p className="font-body text-xs font-semibold text-black uppercase tracking-wider">
              Showing {paginatedProducts.length} of {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </p>

            {(selectedCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#3d1f00] hover:underline cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid / Empty State */}
        {paginatedProducts.length > 0 ? (
          <div
            className={`grid grid-cols-2 ${
              gridColumns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            } gap-6`}
          >
            {paginatedProducts.map((product) => (
              <Card
                key={product.id}
                id={product.id}
                h1={product.h1}
                price={product.price}
                image={product.image}
                badge={product.badge}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <SlidersHorizontal className="size-10 mx-auto text-slate-300 mb-3" />
            <h3 className="font-head text-lg font-bold text-slate-900 uppercase">
              No products found
            </h3>
            <p className="font-body text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              We couldn't find anything matching your search. Try resetting your
              filters.
            </p>
          </div>
        )}

        {/* Bottom Pagination Controls - Only renders on "All" category without search */}
        {isPaginated && filteredProducts.length > halfLength && (
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Page {currentPage} of 2
            </span>
            <div className="flex items-center gap-3">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(1)}
                className={`flex items-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md border transition-all cursor-pointer ${
                  currentPage === 1
                    ? "opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400"
                    : "bg-white text-black border-black hover:bg-black hover:text-white"
                }`}
              >
                <ChevronLeft className="size-4" /> 1
              </button>

              <button
                disabled={currentPage === 2}
                onClick={() => handlePageChange(2)}
                className={`flex items-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md border transition-all cursor-pointer ${
                  currentPage === 2
                    ? "opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400"
                    : "bg-white text-black border-black hover:bg-black hover:text-white"
                }`}
              >
                2 <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
