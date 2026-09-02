import Hero from "../components/hero";
import ProductGrid from "../components/productgrid";

function HomePage({ onIncrease }) {
  return (
    <>
      <Hero />
      <ProductGrid onIncrease={onIncrease} />
    </>
  );
}

export default HomePage;
