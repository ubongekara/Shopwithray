import Card from "./card";
import shirt1 from "../assets/shirt 1.jpg";
import shirt2 from "../assets/shirt2.jpg";
import shirt4 from "../assets/shirt4.jpg";
import stonejeans from "../assets/stonebaggyjean.jpg";
import twopiece1 from "../assets/ashtwopiece.jpg";
import offhandshirt2 from "../assets/offhandshirt2.jpg";
import bluebaggy from "../assets/bluebaggy.jpg";
import blackjoggers from "../assets/blackjoggers.jpg";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProductGrid() {
  return (
    <>
      <section id="products" className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          {/* Category Tag */}
          <span className="font-body text-md md:text-lg text-[#3d1f00] font-bold mb-1 tracking-wider">
            JUST IN
          </span>

          {/* Main Title */}
          <h2 className="font-head text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-950">
            New Arrivals
          </h2>

          {/* Subtitle */}
          <p className="font-body text-black tracking-wider mt-3 text-sm md:text-base max-w-md leading-relaxed">
            Heavyweight cuts, premium cotton, and tailored boxy fits engineered
            for everyday wear.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            h1="RAY Black Design Shirt"
            badge="New Drop"
            id="blackdesignshirt"
            image={shirt1}
            price="₦28,000"
          />
          <Card
            h1="RAY Stone Baggy Jeans"
            badge="New Drop"
            id="stonebaggyjeans"
            image={stonejeans}
            price="₦35,000"
          />
          <Card
            h1="RAY Two-Piece Set"
            badge="New Drop"
            id="twopieceset"
            image={twopiece1}
            price="₦60,000"
          />
          <Card
            h1="RAY Patterned Knit Shirt"
            badge="New Drop"
            id="patternedshirt"
            image={shirt2}
            price="₦25,000"
          />
        </div>

        <Link
          to="/shop"
          className="mt-8 cursor-pointer w-full flex items-center justify-center gap-2 text-black border border-black font-extrabold py-3.5 px-4 hover:bg-[#000000] active:scale-[0.98] transition-all duration-300 uppercase text-xs tracking-wider hover:text-white active:translate-y-2 shadow-sm"
        >
          View Full Collection <ArrowRight className="size-5" />
        </Link>
      </section>

      <section id="products" className="py-8 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          {/* Category Tag */}
          <span className="font-body text-md md:text-lg text-[#3d1f00] font-bold mb-1 tracking-wider">
            Customer Favorites
          </span>

          {/* Main Title */}
          <h2 className="font-head text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-950">
            Trending Best Sellers
          </h2>

          {/* Subtitle */}
          <p className="font-body text-black tracking-wider mt-3 text-sm md:text-base max-w-md leading-relaxed">
            What others love most: our best-selling pieces that have captured
            the hearts of our customers.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            h1="RAY White Out Side"
            id="whiteoutside"
            image={shirt4}
            price="₦30,000"
          />
          <Card
            h1="RAY Black Joggers"
            id="blackjoggers"
            image={blackjoggers}
            price="₦35,000"
          />
          <Card
            h1="RAY Plain Blue Baggy Jean"
            id="plainblue"
            image={bluebaggy}
            price="₦40,000"
          />
          <Card
            h1="RAY Hope Offhand Shirt"
            id="offhandhopeshirt"
            image={offhandshirt2}
            price="₦25,000"
          />
        </div>
      </section>
    </>
  );
}

export default ProductGrid;
