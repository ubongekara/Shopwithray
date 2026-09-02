import { Link } from "react-router-dom";
import HeroImage from "../assets/heroimg.jpeg";

function Hero() {
  return (
    <>
      <section
        id="hero"
        className="relative h-screen flex flex-col items-center justify-center"
      >
        <img
          src={HeroImage}
          alt="Hero Image"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        <div className="relative z-20 text-center px-6 max-w-3xl mx-auto">
          <h1 className="font-head text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wider text-[#fcfaf7]">
            Wear Your <span className="italic">Vibe</span>
          </h1>

          <h2 className="font-body text-base sm:text-lg md:text-xl text-white mt-4 max-w-xl mx-auto leading-relaxed tracking-wider font-normal">
            Unapologetic styles for those who stand out. Discover our latest
            limited-edition drop before it's gone.
          </h2>

          <Link
            to="/shop"
            className="mt-10 inline-flex items-center justify-center bg-white text-[#3d1f00] font-bold py-3.5 px-8 shadow-md tracking-wide uppercase text-sm cursor-pointer select-none transition-all duration-300 hover:bg-black hover:text-white active:scale-95"
          >
            Explore the Drop
          </Link>
        </div>
      </section>
    </>
  );
}

export default Hero;
